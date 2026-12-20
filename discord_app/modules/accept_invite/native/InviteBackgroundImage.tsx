// === Module 14045: InviteBackgroundImage ===

// Module 14045 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6023 */;
import _modDef14046 from "module_14046" /* 14046 */;
import _modDef14047 from "module_14047" /* 14047 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef14046 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14047, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14047, style: null, resizeMode });
}