// === Module 13649: InviteBackgroundImage ===

// Module 13649 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 5903 */;
import _modDef13650 from "module_13650" /* 13650 */;
import _modDef13651 from "module_13651" /* 13651 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13650 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13651, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13651, style: null, resizeMode });
}