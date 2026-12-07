// === Module 13693: InviteBackgroundImage ===

// Module 13693 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5904 */;
import _modDef13694 from "module_13694" /* 13694 */;
import _modDef13695 from "module_13695" /* 13695 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13694 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13695, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13695, style: null, resizeMode });
}