// === Module 19619: useConjureWorkChatNotice ===

// Module 19619 (useConjureWorkChatNotice)
import _modDef4499 from "module_4499" /* 4499 */;
import useConjureProjectServerChange from "useConjureProjectServerChange" /* 18960 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5262 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;

const require = globalThis.__r;

require = fn;
const set = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/useConjureWorkChatNotice.tsx");

export default function useConjureWorkChatNotice(arg0) {
  _require = arg0;
  items = [ConjureProjectStore, GuildStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    if (null == guild_id) {
      return false;
    } else {
      const guild = GuildStore.getGuild(guild_id);
      let result = null != guild;
      if (result) {
        result = useConjureProjectServerChange.isConjureStaffOnlyServer(guild);
      }
      return result;
    }
  }, items1);
  const tmp4 = _slicedToArray(noop.useState(() => set.has(closure_0)), 2);
  importDefault = tmp4[1];
  const items2 = [arg0];
  const effect = noop.useEffect(() => {
    closure_1(set.has(closure_0));
  }, items2);
  [][0] = arg0;
  let tmp7 = null;
  if (stateFromStores) {
    tmp7 = null;
    if (!tmp4[0]) {
      const obj2 = { message: null, onDismiss: null };
      const intl = require("util").intl;
      obj2.message = intl.string(_modDef4499.A1sdmJ);
      obj2.onDismiss = tmp6;
      tmp7 = obj2;
    }
  }
  return tmp7;
};