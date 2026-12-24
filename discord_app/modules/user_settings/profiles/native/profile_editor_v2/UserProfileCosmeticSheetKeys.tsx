// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileCosmeticSheetKeys.tsx
import size from "../../../../../../_runtime/metro/00002__.js";

const items = ["EditAvatarDecorationActionSheetV2"];
const set = new Set(items);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileCosmeticSheetKeys.tsx",
);

export const AVATAR_DECORATION_SELECTION_SHEET_V2_KEY = "EditAvatarDecorationActionSheetV2";
export function isCosmeticSheetWithProfilePreview(key) {
  let hasItem = null != key;
  if (hasItem) {
    hasItem = set.has(key);
  }
  return hasItem;
}
