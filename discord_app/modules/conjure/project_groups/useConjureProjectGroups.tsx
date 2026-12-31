// discord_app/modules/conjure/project_groups/useConjureProjectGroups.tsx
import noop from "../../../../_runtime/metro/00019__.js";
import SortedGuildStore from "../../../stores/SortedGuildStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
function getListedConjureProjects() {
  return ConjureProjectStore.getRailProjects();
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/project_groups/useConjureProjectGroups.tsx");

export default function useConjureProjectGroups(arg0) {
  _require = arg0;
  conjureProjectsByActivity =
    require("useConjureHomeOwnProjects").useConjureProjectsByActivity(getListedConjureProjects);
  closure_129_0 = conjureProjectsByActivity;
  let obj = require("useConjureHomeOwnProjects");
  items = [ConjureChatStore];
  const items1 = [conjureProjectsByActivity];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items,
    () =>
      closure_0.map((id) => {
        const findOpenTurnResult = closure_1_0(7982).findOpenTurn(messages.getMessages(id.id));
        const obj = closure_1_0(7982);
        const obj4 = { project: id, turnStartedAt: null, finishedAt: null };
        let conjureTurnStartedAtResult = null;
        if (null != findOpenTurnResult) {
          conjureTurnStartedAtResult = closure_1_0(11542).conjureTurnStartedAt(findOpenTurnResult);
          const tmpResult = closure_1_0(11542);
        }
        obj4.turnStartedAt = conjureTurnStartedAtResult;
        obj4.finishedAt = messages.getFinishedAt(id.id);
        return closure_1_0(11541).conjureProjectActivityAt(obj4);
      }),
    items1,
  );
  let obj2 = require("initialize");
  const items2 = [stateFromStoresArray1];
  stateFromStoresArray1 = require("initialize").useStateFromStoresArray(items2, () =>
    stateFromStoresArray1.getFlattenedGuildIds(),
  );
  const obj3 = require("initialize");
  const items3 = [stateFromStores];
  stateFromStores = require("initialize").useStateFromStores(items3, () => {
    const currentUser = stateFromStores.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items4 = [conjureProjectsByActivity, stateFromStoresArray, stateFromStoresArray1, stateFromStores, arg0];
  return stateFromStoresArray.useMemo(() => {
    const map = new Map();
    const item = conjureProjectsByActivity.forEach((id, index) => {
      let num = stateFromStoresArray[index];
      if (num == null) {
        num = 0;
      }
      const result = map.set(id.id, num);
    });
    const obj = {};
    const obj2 = closure_0(conjureProjectsByActivity[10]);
    const merged = Object.assign(
      obj2.groupConjureProjects(
        closure_0(conjureProjectsByActivity[11]).filterConjureProjectsByName(conjureProjectsByActivity, map),
        stateFromStoresArray1,
        stateFromStores,
        (id) => {
          let num = map.get(id.id);
          if (num == null) {
            num = 0;
          }
          return num;
        },
      ),
    );
    obj.hasProjects = conjureProjectsByActivity.length > 0;
    return obj;
  }, items4);
}
export { getListedConjureProjects };
export function useConjureProjectActivityTimes(conjureProjectsByActivity) {
  _require = conjureProjectsByActivity;
  items = [ConjureChatStore];
  const items1 = [conjureProjectsByActivity];
  return require("initialize").useStateFromStoresArray(
    items,
    () =>
      closure_0.map((id) => {
        const findOpenTurnResult = closure_1_0(7982).findOpenTurn(messages.getMessages(id.id));
        const obj = closure_1_0(7982);
        const obj4 = { project: id, turnStartedAt: null, finishedAt: null };
        let conjureTurnStartedAtResult = null;
        if (null != findOpenTurnResult) {
          conjureTurnStartedAtResult = closure_1_0(11542).conjureTurnStartedAt(findOpenTurnResult);
          const tmpResult = closure_1_0(11542);
        }
        obj4.turnStartedAt = conjureTurnStartedAtResult;
        obj4.finishedAt = messages.getFinishedAt(id.id);
        return closure_1_0(11541).conjureProjectActivityAt(obj4);
      }),
    items1,
  );
}
