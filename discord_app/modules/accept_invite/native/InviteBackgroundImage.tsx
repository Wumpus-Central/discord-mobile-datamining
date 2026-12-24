// === Module 14217: InviteBackgroundImage ===

// Module 14217 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6121 */;
import _modDef14218 from "module_14218" /* 14218 */;
import _modDef14219 from "module_14219" /* 14219 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14218 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14219, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14219, style: null, resizeMode });
}