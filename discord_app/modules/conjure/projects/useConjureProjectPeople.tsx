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
  const conjureOriginalOwnerId = id(owner_user_id[3]).getConjureOriginalOwnerId(project);
  let obj = id(owner_user_id[3]);
  items = [stateFromStores];
  const items1 = [id, owner_user_id];
  const stateFromStoresArray = id(owner_user_id[4]).useStateFromStoresArray(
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
  const items2 = [owner_user_id, conjureOriginalOwnerId, stateFromStoresArray];
  const effect = conjureOriginalOwnerId.useEffect(() => {
    if (null != owner_user_id) {
      const messageAuthor = conjureMessageAuthors.requestMessageAuthor(tmp);
    }
    if (null != conjureOriginalOwnerId) {
      const messageAuthor1 = conjureMessageAuthors.requestMessageAuthor(tmp5);
    }
    const item = stateFromStoresArray.forEach(conjureMessageAuthors.requestMessageAuthor);
  }, items2);
  let obj2 = id(owner_user_id[4]);
  const items3 = [stateFromStoresArray];
  const items4 = [owner_user_id];
  stateFromStores = id(owner_user_id[4]).useStateFromStores(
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
  const obj3 = id(owner_user_id[4]);
  const items5 = [stateFromStoresArray];
  const items6 = [conjureOriginalOwnerId];
  const stateFromStores1 = id(owner_user_id[4]).useStateFromStores(
    items5,
    () => {
      let user = null;
      if (null != conjureOriginalOwnerId) {
        user = UserStore.getUser(tmp);
      }
      return user;
    },
    items6,
  );
  const obj4 = id(owner_user_id[4]);
  const items7 = [stateFromStoresArray];
  const items8 = [stateFromStoresArray];
  const stateFromStoresArray1 = id(owner_user_id[4]).useStateFromStoresArray(
    items7,
    () => {
      const mapped = stateFromStoresArray.map((item) => user.getUser(item));
      return mapped.filter((item) => null != item);
    },
    items8,
  );
  const items9 = [stateFromStores, stateFromStores1, stateFromStoresArray1];
  return conjureOriginalOwnerId.useMemo(() => {
    let tmp = stateFromStores;
    if (stateFromStores == null) {
      tmp = null;
    }
    const obj = { creator: tmp, originalCreator: null, collaborators: null };
    let tmp2 = stateFromStores1;
    if (stateFromStores1 == null) {
      tmp2 = null;
    }
    obj.originalCreator = tmp2;
    obj.collaborators = stateFromStoresArray1;
    return obj;
  }, items9);
}
