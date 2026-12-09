// discord_app/modules/qualtrics/native/NPSSurveyInvite.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import NavigationRouteUtils from "../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import Types from "../../main_tabs_v2/Types.tsx";
import SurveyActionCreators from "../../../actions/SurveyActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../action_sheet/native/ActionSheetStore.tsx";
import NativeMenuStore from "../../native_menu/native/NativeMenuStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import SurveyStore from "../../../stores/SurveyStore.tsx";
import AlertStore from "../../../stores/native/AlertStore.tsx";
import AppStateStore from "../../../stores/native/AppStateStore.tsx";

require = fn;
function NPSInvite(survey) {
  survey = survey.survey;
  importDefault = undefined;
  let first;
  const drawerWidth = survey(first[23]).useDrawerWidth();
  let obj = survey(first[23]);
  const youBarHorizontalMargin = survey(first[24]).useYouBarHorizontalMargin();
  let obj2 = survey(first[24]);
  let obj3 = survey(first[25]);
  const tmp5 = closure_18(drawerWidth, youBarHorizontalMargin, survey(first[25]).useYouBarTotalHeight());
  const currentNavigationRouteName = survey(first[16]).useCurrentNavigationRouteName();
  let obj4 = survey(first[16]);
  const isChannelFocused = survey(first[17]).useIsChannelFocused();
  const obj5 = survey(first[17]);
  const isMobileQuestDockRendered = survey(first[19]).useIsMobileQuestDockRendered();
  let obj6 = survey(first[19]);
  const tmp10 = require("useKeyboardIsOpen")({ includeCustomKeyboard: true });
  const connectionBannerHeight = survey(first[21]).useConnectionBannerHeight();
  const obj7 = survey(first[21]);
  const isModalOpen = survey(first[16]).useIsModalOpen();
  const obj8 = survey(first[16]);
  items = [ActionSheetStore, NativeMenuStore, AlertStore, RTCConnectionStore, AppStateStore];
  let tmp13 =
    survey(first[22]).useStateFromStores(items, () => {
      const isOpenResult = open.isOpen();
      let tmp2 = !isOpenResult;
      if (!isOpenResult) {
        tmp2 = !open2.isOpen();
      }
      if (tmp2) {
        tmp2 = null == _alert.getAlert();
      }
      if (tmp2) {
        tmp2 = null == channelId.getChannelId();
      }
      if (tmp2) {
        tmp2 = state.getState() === constants2.ACTIVE;
      }
      return tmp2;
    }) &&
    !isModalOpen &&
    !isMobileQuestDockRendered;
  if (tmp13) {
    let isChatBesideChannelList = !isChannelFocused;
    if (isChannelFocused) {
      isChatBesideChannelList = require("useChatLayout")().isChatBesideChannelList;
    }
    tmp13 = isChatBesideChannelList;
  }
  if (tmp13) {
    tmp13 = !tmp10;
  }
  if (tmp13) {
    tmp13 = 0 === connectionBannerHeight;
  }
  if (tmp13) {
    const obj10 = { name: currentNavigationRouteName };
    tmp13 = null != tmp(tmp2[16]).coerceGuildsRoute(obj10);
    const tmpResult = tmp(tmp2[16]);
  }
  importDefault = tmp13;
  first = _slicedToArray(
    noop.useState(() => survey(first[26]).v4()),
    1,
  )[0];
  noop.useRef(false);
  const items1 = [tmp13, first, ,];
  ({ id: arr2[2], key: arr2[3] } = survey);
  const effect = noop.useEffect(() => {
    survey = async function _markSeen(response_id) {
      closure_1 = tmp3;
      await closure_2_0(17817).surveySeen(tmp7.key);
      if (1 === tmp7) {
        c3 = 0;
        closure_128_0 = closure_2;
        closure_2_1(1244).captureException(closure_128_0);
        c5 = 3;
        closure_2_1(1244);
      } else if (response_id === 1) {
        c5 = 3;
        throw value;
      } else if (response_id !== 2) {
        c3 = 0;
      }
      return value;
    };
    let tmp = closure_1;
    setNPSSurveyInviteVisible(closure_1);
    if (closure_1) {
      tmp = !ref.current;
    }
    if (tmp) {
      ref.current = true;
      const obj2 = { survey_id: survey.id, response_id };
      closure_1(response_id[27]).track(constants.SENTIMENT_SURVEY_SHOWN, obj2);
      const AccessibilityAnnouncer = survey(response_id[28]).AccessibilityAnnouncer;
      const intl = survey(response_id[29]).intl;
      AccessibilityAnnouncer.announce(intl.string(closure_1(response_id[30])["8I9sPr"]), "polite");
      (function markSeen() {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      const obj = closure_1(response_id[27]);
    }
  }, items1);
  const effect1 = noop.useEffect(() => () => closure_1_14(false), []);
  let tmp18 = null;
  if (tmp13) {
    const obj11 = { style: tmp5.invite, children: null };
    function dismissInvite() {
      AnalyticsUtilsDefault.track(constants.SENTIMENT_SURVEY_ACTIONED, {
        survey_id: survey.id,
        response_id,
        action_type: "dismissed",
        has_text: false,
      });
      const obj2 = { survey_id: survey.id, response_id, action_type: "dismissed", has_text: false };
      SurveyActionCreators.surveyHide(survey.key, true);
    }
    const obj12 = {
      start: true,
      end: true,
      icon: null,
      label: null,
      subLabel: null,
      trailing: null,
      onPress: null,
      accessibilityActions: null,
      onAccessibilityAction: null,
    };
    const obj13 = { IconComponent: tmp(tmp2[34]).ClipboardCheckIcon };
    obj12.icon = jsx(tmp(tmp2[33]).TableRow.Icon, { IconComponent: tmp(tmp2[34]).ClipboardCheckIcon });
    let intl = tmp(tmp2[29]).intl;
    obj12.label = intl.string(tmp8(tmp2[30])["8I9sPr"]);
    const intl2 = tmp(tmp2[29]).intl;
    obj12.subLabel = intl2.string(tmp8(tmp2[30]).MDdo61);
    const obj14 = {
      icon: jsx(tmp(tmp2[36]).XSmallIcon, {}),
      variant: "tertiary",
      size: "sm",
      accessibilityLabel: null,
      onPress: null,
    };
    const intl3 = tmp(tmp2[29]).intl;
    obj14.accessibilityLabel = intl3.string(tmp(tmp2[29]).t.cpT0Cq);
    obj14.onPress = dismissInvite;
    obj12.trailing = jsx(tmp(tmp2[35]).IconButton, {
      icon: jsx(tmp(tmp2[36]).XSmallIcon, {}),
      variant: "tertiary",
      size: "sm",
      accessibilityLabel: null,
      onPress: null,
    });
    obj12.onPress = function openSurvey() {
      if (!obj.isModalOpen()) {
        const obj2 = ModalActionCreatorsDefault;
        const tmp4 = asyncRequireImpl(18676, dependencyMap.paths);
        const obj4 = { surveyId: null, surveyKey: null, responseId: null };
        ({ id: obj3.surveyId, key: obj3.surveyKey } = survey);
        obj4.responseId = responseId;
        const obj6 = { trigger: Types.ModalOpenTrigger.USER_INTERACTION };
        obj2.pushLazy(tmp4, obj4, responseId, obj6);
      }
      obj = NavigationRouteUtils;
    };
    const obj15 = { name: "dismiss", label: null };
    const intl4 = tmp(tmp2[29]).intl;
    obj15.label = intl4.string(tmp(tmp2[29]).t.cpT0Cq);
    const items2 = [obj15];
    obj12.accessibilityActions = items2;
    obj12.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
      if ("dismiss" === nativeEvent.nativeEvent.actionName) {
        const obj2 = { survey_id: survey.id, response_id, action_type: "dismissed", has_text: false };
        AnalyticsUtilsDefault.track(constants.SENTIMENT_SURVEY_ACTIONED, obj2);
        SurveyActionCreators.surveyHide(survey.key, true);
      }
    };
    obj11.children = jsx(tmp(tmp2[33]).TableRow, {
      start: true,
      end: true,
      icon: null,
      label: null,
      subLabel: null,
      trailing: null,
      onPress: null,
      accessibilityActions: null,
      onAccessibilityAction: null,
    });
    tmp18 = <View style={tmp5.invite}>{null}</View>;
  }
  return tmp18;
}
const View = fn(17).View;
const setNPSSurveyInviteVisible = fn(18632).setNPSSurveyInviteVisible;
const Constants = fn(1071);
({ AnalyticEvents: closure_15, AppStates: closure_16 } = Constants);
const jsx = fn(21).jsx;
const createStyles = fn(5204);
let closure_18 = createStyles.createStyles((arg0, marginHorizontal, arg2) => {
  const obj = { invite: null };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  obj.invite = {
    position: "absolute",
    width: arg0 - 2 * marginHorizontal,
    marginHorizontal,
    bottom: arg2 + nativeDefault.space.PX_8,
    borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSSurveyInvite.tsx");

export default function NPSSurveyInvite() {
  items = [SurveyStore, AuthenticationStore];
  const stateFromStoresObject = initialize.useStateFromStoresObject(items, () => ({
    survey: currentSurvey.getCurrentSurvey(),
    userId: id.getId(),
  }));
  ({ survey, userId } = stateFromStoresObject);
  let nps;
  if (survey != null) {
    nps = survey.nps;
  }
  let tmp3 = null;
  if (true === nps) {
    tmp3 = null;
    if (null != userId) {
      const obj2 = { survey };
      const _HermesInternal = HermesInternal;
      tmp3 = <NPSInvite key={"" + userId + ":" + survey.key} survey={survey} />;
    }
  }
  return tmp3;
}
