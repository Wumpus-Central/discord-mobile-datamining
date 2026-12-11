// === Module 13767: InviteBackgroundImage ===

// Module 13767 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5955 */;
import _modDef13768 from "module_13768" /* 13768 */;
import _modDef13769 from "module_13769" /* 13769 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13768 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13769, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13769, style: null, resizeMode });
}