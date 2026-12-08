// === Module 13703: InviteBackgroundImage ===

// Module 13703 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5907 */;
import _modDef13704 from "module_13704" /* 13704 */;
import _modDef13705 from "module_13705" /* 13705 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13704 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13705, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13705, style: null, resizeMode });
}