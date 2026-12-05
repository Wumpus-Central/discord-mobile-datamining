// discord_common/js/packages/tokens/tools/platforms/animated-assets/encoding/webpLadder.tsx
import size from "../../../../../../../../_runtime/metro/00002__.js";

let items = [480, 720, 1080, 1440];
const result = size.fileFinishedImporting(
  "../discord_common/js/packages/tokens/tools/platforms/animated-assets/encoding/webpLadder.tsx",
);

export const WEBP_LADDER_WIDTHS = items;
export const WEBP_LADDER_MIN_SHRINK = 1.3;
export function webpLadder(width) {
  width = width.width;
  const height = width.height;
  const found = items.filter((item) => width / item >= 1.3);
  items = [];
  items[
    HermesBuiltin.arraySpread(
      found.map((width) => {
        const size = { width, height: Math.max(2, 2 * Math.round((width * height) / width / 2)) };
        return size;
      }),
      0,
    )
  ] = { width, height };
  return items;
}
