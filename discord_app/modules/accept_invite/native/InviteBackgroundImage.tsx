// === Module 14209: InviteBackgroundImage ===

// Module 14209 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6121 */;
import _modDef14210 from "module_14210" /* 14210 */;
import _modDef14211 from "module_14211" /* 14211 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14210 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14211, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14211, style: null, resizeMode });
}