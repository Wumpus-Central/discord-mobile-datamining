// discord_app/modules/conjure/home/useConjureHomeOwnProjects.tsx
import conjureHomeProjectOrder from "conjureHomeProjectOrder.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/useConjureHomeOwnProjects.tsx");

export default function useConjureHomeOwnProjects() {
  const f104149 = () => ownedProjects.getOwnedProjects();
  return f104149(504).useStateFromStoresArray(f104149(11566).CONJURE_RAIL_ACTIVITY_STORES, () => {
    let obj = conjureHomeProjectOrder;
    return obj.sortConjureProjectsByActivity(
      f104149().map((id) => {
        const findOpenTurnResult = closure_1_0(dependencyMap[5]).findOpenTurn(messages.getMessages(id.id));
        const obj3 = { project: id, turnStartedAt: null, finishedAt: null, priority: null };
        let conjureTurnStartedAtResult = null;
        if (null != findOpenTurnResult) {
          conjureTurnStartedAtResult = closure_1_0(dependencyMap[6]).conjureTurnStartedAt(findOpenTurnResult);
          const tmpResult = closure_1_0(dependencyMap[6]);
        }
        obj3.turnStartedAt = conjureTurnStartedAtResult;
        obj3.finishedAt = messages.getFinishedAt(id.id);
        const obj = closure_1_0(dependencyMap[5]);
        obj3.priority = closure_1_0(dependencyMap[3]).readConjureProjectPriority(id.id);
        return obj3;
      }),
    );
  }, []);
}
export function useConjureProjectsByActivity(getListedConjureProjects) {
  _require = getListedConjureProjects;
  if (items === undefined) {
    items = [];
  }
  return require("initialize").useStateFromStoresArray(
    require("conjureRailActivity").CONJURE_RAIL_ACTIVITY_STORES,
    () => {
      let obj = conjureHomeProjectOrder;
      return obj.sortConjureProjectsByActivity(
        f104149().map((id) => {
          const findOpenTurnResult = closure_1_0(dependencyMap[5]).findOpenTurn(messages.getMessages(id.id));
          const obj3 = { project: id, turnStartedAt: null, finishedAt: null, priority: null };
          let conjureTurnStartedAtResult = null;
          if (null != findOpenTurnResult) {
            conjureTurnStartedAtResult = closure_1_0(dependencyMap[6]).conjureTurnStartedAt(findOpenTurnResult);
            const tmpResult = closure_1_0(dependencyMap[6]);
          }
          obj3.turnStartedAt = conjureTurnStartedAtResult;
          obj3.finishedAt = messages.getFinishedAt(id.id);
          const obj = closure_1_0(dependencyMap[5]);
          obj3.priority = closure_1_0(dependencyMap[3]).readConjureProjectPriority(id.id);
          return obj3;
        }),
      );
    },
    items,
  );
}
