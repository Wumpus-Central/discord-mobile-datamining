// === Module 13887: InviteBackgroundImage ===

// Module 13887 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6027 */;
import _modDef13888 from "module_13888" /* 13888 */;
import _modDef13889 from "module_13889" /* 13889 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13888 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13889, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13889, style: null, resizeMode });
}