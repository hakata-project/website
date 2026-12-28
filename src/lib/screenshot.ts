import { readFileSync } from "node:fs";
import { join } from "node:path";

// The address of a screenshot, with its width and height from the lossless WebP file,
// so that the page does not jump while pictures load. Runs at build time only.
export function screenshot(code: string, name: string) {
  const url = `/site/shots/${code}/${name}.webp`;
  const file = readFileSync(join(process.cwd(), "public", url));
  const start = file.indexOf("VP8L");
  if (start < 0) throw new Error(`${url} is not lossless`);
  const bits = file.readUInt32LE(start + 9);
  return { url, width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
}

export type Screenshot = ReturnType<typeof screenshot>;
