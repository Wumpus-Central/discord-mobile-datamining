// discord_app/modules/accept_invite/native/InviteBackgroundImage.tsx
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import _modDef14389 from "../../../../discord_assets/assets/images/native/invite-bg-3x.png.js";
import _modDef14390 from "../../../../_runtime/metro/14390__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const jsx = fn(21).jsx;
let source = { uri: _modDef14389 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: _modDef14390, style: null, resizeMode };
  items = [closure_4, style];
  source.style = items;
  return jsx(FastImageDefault, { source, placeholder: _modDef14390, style: null, resizeMode });
}
