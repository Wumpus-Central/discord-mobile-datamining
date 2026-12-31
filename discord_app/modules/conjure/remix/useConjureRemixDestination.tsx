// discord_app/modules/conjure/remix/useConjureRemixDestination.tsx
import ConjureUtils from "../shared/ConjureUtils.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import SortedGuildStore from "../../../stores/SortedGuildStore.tsx";

const require = globalThis.__r;

require = fn;
const library = "library";
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixDestination.tsx");

export default function useConjureRemixDestination(install_scope, arg1, arg2) {
  _require = arg2;
  [first, obj2.setDestination] = noop.useState(null);
  items = [SortedGuildStore, GuildStore, PermissionStore, require("ApexExperiment").ApexExperimentStore];
  const items1 = [arg2];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items,
    () => {
      items = [];
      const flattenedGuildIds = SortedGuildStore.getFlattenedGuildIds();
      while (tmp2 !== undefined) {
        let guild = GuildStore.getGuild(tmp3);
        let tmp6 = guild;
        let result = null != guild;
        if (result) {
          let obj = ConjureUtils;
          result = obj.canStartConjureProject(tmp6, closure_0);
        }
        if (result) {
          let arr = items.push(tmp6);
        }
        continue;
      }
      return items;
    },
    items1,
  );
  let tmp5 = null;
  if (null != first) {
    tmp5 = null;
    if (first !== library) {
      let found = stateFromStoresArray.find((id) => id.id === first);
      if (found == null) {
        found = null;
      }
      tmp5 = found;
    }
  }
  if ("guild" === install_scope.install_scope) {
    let tmp9 = null;
    if (0 === stateFromStoresArray.length) {
      tmp9 = library;
    }
    let tmp8 = tmp9;
  } else {
    tmp8 = library;
  }
  let tmp11 = library;
  if (first !== library) {
    let id;
    if (tmp5 != null) {
      id = tmp5.id;
    }
    if (id == null) {
      id = tmp8;
    }
    tmp11 = id;
  }
  let tmp13 = null;
  if (null != tmp11) {
    tmp13 = null;
    if (tmp11 !== library) {
      tmp13 = tmp5;
    }
  }
  let id1;
  if (tmp13 != null) {
    id1 = tmp13.id;
  }
  if (id1 == null) {
    id1 = null;
  }
  const obj2 = {
    guilds: stateFromStoresArray,
    destination: tmp11,
    destinationGuild: tmp13,
    changesType: null,
    setDestination: null,
  };
  let result = null != tmp11;
  if (result) {
    result = require("ConjureRemix").conjureCopyChangesType(install_scope, id1);
    const tmp3Result = require("ConjureRemix");
  }
  obj2.changesType = result;
  return obj2;
}
export const CONJURE_REMIX_LIBRARY = "library";
