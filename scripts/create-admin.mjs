#!/usr/bin/env node
/**
 * Script CLI seguro para criar ou vincular uma conta administradora no Supabase.
 * Uso: npm run admin:create
 *
 * - Lê NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY do .env.local (sem imprimir valores).
 * - Solicita e-mail e senha de forma interativa com entrada oculta no terminal.
 * - Não aceita senha por argumento de linha de comando e não salva credenciais em disco.
 * - Idempotente: vincula/atualiza o usuário em public.admin_users.
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  const parsed = {};

  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, "utf8");
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx === -1) continue;
      const key = line.slice(0, eqIdx).trim();
      let value = line.slice(eqIdx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      parsed[key] = value;
    }
  }

  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || parsed.NEXT_PUBLIC_SUPABASE_URL || "",
    serviceRoleKey:
      process.env.SUPABASE_SERVICE_ROLE_KEY || parsed.SUPABASE_SERVICE_ROLE_KEY || "",
  };
}

function askQuestion(promptText) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    rl.question(promptText, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function askHiddenPassword(promptText) {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    const stdout = process.stdout;

    if (!stdin.isTTY) {
      reject(
        new Error(
          "Terminal interativo (TTY) obrigatório para digitar a senha com segurança.",
        ),
      );
      return;
    }

    stdout.write(promptText);
    const wasRaw = stdin.isRaw;
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    let value = "";

    const cleanup = () => {
      stdin.setRawMode(Boolean(wasRaw));
      stdin.pause();
      stdin.removeListener("data", onData);
    };

    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === "\u0003") {
          // Ctrl+C
          cleanup();
          stdout.write("\nOperação cancelada.\n");
          process.exit(130);
        }
        if (ch === "\r" || ch === "\n") {
          cleanup();
          stdout.write("\n");
          resolve(value);
          return;
        }
        if (ch === "\u007f" || ch === "\b") {
          if (value.length > 0) {
            value = value.slice(0, -1);
            stdout.write("\b \b");
          }
          continue;
        }
        if (ch >= " ") {
          value += ch;
          stdout.write("*");
        }
      }
    };

    stdin.on("data", onData);
  });
}

async function findUserByEmail(supabase, targetEmail) {
  const normalized = targetEmail.toLowerCase();
  let page = 1;
  const perPage = 200;

  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage,
    });
    if (error) {
      throw new Error(`Falha ao consultar usuários no Auth: ${error.message}`);
    }
    const users = data?.users ?? [];
    const match = users.find((u) => u.email?.toLowerCase() === normalized);
    if (match) return match;
    if (users.length < perPage) return null;
    page += 1;
  }
}

async function main() {
  if (process.argv.length > 2) {
    console.error(
      "Por segurança, não passe e-mail nem senha como argumento de linha de comando.\nExecute apenas: npm run admin:create",
    );
    process.exit(1);
  }

  const { url, serviceRoleKey } = loadEnvLocal();

  if (!url || !serviceRoleKey) {
    console.error(
      "Erro: NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY precisam estar preenchidas no arquivo .env.local.",
    );
    process.exit(1);
  }

  console.log("\n=== Cadastro de Administradora — Maryana d'Quitéria ===\n");

  const emailRaw = await askQuestion("E-mail da administradora: ");
  const email = emailRaw.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error("E-mail inválido. Tente novamente.");
    process.exit(1);
  }

  const password = await askHiddenPassword(
    "Senha (mínimo 8 caracteres, entrada oculta): ",
  );
  if (password.length < 8) {
    console.error("A senha deve ter pelo menos 8 caracteres.");
    process.exit(1);
  }

  const confirm = await askHiddenPassword("Confirme a senha: ");
  if (password !== confirm) {
    console.error("As senhas não conferem. Nenhuma alteração foi feita.");
    process.exit(1);
  }

  const supabase = createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  console.log("\nVerificando conta no Supabase Auth...");
  let user = await findUserByEmail(supabase, email);

  if (user) {
    console.log("Usuário já existe no Auth. Atualizando senha e confirmação...");
    const { data, error } = await supabase.auth.admin.updateUserById(user.id, {
      password,
      email_confirm: true,
    });
    if (error || !data?.user) {
      console.error(
        `Erro ao atualizar usuário no Auth: ${error?.message ?? "desconhecido"}`,
      );
      process.exit(1);
    }
    user = data.user;
  } else {
    console.log("Criando usuário no Supabase Auth...");
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error || !data?.user) {
      console.error(
        `Erro ao criar usuário no Auth: ${error?.message ?? "desconhecido"}`,
      );
      process.exit(1);
    }
    user = data.user;
  }

  console.log("Vinculando permissão na tabela public.admin_users...");
  const { error: upsertError } = await supabase
    .from("admin_users")
    .upsert(
      {
        user_id: user.id,
        email,
      },
      { onConflict: "user_id" },
    );

  if (upsertError) {
    console.error(
      `Erro ao gravar em public.admin_users: ${upsertError.message}`,
    );
    process.exit(1);
  }

  console.log(
    `\nPronto! Administradora "${email}" configurada com sucesso.\nAcesse /admin/login para entrar no painel.\n`,
  );
}

main().catch((err) => {
  console.error(`\nErro inesperado: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
