// discord_app/modules/quests/native/QuestDock/QuestDockExternalCoordinationContext.tsx
import DurationsDefault from "../../../../utils/Durations.tsx";
import QuestActionCreators from "../../QuestActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const QuestConstants = fn(6271);
const QuestDockMode = QuestConstants.QuestDockMode;
let QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
let closure_5 = fn(17679).QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD;
const jsx = fn(21).jsx;
({ CLOSED: metroImportDefault, COLLAPSED: closure_8, EXPANDED: closure_9, SOFT_DISMISSED: closure_10 } = QuestDockMode);
const SECOND = DurationsDefault.Millis.SECOND;
let obj = {
  restingQuestDockMode: null,
  setRestingQuestDockMode: null,
  lastScrollEventSourceId: null,
  questDockOffset: null,
};
let ReanimatedHelperTypes = fn(7609);
obj.restingQuestDockMode = ReanimatedHelperTypes.createFakeSharedValue(QuestDockMode.COLLAPSED);
obj.setRestingQuestDockMode = function setRestingQuestDockMode() {};
ReanimatedHelperTypes = fn(7609);
obj.lastScrollEventSourceId = ReanimatedHelperTypes.createFakeSharedValue(null);
ReanimatedHelperTypes = fn(7609);
obj.questDockOffset = ReanimatedHelperTypes.createFakeSharedValue(0);
let context = noop.createContext(obj);
const PlatformUtils = fn(1383);
let closure_13 = PlatformUtils.isAndroid();
let closure_14 = {
  code: "(function QuestDockExternalCoordinationContextTsx1(){let[restingQuestDockMode]=this.__closure;return restingQuestDockMode.get();})",
};
let closure_15 = {
  code: "(function QuestDockExternalCoordinationContextTsx2(nextMode,prevMode){let[scheduleOnRN,cancelReopenQuestDock]=this.__closure;if(nextMode!==prevMode){scheduleOnRN(cancelReopenQuestDock);}})",
};
let closure_16 = {
  code: "(function QuestDockExternalCoordinationContextTsx3(contentOffsetY,contentHeight,layoutHeight){let[isScrollHandlerEnabled,restingQuestDockMode,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_EXPANDED,lastContentOffsetY,lastScrollEventSourceId,id,scheduleOnRN,cancelReopenQuestDock,IS_ANDROID,QUEST_DOCK_MODE_CLOSED,scheduleReopenQuestDock,setRestingQuestDockMode,QUEST_DOCK_MODE_COLLAPSED,autoCloseEnabledSharedValue,QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD]=this.__closure;if(!isScrollHandlerEnabled.get())return;if(restingQuestDockMode.get()===QUEST_DOCK_MODE_SOFT_DISMISSED||restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED){return;}const lastContentOffsetYValue=lastContentOffsetY.get();lastContentOffsetY.set(contentOffsetY);if(lastContentOffsetYValue===contentOffsetY)return;const lastSourceId=lastScrollEventSourceId.get();if(id!=='guilds'){lastScrollEventSourceId.set(id);}const isFirstScrollEvent=id!=='guilds'&&id!==lastSourceId;if(isFirstScrollEvent)return;const isOverscrollingAtTop=contentOffsetY<0&&lastContentOffsetYValue<0;if(isOverscrollingAtTop){scheduleOnRN(cancelReopenQuestDock);return;}const hasLayoutData=layoutHeight!=null&&contentHeight!=null;const isOverscrollingAtBottom=hasLayoutData&&contentOffsetY+layoutHeight>=contentHeight;if(isOverscrollingAtBottom)return;const isScrolledToTop=contentOffsetY<=0&&(IS_ANDROID||lastContentOffsetYValue<=0);if(isScrolledToTop&&restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED){if(IS_ANDROID){scheduleOnRN(scheduleReopenQuestDock);}else{scheduleOnRN(setRestingQuestDockMode,QUEST_DOCK_MODE_COLLAPSED);}return;}const isScrollingDown=contentOffsetY>lastContentOffsetYValue&&contentOffsetY>0&&lastContentOffsetYValue>0;const isScrollingUp=contentOffsetY<lastContentOffsetYValue;const scrollDistance=Math.abs(lastContentOffsetYValue-contentOffsetY);if(autoCloseEnabledSharedValue.get()&&isScrollingDown&&restingQuestDockMode.get()===QUEST_DOCK_MODE_COLLAPSED){scheduleOnRN(setRestingQuestDockMode,QUEST_DOCK_MODE_CLOSED);}else if(isScrollingUp&&restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED&&scrollDistance>=QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD){scheduleOnRN(scheduleReopenQuestDock);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockExternalCoordinationContext.tsx");

