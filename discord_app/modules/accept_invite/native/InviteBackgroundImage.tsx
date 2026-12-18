// === Module 13976: InviteBackgroundImage ===

// Module 13976 (InviteBackgroundImage)
import FastImageDefault from "FastImage" /* 6051 */;
import _modDef13977 from "module_13977" /* 13977 */;
import _modDef13978 from "module_13978" /* 13978 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
let source = { uri: _modDef13977 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13978, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13978, style: null, resizeMode });
}