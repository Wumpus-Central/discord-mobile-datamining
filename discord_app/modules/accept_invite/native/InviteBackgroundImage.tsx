// === Module 13878: InviteBackgroundImage ===

// Module 13878 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6022 */;
import _modDef13879 from "module_13879" /* 13879 */;
import _modDef13880 from "module_13880" /* 13880 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13879 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13880, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13880, style: null, resizeMode });
}