// === Module 13727: InviteBackgroundImage ===

// Module 13727 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5921 */;
import _modDef13728 from "module_13728" /* 13728 */;
import _modDef13729 from "module_13729" /* 13729 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13728 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13729, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13729, style: null, resizeMode });
}