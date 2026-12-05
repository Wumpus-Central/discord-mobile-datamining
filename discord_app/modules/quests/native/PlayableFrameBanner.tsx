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
const createStyles = fn(5186);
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
  let stateFromStores;
  let getQuestImpressionId;
  asyncGeneratorStep = undefined;
  noop = undefined;
  let isInAppBrowserOpen;
  let callback;
  const tmp = stateFromStores;
  const tmp3 = closure_11(stateFromStores(getQuestImpressionId[9])().bottom);
  const tmp4 = _require;
  items = [isInAppBrowserOpen];
  const items1 = [frameId];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => PlayableStore.getPlayableForFrame(closure_0),
    items1,
  );
  let obj = require("initialize");
  getQuestImpressionId = require("ContentImpressionTrackerHooks").useGetQuestImpressionId();
  let obj2 = require("ContentImpressionTrackerHooks");
  [tmp8, c3] = noop.useState(false);
  _slicedToArray = noop.useRef(0);
  noop = noop.useRef(false);
  const tmp7 = _slicedToArray(noop.useState(false), 2);
  if (!isInAppBrowserOpen) {
    isInAppBrowserOpen = obj4.useIsInAppBrowserOpen();
  }
  const effect = obj3.useEffect(() => {
    function handleStoreSheetFinished() {
      ref.current = ref.current + 1;
      closure_1_3(false);
    }
    let ComponentDispatch = frameId(getQuestImpressionId[13]).ComponentDispatch;
    const subscription = ComponentDispatch.subscribe(
      callback.QUEST_APP_STORE_OVERLAY_FINISHED,
      handleStoreSheetFinished,
    );
    return () => {
      const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
      ComponentDispatch.unsubscribe(ComponentActions.QUEST_APP_STORE_OVERLAY_FINISHED, handleStoreSheetFinished);
    };
  }, []);
  const items2 = [frameId, isInAppBrowserOpen];
  const effect1 = obj3.useEffect(() => {
    if (isInAppBrowserOpen) {
      const obj2 = {
        type: "PLAYABLE_TIMER_PAUSE",
        frameId,
        reason: PlayableTypes.PlayableTimerPauseReason.EXTERNAL_LINK,
      };
      DispatcherDefault.dispatch(obj2);
      return () => {
        const obj = stateFromStores(getQuestImpressionId[14]);
        obj.dispatch({
          type: "PLAYABLE_TIMER_RESUME",
          frameId,
          reason: frameId(getQuestImpressionId[15]).PlayableTimerPauseReason.EXTERNAL_LINK,
        });
      };
    }
  }, items2);
  _require = asyncGeneratorStep(async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === ref2) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_1 = tmp6;
            let current;
            closure_129_1 = undefined;
            closure_129_2 = undefined;
            if (null != closure_1) {
              if (!ref2.current) {
                ref2.current = true;
                current = ref.current;
                ref = 2;
                const obj5 = {
                  adContentId: tmp49.id,
                  adCreativeType: closure_0(getQuestImpressionId[17]).AdCreativeType.PLAYABLE,
                  cta: tmp49.cta,
                };
                const obj6 = {
                  content: tmp48,
                  ctaContent: closure_0(getQuestImpressionId[18]).QuestContentCTA.OPEN_GAME_LINK,
                  impressionId: tmp4(),
                  sourceQuestContent: closure_0(getQuestImpressionId[19]).QuestContent.QUEST_BAR_MOBILE,
                };
                ref2 = 3;
                c6 = 1;
                const obj7 = {
                  value: closure_0(getQuestImpressionId[16]).openAdGameLinkDirectly(obj5, obj6),
                  done: false,
                };
                return obj7;
              }
            }
            c6 = 3;
          }
        } else if (1 !== tmp9) {
          if (2 === tmp9) {
            ref = 1;
            closure_129_3 = tmp40;
            logger.error("Failed to open playable game link", closure_129_3);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            ref2.current = false;
            c6 = 3;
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
              tmp40(true);
            }
            ref = 1;
          }
          ref = 0;
          ref2.current = false;
        }
        ref = 0;
        ref2.current = false;
        throw tmp40;
      } catch (tmp40) {
        if (tmp5 === ref) {
          c6 = tmp3;
          throw tmp40;
        } else if (tmp2 === tmp42) {
          ref2 = tmp2;
        } else {
          ref2 = tmp;
        }
      }
    }
  });
  const items3 = [stateFromStores, getQuestImpressionId];
  callback = obj3.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items3);
  const items4 = [callback];
  [][0] = callback;
  const callback1 = obj3.useCallback(() => {
    callback(QuestTypes.QuestContent.PLAYABLE_SHEET_MOBILE);
  }, items4);
  let tmp14 = null;
  if (null != stateFromStores) {
    let obj5 = { style: tmp3.banner, ctaInfo: null, onContainerPress: null, onButtonPress: null };
    const tmpResult = tmp(tmp2[20]);
    obj5.ctaInfo = tmp4(tmp2[21]).getAdvertiserCtaInfo(stateFromStores);
    obj5.onContainerPress = callback1;
    obj5.onButtonPress = tmp13;
    tmp14 = <tmpResult style={tmp3.banner} ctaInfo={null} onContainerPress={null} onButtonPress={null} />;
    const tmp4Result = tmp4(tmp2[21]);
  }
  return tmp14;
}
