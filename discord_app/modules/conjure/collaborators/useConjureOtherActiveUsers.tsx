// discord_app/modules/conjure/collaborators/useConjureOtherActiveUsers.tsx
import conjureMessageAuthors from "../chat/conjureMessageAuthors.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureActiveUsersStore from "ConjureActiveUsersStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureOtherActiveUsers.tsx");

export default function useConjureOtherActiveUsers(arg0) {
  _require = arg0;
  items = [ConjureActiveUsersStore];
  const items1 = [arg0];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureActiveUsersStore.getActiveUserIds(closure_0),
    items1,
  );
  let obj = require("initialize");
  const items2 = [UserStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items3 = [stateFromStores, stateFromStores1];
  const effect = stateFromStores1.useEffect(() => {
    for (const item10006 of stateFromStores) {
      if (item10006 !== stateFromStores1) {
        let obj = conjureMessageAuthors;
        let messageAuthor = obj.requestMessageAuthor(tmp);
      }
      continue;
    }
  }, items3);
  const obj2 = require("initialize");
  const items4 = [UserStore];
  const items5 = [stateFromStores, stateFromStores1];
  return require("initialize").useStateFromStoresArray(
    items4,
    () => {
      const found = stateFromStores.filter((item) => item !== stateFromStores1);
      const mapped = found.map((item) => user.getUser(item));
      return mapped.filter((item) => null != item);
    },
    items5,
  );
}
