// discord_app/modules/user_profile/hooks/useWidgetPickerCategories.tsx
import useGetOrFetchApplicationsDefault from "../../applications/useGetOrFetchApplications.tsx";
import ConjureActionCreators from "../../conjure/projects/ConjureActionCreators.tsx";
import ApplicationWidgetConfigStatus from "../../../../discord_common/js/shared/shared-constants/ApplicationWidgetConfigStatus.tsx";
import useStableAddableWidgetsDefault from "useStableAddableWidgets.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationWidgetConfigStore from "../../application_widget/ApplicationWidgetConfigStore.tsx";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ConjureProjectStore from "../../conjure/projects/ConjureProjectStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/useWidgetPickerCategories.tsx");

export default function useWidgetPickerCategories() {
  let obj = mapped(12);
  [arr, tmp2] = mapped(12).partition(
    useStableAddableWidgetsDefault(),
    (arg0) => arg0 instanceof mapped(closure_2[7]).ApplicationWidget,
  );
  mapped = arr.map((applicationId) => applicationId.applicationId);
  useGetOrFetchApplicationsDefault(mapped);
  let tmp = _slicedToArray(
    mapped(12).partition(
      useStableAddableWidgetsDefault(),
      (arg0) => arg0 instanceof mapped(closure_2[7]).ApplicationWidget,
    ),
    2,
  );
  items = [gameStatsWidgets];
  importDefault = mapped(504).useStateFromStoresObject(items, () => {
    const found = mapped.filter((item) => gameStatsWidgets.isHydrated(item));
    return Object.fromEntries(
      found.map((item) => {
        items = [item, gameStatsWidgets.getApplication(item)];
        return items;
      }),
    );
  });
  const DeveloperMode = mapped(5226).DeveloperMode;
  dependencyMap = DeveloperMode.useSetting();
  const obj2 = mapped(504);
  const items1 = [closure_5];
  const stateFromStoresObject = mapped(504).useStateFromStoresObject(items1, () => ({
    featuredIds: closure_5.getFeaturedApplicationIds(),
    configs: closure_5.getAllConfigsByApplication(),
  }));
  ({ featuredIds: _slicedToArray, configs: noop } = stateFromStoresObject);
  const obj3 = mapped(504);
  const items2 = [appWidgets];
  closure_5 = mapped(504).useStateFromStoresArray(items2, () => appWidgets.getOwnedProjects());
  gameStatsWidgets = [];
  appWidgets = [];
  closure_8 = false;
  function _loop() {
    const id = tmp2;
    const hasItem = _slicedToArray.includes(closure_9.applicationId);
    if (null == closure_1[closure_9.applicationId]) {
      if (hasItem) {
        gameStatsWidgets.push(closure_9);
      }
      return 0;
    } else {
      if (!hasItem) {
        if (!closure_8) {
          closure_8 = tmp4;
        }
        if (!closure_2) {
          let status;
          if (noop[tmp2.id] != null) {
            const first = tmp8[0];
            if (first != null) {
              status = first.status;
            }
          }
          if (status !== ApplicationWidgetConfigStatus.ApplicationWidgetConfigStatus.PUBLISHED) {
            return 0;
          }
        }
        if (null != tmp2.conjureProjectId) {
          if (
            !closure_5.some((install_scope) => {
              let tmp = "user" === install_scope.install_scope;
              if (tmp) {
                tmp = install_scope.application_id === id.id;
              }
              return tmp;
            })
          ) {
            return 0;
          }
        }
      }
      tmp2.hasOfficialGameLink ? gameStatsWidgets : appWidgets.push(closure_9);
      const arr = tmp2.hasOfficialGameLink ? gameStatsWidgets : appWidgets;
    }
  }
  const iter = arr[Symbol.iterator]();
  while (iter !== undefined) {
    closure_9 = iter.next();
    let _loopResult = _loop();
    continue;
  }
  const items5 = [closure_8];
  const effect = noop.useEffect(() => {
    let tmp = closure_8;
    if (closure_8) {
      tmp = !ConjureProjectStore.hasFetchedOwnedProjects();
    }
    if (tmp) {
      ConjureActionCreators.listMyProjects();
    }
  }, items5);
  return { gameStatsWidgets, appWidgets, interestsWidgets };
}
