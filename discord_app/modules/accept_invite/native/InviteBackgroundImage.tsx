// === Module 13523: InviteBackgroundImage ===

// Module 13523 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5866 */;
import _modDef13524 from "module_13524" /* 13524 */;
import _modDef13525 from "module_13525" /* 13525 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13524 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13525, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13525, style: null, resizeMode });
}