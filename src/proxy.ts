import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/types/database";

function getSafeNextPath(pathname: string, search: string): string {
  const full = `${pathname}${search}`;
  if (full.startsWith("/admin") && !full.startsWith("/admin/login")) {
    return full;
  }
  return "/admin";
}

export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname, search } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login" || pathname === "/admin/login/";
  const isServerAction =
    request.method === "POST" && request.headers.has("next-action");

  // Let Server Actions reach requireAdminAction() so expired sessions return
  // structured SESSION_EXPIRED instead of a destructive redirect that loses drafts.
  if (isServerAction) {
    return response;
  }

  if (!user) {
    if (isLoginPage) {
      return response;
    }
    const loginUrl = new URL("/admin/login", request.url);
    const nextPath = getSafeNextPath(pathname, search);
    if (nextPath !== "/admin") {
      loginUrl.searchParams.set("next", nextPath);
    }
    const redirectResponse = NextResponse.redirect(loginUrl);
    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie);
    });
    return redirectResponse;
  }

  // Verify membership in public.admin_users (RLS allows authenticated user to read own row)
  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  const isAdmin = Boolean(adminRow);

  if (isLoginPage) {
    if (isAdmin) {
      const dashboardUrl = new URL("/admin", request.url);
      const redirectResponse = NextResponse.redirect(dashboardUrl);
      response.cookies.getAll().forEach((cookie) => {
        redirectResponse.cookies.set(cookie);
      });
      return redirectResponse;
    }
    return response;
  }

  if (!isAdmin) {
    const forbiddenUrl = new URL("/admin/login?error=forbidden", request.url);
    const redirectResponse = NextResponse.redirect(forbiddenUrl);
    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie);
    });
    return redirectResponse;
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
