// === Module 14305: InviteBackgroundImage ===

// Module 14305 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef14306 from "module_14306" /* 14306 */;
import _modDef14307 from "module_14307" /* 14307 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14306 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14307, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14307, style: null, resizeMode });
}