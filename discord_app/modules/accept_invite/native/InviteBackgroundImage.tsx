// === Module 13953: InviteBackgroundImage ===

// Module 13953 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6042 */;
import _modDef13954 from "module_13954" /* 13954 */;
import _modDef13955 from "module_13955" /* 13955 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13954 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13955, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13955, style: null, resizeMode });
}