// discord_app/modules/quests/native/PlayableFrameBanner.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ComponentDispatchUtils from "../../../utils/ComponentDispatchUtils.tsx";
import QuestTypes from "../QuestTypes.tsx";
import PlayableTypes from "../../ads/PlayableTypes.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import PlayableStore from "PlayableStore.tsx";

const require = globalThis.__r;

require = fn;
const ComponentActions = fn(1071).ComponentActions;
const jsx = fn(21).jsx;
let closure_9 = new LoggerDefault("PlayableFrameBanner");
const PX_32 = nativeDefault.space.PX_32;
const createStyles = fn(5242);
let closure_11 = createStyles.createStyles((arg0) => {
  const obj = {
    banner: {
      bottom: Math.max(arg0, PX_32),
      paddingBottom: nativeDefault.space.PX_0,
      paddingHorizontal: nativeDefault.space.PX_24,
    },
  };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/PlayableFrameBanner.tsx");

export default function PlayableFrameBanner(frameId) {
  frameId = frameId.frameId;
  _require = frameId;
  const onHeightChange = frameId.onHeightChange;
  let stateFromStores;
  _slicedToArray = undefined;
  noop = undefined;
  closure_6 = undefined;
  let isInAppBrowserOpen;
  let callback1;
  items = [onHeightChange];
  const callback = noop.useCallback((nativeEvent) => onHeightChange(nativeEvent.nativeEvent.layout.height), items);
  const tmp2 = onHeightChange;
  const tmp4 = closure_11(onHeightChange(stateFromStores[9])().bottom);
  const tmp5 = _require;
  const items1 = [closure_6];
  const items2 = [frameId];
  stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => PlayableStore.getPlayableForFrame(closure_0),
    items2,
  );
  let obj2 = require("initialize");
  const getQuestImpressionId = require("ContentImpressionTrackerHooks").useGetQuestImpressionId();
  let obj3 = require("ContentImpressionTrackerHooks");
  [tmp9, c4] = noop.useState(false);
  noop = noop.useRef(0);
  closure_6 = noop.useRef(false);
  const tmp8 = _slicedToArray(noop.useState(false), 2);
  if (!isInAppBrowserOpen) {
    isInAppBrowserOpen = obj4.useIsInAppBrowserOpen();
  }
  const effect = obj.useEffect(() => {
    function handleStoreSheetFinished() {
      ref.current = ref.current + 1;
      closure_1_4(false);
    }
    let ComponentDispatch = frameId(stateFromStores[13]).ComponentDispatch;
    const subscription = ComponentDispatch.subscribe(
      isInAppBrowserOpen.QUEST_APP_STORE_OVERLAY_FINISHED,
      handleStoreSheetFinished,
    );
    return () => {
      const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
      ComponentDispatch.unsubscribe(ComponentActions.QUEST_APP_STORE_OVERLAY_FINISHED, handleStoreSheetFinished);
    };
  }, []);
  const items3 = [frameId, isInAppBrowserOpen];
  const effect1 = obj.useEffect(() => {
    if (isInAppBrowserOpen) {
      const obj2 = {
        type: "PLAYABLE_TIMER_PAUSE",
        frameId,
        reason: PlayableTypes.PlayableTimerPauseReason.EXTERNAL_LINK,
      };
      DispatcherDefault.dispatch(obj2);
      return () => {
        const obj = onHeightChange(stateFromStores[14]);
        obj.dispatch({
          type: "PLAYABLE_TIMER_RESUME",
          frameId,
          reason: frameId(stateFromStores[15]).PlayableTimerPauseReason.EXTERNAL_LINK,
        });
      };
    }
  }, items3);
  _require = getQuestImpressionId(function* (arg0) {
    if (ref2 === 2) {
      ref2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        ref2 = 2;
        if (0 === ref) {
          if (arg0 === 1) {
            ref2 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref2 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp4;
            closure_1 = tmp6;
            let current;
            closure_129_1 = undefined;
            closure_129_2 = undefined;
            if (null != closure_2) {
              if (!ref2.current) {
                ref2.current = true;
                current = ref.current;
                let v0 = 2;
                const obj5 = {
                  adContentId: tmp49.id,
                  adCreativeType: closure_0(stateFromStores[17]).AdCreativeType.PLAYABLE,
                  cta: tmp49.cta,
                };
                const obj6 = {
                  content: tmp48,
                  ctaContent: closure_0(stateFromStores[18]).QuestContentCTA.OPEN_GAME_LINK,
                  impressionId: tmp40(),
                  sourceQuestContent: closure_0(stateFromStores[19]).QuestContent.QUEST_BAR_MOBILE,
                };
                ref = 3;
                ref2 = 1;
                const obj7 = { value: closure_0(stateFromStores[16]).openAdGameLinkDirectly(obj5, obj6), done: false };
                return obj7;
              }
            }
            ref2 = 3;
          }
        } else if (1 !== tmp9) {
          if (2 === tmp9) {
            v0 = 1;
            closure_129_3 = tmp40;
            logger.error("Failed to open playable game link", closure_129_3);
          } else if (arg0 === 1) {
            ref2 = 3;
            throw value;
          } else if (arg0 === 2) {
            v0 = 0;
            ref2.current = false;
            ref2 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_129_1 = value;
            closure_129_2 = ref.current !== current;
            let tmp15 = false === closure_129_1;
            if (!tmp15) {
              tmp15 = closure_129_2;
            }
            if (!tmp15) {
              v0(true);
            }
            v0 = 1;
          }
          v0 = 0;
          ref2.current = false;
        }
        v0 = 0;
        ref2.current = false;
        throw tmp40;
      } catch (tmp40) {
        if (tmp5 === v0) {
          ref2 = tmp3;
          throw tmp40;
        } else if (tmp2 === tmp42) {
          ref = tmp2;
        } else {
          ref = tmp;
        }
      }
    }
  });
  const items4 = [stateFromStores, getQuestImpressionId];
  callback1 = obj.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items4);
  const items5 = [callback1];
  [][0] = callback1;
  const callback2 = obj.useCallback(() => {
    callback1(QuestTypes.QuestContent.PLAYABLE_SHEET_MOBILE);
  }, items5);
  let tmp15 = null;
  if (null != stateFromStores) {
    let obj5 = { style: tmp4.banner, onLayout: callback, ctaInfo: null, onContainerPress: null, onButtonPress: null };
    const tmp2Result = tmp2(tmp3[20]);
    obj5.ctaInfo = tmp5(tmp3[21]).getAdvertiserCtaInfo(stateFromStores);
    obj5.onContainerPress = callback2;
    obj5.onButtonPress = tmp14;
    tmp15 = callback1(tmp2Result, obj5);
    const tmp5Result = tmp5(tmp3[21]);
  }
  return tmp15;
}
export const PLAYABLE_BANNER_MIN_BOTTOM_OFFSET = PX_32;
