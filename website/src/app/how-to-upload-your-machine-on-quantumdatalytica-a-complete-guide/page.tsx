import type { Metadata } from "next";
import { PostRoute, postMetadata } from "@/components/resources/blogRoute";

// The one blog post the old site published at the top level: its page keeps that address.
const PATH = "/how-to-upload-your-machine-on-quantumdatalytica-a-complete-guide/";

export const metadata: Metadata = postMetadata(PATH);

export default function Page() {
  return <PostRoute path={PATH} />;
}
