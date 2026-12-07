// discord_app/modules/accept_invite/native/InviteBackgroundImage.tsx
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import _modDef13694 from "../../../../discord_assets/assets/images/native/invite-bg-3x.png.js";
import _modDef13695 from "../../../../_runtime/metro/13695__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const jsx = fn(21).jsx;
let source = { uri: _modDef13694 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef13695, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef13695, style: null, resizeMode });
}
