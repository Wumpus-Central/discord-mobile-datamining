// === Module 14405: InviteBackgroundImage ===

// Module 14405 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef14406 from "module_14406" /* 14406 */;
import _modDef14407 from "module_14407" /* 14407 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14406 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14407, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14407, style: null, resizeMode });
}