import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest } from "next/server";
import { timingSafeEqual } from "crypto";

function sameSecret(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  const expected = process.env.REVALIDATE_SECRET ?? "";
  // Kunci dikirim lewat header X-Revalidate-Secret agar tidak tercatat di log URL.
  // ?secret= masih diterima sementara, sampai dashboard selesai dideploy.
  const secret =
    req.headers.get("x-revalidate-secret") ?? req.nextUrl.searchParams.get("secret") ?? "";

  if (expected === "" || !sameSecret(secret, expected)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const { path, tag, all } = body as { path?: string; tag?: string; all?: boolean };

  // Revalidate seluruh halaman — dipakai setelah deploy agar tidak ada HTML dari build lama
  if (all) {
    revalidatePath("/", "layout");
    return Response.json({ revalidated: true, scope: "layout" });
  }

  if (tag) {
    revalidateTag(tag, "max");
    return Response.json({ revalidated: true, tag });
  }

  if (path) {
    revalidatePath(path);
    return Response.json({ revalidated: true, path });
  }

  // Revalidate semua halaman yang menampilkan artikel
  revalidateTag("articles", "max");
  revalidateTag("events", "max");
  revalidatePath("/");
  revalidatePath("/rubrik");
  revalidatePath("/rubrik/[slug]", "page");
  revalidatePath("/acara");
  revalidatePath("/acara/[slug]", "page");

  return Response.json({ revalidated: true, scope: "all" });
}
