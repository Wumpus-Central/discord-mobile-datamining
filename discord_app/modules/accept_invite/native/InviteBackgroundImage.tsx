// === Module 14287: InviteBackgroundImage ===

// Module 14287 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef14288 from "module_14288" /* 14288 */;
import _modDef14289 from "module_14289" /* 14289 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14288 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14289, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14289, style: null, resizeMode });
}