// === Module 13527: InviteBackgroundImage ===

// Module 13527 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5864 */;
import _modDef13528 from "module_13528" /* 13528 */;
import _modDef13529 from "module_13529" /* 13529 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13528 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13529, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13529, style: null, resizeMode });
}