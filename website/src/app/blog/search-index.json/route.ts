import { searchIndex } from "@/content/blogSearchIndex";

// The blog's search index (content/blogSearchIndex.ts), written once at build time and loaded by
// the blog page only when someone searches.
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchIndex());
}
