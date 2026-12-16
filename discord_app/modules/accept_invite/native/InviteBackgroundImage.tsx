// === Module 13885: InviteBackgroundImage ===

// Module 13885 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6027 */;
import _modDef13886 from "module_13886" /* 13886 */;
import _modDef13887 from "module_13887" /* 13887 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13886 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13887, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13887, style: null, resizeMode });
}