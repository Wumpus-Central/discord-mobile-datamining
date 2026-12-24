// === Module 14325: useIsGuildOwner ===

// Module 14325 (useIsGuildOwner)
import _modDef38 from "module_38" /* 38 */;
import GuildRecord from "GuildRecord" /* 5268 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const isGuildOwner = GuildRecord.isGuildOwner;
const result = size.fileFinishedImporting("modules/guild/useIsGuildOwner.tsx");

export default function useIsGuildOwner(arg0) {
  _require = arg0;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.requireUser;
  if (flag === undefined) {
    flag = false;
  }
  items = [UserStore];
  const items1 = [arg0, flag];
  return require("initialize").useStateFromStores(items, () => {
    const currentUser = UserStore.getCurrentUser();
    let tmp3 = !flag;
    if (flag) {
      tmp3 = null != currentUser;
    }
    _modDef38(tmp3, "useIsGuildOwner: user cannot be undefined");
    let tmp7 = null != closure_0;
    if (tmp7) {
      tmp7 = null != currentUser;
    }
    if (tmp7) {
      tmp7 = isGuildOwner(closure_0, currentUser);
    }
    return tmp7;
  }, items1);
};