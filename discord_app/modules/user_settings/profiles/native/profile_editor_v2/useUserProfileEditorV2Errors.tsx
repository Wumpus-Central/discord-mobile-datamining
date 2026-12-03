// discord_app/modules/user_settings/profiles/native/profile_editor_v2/useUserProfileEditorV2Errors.tsx
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../../../../user_profile/UserProfileSettingsStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/useUserProfileEditorV2Errors.tsx",
);

export default function useUserProfileEditorV2Errors(id) {
  _require = id;
  items = [UserProfileSettingsStore];
  const items1 = [id];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => UserProfileSettingsStore.getErrors(closure_0),
    items1,
  );
  let obj = require("initialize");
  const guildAutomodProfileQuarantineErrors =
    require("AutomodQuarantineUtils").useGuildAutomodProfileQuarantineErrors(id);
  const items2 = [id, guildAutomodProfileQuarantineErrors, stateFromStores];
  return guildAutomodProfileQuarantineErrors.useMemo(() => {
    if (null == closure_0) {
      const obj2 = { nick: guildAutomodProfileQuarantineErrors.nick };
      const merged = Object.assign(stateFromStores);
      let obj = obj2;
    } else {
      obj = {};
      const merged1 = Object.assign(guildAutomodProfileQuarantineErrors);
      const merged2 = Object.assign(stateFromStores);
    }
    return obj;
  }, items2);
}
