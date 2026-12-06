// === Module 18445: InterestTileEdge ===

// Module 18445 (InterestTileEdge)
import nativeDefault from "native" /* 575 */;
import _modDef1658 from "module_1658" /* 1658 */;
import noop from "module_19" /* 19 */;

const GRID_COVER_HAIRLINE_WIDTH = fn(18420).GRID_COVER_HAIRLINE_WIDTH;
const jsx = fn(21).jsx;
const createStyles = fn(5186);
let closure_4 = createStyles.createStyles((borderRadius) => {
  const obj = { edge: { position: "absolute", inset: 0, borderWidth: GRID_COVER_HAIRLINE_WIDTH, borderRadius, borderColor: nativeDefault.colors.BORDER_MUTED } };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestTileEdge.tsx");

export default function InterestTileEdge(radius) {
  const obj = { accessible: false, pointerEvents: "none", style: null };
  items = [closure_4(radius.radius).edge, radius.style];
  obj.style = items;
  return jsx(_modDef1658.View, { accessible: false, pointerEvents: "none", style: null });
};