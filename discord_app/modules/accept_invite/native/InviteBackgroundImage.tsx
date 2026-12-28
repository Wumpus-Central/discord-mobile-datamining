// === Module 14219: InviteBackgroundImage ===

// Module 14219 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6121 */;
import _modDef14220 from "module_14220" /* 14220 */;
import _modDef14221 from "module_14221" /* 14221 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14220 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14221, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14221, style: null, resizeMode });
}