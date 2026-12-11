// discord_app/modules/conjure/projects/useConjureProjectPeople.tsx
import conjureMessageAuthors from "../chat/conjureMessageAuthors.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/useConjureProjectPeople.tsx");

export function useConjureProjectPeople(project) {
  let id;
  if (project != null) {
    id = project.id;
  }
  let owner_user_id;
  if (project != null) {
    owner_user_id = project.owner_user_id;
  }
  items = [stateFromStoresArray1];
  const items1 = [id, owner_user_id];
  const stateFromStoresArray = id(owner_user_id[3]).useStateFromStoresArray(
    items,
    () => {
      if (null == id) {
        return [];
      } else {
        const messages = ConjureChatStore.getMessages(tmp);
        const _Set = Set;
        set = new Set(
          messages
            .flatMap((user_id) => {
              if (null != user_id.user_id) {
                if (user_id.user_id !== owner_user_id) {
                  items = [user_id.user_id];
                }
                return [];
              }
            })
            .reverse(),
        );
        items = [];
        HermesBuiltin.arraySpread(set, 0);
        return items;
      }
    },
    items1,
  );
  const items2 = [owner_user_id, stateFromStoresArray];
  const effect = stateFromStoresArray.useEffect(() => {
    if (null != owner_user_id) {
      const messageAuthor = conjureMessageAuthors.requestMessageAuthor(tmp);
      const item = stateFromStoresArray.forEach(conjureMessageAuthors.requestMessageAuthor);
    }
  }, items2);
  let obj = id(owner_user_id[3]);
  const items3 = [stateFromStores];
  const items4 = [owner_user_id];
  stateFromStores = id(owner_user_id[3]).useStateFromStores(
    items3,
    () => {
      let user = null;
      if (null != owner_user_id) {
        user = UserStore.getUser(tmp);
      }
      return user;
    },
    items4,
  );
  const obj2 = id(owner_user_id[3]);
  const items5 = [stateFromStores];
  const items6 = [stateFromStoresArray];
  stateFromStoresArray1 = id(owner_user_id[3]).useStateFromStoresArray(
    items5,
    () => {
      const mapped = stateFromStoresArray.map((item) => user.getUser(item));
      return mapped.filter((item) => null != item);
    },
    items6,
  );
  const items7 = [stateFromStores, stateFromStoresArray1];
  return stateFromStoresArray.useMemo(() => {
    let tmp = stateFromStores;
    if (stateFromStores == null) {
      tmp = null;
    }
    return { creator: tmp, collaborators: stateFromStoresArray1 };
  }, items7);
}
