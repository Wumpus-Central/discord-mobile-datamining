// === Module 13784: InviteBackgroundImage ===

// Module 13784 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5958 */;
import _modDef13785 from "module_13785" /* 13785 */;
import _modDef13786 from "module_13786" /* 13786 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13785 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13786, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13786, style: null, resizeMode });
}