// === Module 14388: InviteBackgroundImage ===

// Module 14388 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef14389 from "module_14389" /* 14389 */;
import _modDef14390 from "module_14390" /* 14390 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14389 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14390, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14390, style: null, resizeMode });
}