// === Module 14044: InviteBackgroundImage ===

// Module 14044 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6023 */;
import _modDef14045 from "module_14045" /* 14045 */;
import _modDef14046 from "module_14046" /* 14046 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14045 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14046, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14046, style: null, resizeMode });
}