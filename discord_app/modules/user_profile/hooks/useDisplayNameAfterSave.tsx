// discord_app/modules/user_profile/hooks/useDisplayNameAfterSave.tsx
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import UserProfileSettingsStore from "../UserProfileSettingsStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/useDisplayNameAfterSave.tsx");

export function useDisplayNameAfterSave(user, guildId) {
  _require = user;
  importDefault = guildId;
  items = [user];
  const memo = noop.useMemo(() => {
    let tmp2 = null;
    if (null != closure_0) {
      const obj = { username: null, discriminator: null };
      ({ username: obj.username, discriminator: obj.discriminator } = closure_0);
      tmp2 = obj;
    }
    return tmp2;
  }, items);
  let str = UserUtilsDefault.useName(memo);
  let tmp4 = null;
  if (str == null) {
    str = "";
  }
  let str2 = UserUtilsDefault.useName(user);
  if (str2 == tmp4) {
    str2 = "";
  }
  const tmp2Result = UserUtilsDefault;
  const items1 = [UserProfileSettingsStore];
  let str3 = require("initialize").useStateFromStores(
    items1,
    () => pendingChanges.getPendingChanges().pendingGlobalName,
  );
  const obj3 = require("initialize");
  const items2 = [UserProfileSettingsStore];
  const items3 = [guildId];
  let str4 = require("initialize").useStateFromStores(
    items2,
    () => {
      let pendingNickname;
      if (null != closure_1) {
        pendingNickname = UserProfileSettingsStore.getPendingChanges(tmp).pendingNickname;
      }
      return pendingNickname;
    },
    items3,
  );
  const obj4 = require("initialize");
  const items4 = [GuildMemberStore];
  const items5 = [guildId, user];
  let str5 = require("initialize").useStateFromStores(
    items4,
    () => {
      let id;
      if (user != null) {
        id = user.id;
      }
      return GuildMemberStore.getNick(closure_1, id);
    },
    items5,
  );
  if (tmp4 == str3) {
    str3 = str2;
  }
  let tmp5 = tmp4 == str3;
  if (!tmp5) {
    tmp5 = "" === str3.trim();
  }
  if (tmp5) {
    str3 = str;
  }
  if (tmp4 == guildId) {
    return str3;
  } else if (tmp4 != str4) {
    tmp4 = tmp4 == str4;
    if (!tmp4) {
      tmp4 = "" === str4.trim();
    }
    if (tmp4) {
      str4 = str3;
    }
    str5 = str4;
  } else if (tmp4 == str5) {
    str5 = str3;
  } else {
    let tmp6 = tmp4 == str5;
    if (!tmp6) {
      tmp6 = "" === str5.trim();
    }
  }
  const obj5 = require("initialize");
}
