// discord_app/modules/quests/native/QuestDock/QuestDockGestureContext.tsx
import subscribeToWindowDimensionsDefault from "../../../screen/subscribeToWindowDimensions.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import QuestDockStore from "QuestDockStore.tsx";

const require = fn;
const QuestDockMode = fn(6106).QuestDockMode;
const height = fn(17235).QUEST_DOCK_COLLAPSED_HEIGHT;
const jsx = fn(21).jsx;
const obj = {
  questDockWrapperSpecs: null,
  windowDimensions: null,
  activeQuestDockMode: null,
  minExpandedContentHeight: null,
};
let ReanimatedHelperTypes = fn(7444);
obj.questDockWrapperSpecs = ReanimatedHelperTypes.createFakeSharedValue({
  width: 0,
  height: 0,
  x: 0,
  y: 0,
  prevDeltaY: 0,
});
ReanimatedHelperTypes = fn(7444);
obj.windowDimensions = ReanimatedHelperTypes.createFakeSharedValue({
  width: 0,
  height: 0,
  maxContentHeight: 0,
  landscape: false,
});
ReanimatedHelperTypes = fn(7444);
obj.activeQuestDockMode = ReanimatedHelperTypes.createFakeSharedValue(QuestDockMode.COLLAPSED);
ReanimatedHelperTypes = fn(7444);
obj.minExpandedContentHeight = ReanimatedHelperTypes.createFakeSharedValue(0);
const context = noop.createContext(obj);
let size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockGestureContext.tsx");

export const QuestDockGestureContext = context;
export const QuestDockGestureContextProvider = noop.memo(function QuestDockGestureContextProviderInner(children) {
  let creativeId = children.creativeId;
  let size = sharedValue3.useMemo(sharedValue(sharedValue2[6]).getWindowDimensions, []);
  const size1 = {
    width: size.width,
    height: size.height,
    landscape: size.width > size.height,
    maxContentHeight: size.height,
  };
  sharedValue = sharedValue(sharedValue2[7]).useSharedValue(size1);
  const obj2 = sharedValue(sharedValue2[7]);
  const tmp2 = sharedValue;
  const tmp3 = sharedValue2;
  const youBarHorizontalMargin = sharedValue(sharedValue2[8]).useYouBarHorizontalMargin();
  const obj4 = sharedValue(sharedValue2[8]);
  const safeAreaInsets = sharedValue(sharedValue2[9]).getSafeAreaInsets();
  ({ left, right } = safeAreaInsets);
  const obj5 = sharedValue(sharedValue2[9]);
  const size2 = { width: null, height: null, x: 0, y: -8, prevDeltaY: 0 };
  const obj6 = sharedValue(sharedValue2[7]);
  size2.width = sharedValue(sharedValue2[10]).getQuestDockCollapsedWidth(
    size.width,
    left,
    right,
    youBarHorizontalMargin,
  );
  size2.height = height;
  const sharedValue1 = obj6.useSharedValue(size2);
  const obj8 = sharedValue(sharedValue2[10]);
  const obj9 = sharedValue(sharedValue2[7]);
  if (creativeId == null) {
    creativeId = null;
  }
  sharedValue2 = obj9.useSharedValue(
    sharedValue(sharedValue2[10]).isSoftDismissed(QuestDockStore.getQuestDockSoftDismissedAt(creativeId))
      ? QuestDockMode.SOFT_DISMISSED
      : QuestDockMode.COLLAPSED,
  );
  const obj10 = sharedValue(sharedValue2[10]);
  sharedValue3 = tmp2(tmp3[7]).useSharedValue(children.expandedHeight);
  items = [sharedValue];
  const effect = obj.useEffect(
    () =>
      subscribeToWindowDimensionsDefault((arg0) => {
        ({ width, height } = arg0);
        const size = { width, height, landscape: width > height, maxContentHeight: height };
        const result = sharedValue.set(size);
      }),
    items,
  );
  const items1 = [sharedValue, sharedValue1, sharedValue2, sharedValue3];
  const tmp2Result = tmp2(tmp3[7]);
  return (
    <context.Provider
      value={sharedValue3.useMemo(
        () => ({
          windowDimensions: sharedValue,
          questDockWrapperSpecs: sharedValue1,
          activeQuestDockMode: sharedValue2,
          minExpandedContentHeight: sharedValue3,
        }),
        items1,
      )}
    >
      {children.children}
    </context.Provider>
  );
});
