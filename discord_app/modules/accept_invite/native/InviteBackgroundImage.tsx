// === Module 13800: InviteBackgroundImage ===

// Module 13800 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5958 */;
import _modDef13801 from "module_13801" /* 13801 */;
import _modDef13802 from "module_13802" /* 13802 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13801 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13802, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13802, style: null, resizeMode });
}