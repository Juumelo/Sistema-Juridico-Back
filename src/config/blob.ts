import { del } from "@vercel/blob";

export async function deleteBlob(fileUrl: string) {
  await del(fileUrl);
}
