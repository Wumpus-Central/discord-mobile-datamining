// === Module 13590: InviteBackgroundImage ===

// Module 13590 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5930 */;
import _modDef13591 from "module_13591" /* 13591 */;
import _modDef13592 from "module_13592" /* 13592 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13591 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13592, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13592, style: null, resizeMode });
}