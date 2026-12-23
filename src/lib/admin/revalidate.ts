import { revalidatePath, updateTag } from "next/cache";

/**
 * Immediately invalidates the cached public homepage (`cacheTag("public-site")`)
 * and refreshes the admin routes after any server-side mutation.
 */
export function revalidatePublicAndAdmin() {
  updateTag("public-site");
  revalidatePath("/");
  revalidatePath("/admin", "layout");
}