export const QuestDockExternalCoordinationContext = context;
export const QuestDockExternalCoordinationContextProvider = noop.memo(
  function QuestDockExternalCoordinationContextProviderInner(children) {
    sharedValue = sharedValue(sharedValue1[6]).useSharedValue(null);
    let obj = sharedValue(sharedValue1[6]);
    sharedValue1 = sharedValue(sharedValue1[6]).useSharedValue(0);
    const obj2 = sharedValue(sharedValue1[6]);
    const sharedValue2 = sharedValue(sharedValue1[6]).useSharedValue(setRestingQuestDockMode.COLLAPSED);
    items = [sharedValue2, sharedValue1];
    setRestingQuestDockMode = sharedValue2.useCallback((mode, creativeId) => {
      const result = sharedValue1.set(0);
      const result1 = sharedValue2.set(mode);
      if (mode !== QuestDockMode.RESET_TO_PREVIOUS) {
        const result2 = QuestActionCreators.updatePrevRestingQuestDockMode(mode, creativeId);
      }
    }, items);
    const items1 = [sharedValue, sharedValue2, setRestingQuestDockMode, sharedValue1];
    const obj3 = sharedValue(sharedValue1[6]);
    return (
      <context.Provider
        value={sharedValue2.useMemo(
          () => ({
            lastScrollEventSourceId: sharedValue,
            restingQuestDockMode: sharedValue2,
            setRestingQuestDockMode,
            questDockOffset: sharedValue1,
          }),
          items1,
        )}
      >
        {children.children}
      </context.Provider>
    );
  },
);
export function useExternalScrollEventHandler(id) {
  id = id.id;
  noop = undefined;
  QuestsExperimentLocations = undefined;
  c5 = undefined;
  context = noop.useContext(c12);
  const setRestingQuestDockMode = context.setRestingQuestDockMode;
  _require = setRestingQuestDockMode;
  const restingQuestDockMode = context.restingQuestDockMode;
  dependencyMap = restingQuestDockMode;
  const lastScrollEventSourceId = context.lastScrollEventSourceId;
  const MobileQuestDockClosedStateExperiment =
    require("MobileQuestDockClosedStateExperiment").MobileQuestDockClosedStateExperiment;
  const autoCloseEnabled = MobileQuestDockClosedStateExperiment.useConfig(
    { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE },
    { autoTrackExposure: false },
  ).autoCloseEnabled;
  noop = autoCloseEnabled;
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(autoCloseEnabled);
  c3 = sharedValue;
  items = [autoCloseEnabled, sharedValue];
  const effect = noop.useEffect(() => {
    const result = _undefined3.set(c2);
  }, items);
  QuestsExperimentLocations = noop.useRef(-1);
  const items1 = [setRestingQuestDockMode, restingQuestDockMode];
  const callback = noop.useCallback(() => {
    if (-1 !== _undefined4.current) {
      const _window = window;
      window.clearTimeout(_undefined4.current);
    }
    _undefined4.current = window.setTimeout(() => {
      if (_undefined2.get() !== constants.EXPANDED) {
        _undefined(tmp.COLLAPSED);
      }
    }, 500);
  }, items1);
  const callback1 = noop.useCallback(() => {
    if (-1 !== _undefined4.current) {
      const _window = window;
      window.clearTimeout(tmp.current);
    }
  }, []);
  const obj2 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const obj3 = require("../../../../../_runtime/metro/01662__.js");
  const items2 = [c14, restingQuestDockMode];
  _require = undefined;
  [tmp8, tmp9] = items2;
  class QuestDockExternalCoordinationContextTsx1 {
    constructor() {
      return closure_0.get();
    }
  }
  const items3 = [tmp9];
  QuestDockExternalCoordinationContextTsx1.__closure = items3;
  QuestDockExternalCoordinationContextTsx1.__workletHash = 4531016347305;
  QuestDockExternalCoordinationContextTsx1.__initData = tmp8;
  const items4 = [c15, require("../../../../../_runtime/metro/01715__.js").scheduleOnRN, callback1];
  _require = undefined;
  dependencyMap = undefined;
  [tmp10, tmp11, tmp12] = items4;
  class QuestDockExternalCoordinationContextTsx2 {
    constructor(arg0, arg1) {
      if (id !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1);
      }
      return;
    }
  }
  const items5 = [tmp11, tmp12];
  QuestDockExternalCoordinationContextTsx2.__closure = items5;
  QuestDockExternalCoordinationContextTsx2.__workletHash = 3450868736561;
  QuestDockExternalCoordinationContextTsx2.__initData = tmp10;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    QuestDockExternalCoordinationContextTsx1,
    QuestDockExternalCoordinationContextTsx2,
  );
  const obj4 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const tmp2Result = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  c5 = sharedValue2;
  const items6 = [sharedValue2];
  const effect1 = obj.useEffect(() => {
    const timeout = setTimeout(() => {
      const result = _undefined5.set(true);
    }, c11);
    return () => {
      clearTimeout(closure_0);
    };
  }, items6);
  const items7 = [
    closure_16,
    sharedValue2,
    restingQuestDockMode,
    c10,
    c9,
    sharedValue1,
    lastScrollEventSourceId,
    id,
    require("../../../../../_runtime/metro/01715__.js").scheduleOnRN,
    callback1,
    c13,
    c7,
    callback,
    setRestingQuestDockMode,
    c8,
    sharedValue,
    c5,
  ];
  _require = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c3 = undefined;
  QuestsExperimentLocations = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  [
    tmp17,
    tmp18,
    tmp19,
    tmp20,
    tmp21,
    tmp22,
    tmp23,
    tmp24,
    tmp25,
    tmp26,
    tmp27,
    tmp28,
    tmp29,
    tmp30,
    tmp31,
    tmp32,
    tmp33,
  ] = items7;
  class QuestDockExternalCoordinationContextTsx3 {
    constructor(arg0, arg1, arg2) {
      if (closure_0.get()) {
        obj = closure_1;
        tmp = closure_2;
        if (closure_1.get() !== closure_2) {
          tmp31 = closure_3;
          if (obj.get() !== closure_3) {
            tmp32 = id;
            tmp33 = closure_4;
            value = closure_4.get();
            result = closure_4.set(id);
            if (value !== id) {
              obj2 = closure_5;
              tmp37 = closure_6;
              str = "guilds";
              value1 = closure_5.get();
              if ("guilds" !== closure_6) {
                result1 = obj2.set(tmp37);
              }
              if ("guilds" === tmp37) {
                num = 0;
                if (id < 0) {
                  if (value < 0) {
                    tmp28 = closure_7;
                    tmp29 = closure_8;
                    tmp30 = closure_7(closure_8);
                  }
                }
                tmp3 = arg2;
                tmp4 = null;
                if (null != arg2) {
                  tmp5 = arg1;
                  if (null != arg1) {
                  }
                }
                if (id <= 0) {
                  if (closure_9) {
                    tmp7 = closure_10;
                    if (obj.get() === closure_10) {
                      tmp22 = closure_7;
                      if (tmp6) {
                        tmp26 = closure_11;
                        tmp22Result = tmp22(closure_11);
                      } else {
                        tmp23 = closure_12;
                        tmp24 = closure_13;
                        tmp22Result1 = tmp22(closure_12, closure_13);
                      }
                    }
                  }
                }
                tmp8 = globalThis;
                _Math = Math;
                tmp10 = closure_14;
                absolute = Math.abs(value - id);
                if (closure_14.get()) {
                  if (id > value) {
                    if (id > 0) {
                      if (value > 0) {
                        tmp11 = closure_13;
                        if (obj.get() === closure_13) {
                          tmp18 = closure_7;
                          tmp19 = closure_12;
                          tmp20 = closure_10;
                          tmp21 = closure_7(closure_12, closure_10);
                        }
                      }
                    }
                  }
                }
                tmp12 = id < value;
                if (tmp12) {
                  tmp13 = closure_10;
                  tmp12 = obj.get() === closure_10;
                }
                if (tmp12) {
                  tmp14 = closure_15;
                  tmp12 = absolute >= closure_15;
                }
                if (tmp12) {
                  tmp15 = closure_7;
                  tmp16 = closure_11;
                  tmp17 = closure_7(closure_11);
                }
              }
            }
          }
        }
      }
      return;
    }
  }
  const items8 = [
    tmp18,
    tmp19,
    tmp20,
    tmp21,
    tmp22,
    tmp23,
    tmp24,
    tmp25,
    tmp26,
    tmp27,
    tmp28,
    tmp29,
    tmp30,
    tmp31,
    tmp32,
    tmp33,
  ];
  QuestDockExternalCoordinationContextTsx3.__closure = items8;
  QuestDockExternalCoordinationContextTsx3.__workletHash = 4901223930452;
  QuestDockExternalCoordinationContextTsx3.__initData = tmp17;
  const items9 = [
    id,
    sharedValue,
    sharedValue1,
    lastScrollEventSourceId,
    restingQuestDockMode,
    callback,
    setRestingQuestDockMode,
    callback1,
    sharedValue2,
  ];
  return noop.useCallback(QuestDockExternalCoordinationContextTsx3, items9);
}
