// discord_app/modules/qualtrics/native/SurveyInvite.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import asyncRequireImpl from "../../../../_runtime/02126_asyncRequireImpl.js";
import _modDef2200 from "../SentimentSurveyCard.messages.js";
import AccessibilityAnnouncer2 from "../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import NavigationRouteUtils from "../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import Types from "../../main_tabs_v2/Types.tsx";
import SurveyActionCreators from "../../../actions/SurveyActionCreators.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../action_sheet/native/ActionSheetStore.tsx";
import NativeMenuStore from "../../native_menu/native/NativeMenuStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import SurveyStore from "../../../stores/SurveyStore.tsx";
import AlertStore from "../../../stores/native/AlertStore.tsx";
import AppStateStore from "../../../stores/native/AppStateStore.tsx";

require = fn;
function Invite(announcement) {
  announcement = announcement.announcement;
  ({ onOpen: importDefault, onDismiss } = announcement);
  closure_3 = undefined;
  noop = undefined;
  const drawerWidth = announcement(onDismiss[23]).useDrawerWidth();
  let obj = announcement(onDismiss[23]);
  const youBarHorizontalMargin = announcement(onDismiss[24]).useYouBarHorizontalMargin();
  const obj2 = announcement(onDismiss[24]);
  const obj3 = announcement(onDismiss[25]);
  const tmp5 = closure_18(drawerWidth, youBarHorizontalMargin, announcement(onDismiss[25]).useYouBarTotalHeight());
  const currentNavigationRouteName = announcement(onDismiss[16]).useCurrentNavigationRouteName();
  const obj4 = announcement(onDismiss[16]);
  const isChannelFocused = announcement(onDismiss[17]).useIsChannelFocused();
  const obj5 = announcement(onDismiss[17]);
  const isMobileQuestDockRendered = announcement(onDismiss[19]).useIsMobileQuestDockRendered();
  const obj6 = announcement(onDismiss[19]);
  const tmp10 = require("useKeyboardIsOpen")({ includeCustomKeyboard: true });
  const connectionBannerHeight = announcement(onDismiss[21]).useConnectionBannerHeight();
  const obj7 = announcement(onDismiss[21]);
  const isModalOpen = announcement(onDismiss[16]).useIsModalOpen();
  const obj8 = announcement(onDismiss[16]);
  items = [ActionSheetStore, NativeMenuStore, AlertStore, RTCConnectionStore, AppStateStore];
  let tmp13 =
    announcement(onDismiss[22]).useStateFromStores(items, () => {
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
        tmp2 = state.getState() === constants.ACTIVE;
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
    tmp13 = null != tmp(onDismiss[16]).coerceGuildsRoute(obj10);
    const tmpResult = tmp(onDismiss[16]);
  }
  closure_3 = tmp13;
  noop.useRef(false);
  const tmp15 = require("useStableCallback")(announcement.onShow);
  noop = tmp15;
  const items1 = [tmp13, announcement, tmp15];
  const effect = noop.useEffect(() => {
    let tmp = closure_3;
    setSurveyInviteVisible(closure_3);
    if (closure_3) {
      tmp = !ref.current;
    }
    if (tmp) {
      ref.current = true;
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(announcement, "polite");
      closure_5();
    }
  }, items1);
  const effect1 = noop.useEffect(() => () => closure_1_14(false), []);
  let tmp18 = null;
  if (tmp13) {
    const obj11 = { style: tmp5.invite, children: null };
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
    const obj13 = { IconComponent: tmp(onDismiss[29]).ClipboardCheckIcon };
    obj12.icon = jsx(tmp(onDismiss[28]).TableRow.Icon, { IconComponent: tmp(onDismiss[29]).ClipboardCheckIcon });
    const intl = tmp(onDismiss[30]).intl;
    obj12.label = intl.string(require("../SentimentSurveyCard.messages.js")["8I9sPr"]);
    const intl2 = tmp(onDismiss[30]).intl;
    obj12.subLabel = intl2.string(require("../SentimentSurveyCard.messages.js").MDdo61);
    const obj14 = {
      icon: jsx(tmp(onDismiss[33]).XSmallIcon, {}),
      variant: "tertiary",
      size: "sm",
      accessibilityLabel: null,
      onPress: null,
    };
    const intl3 = tmp(onDismiss[30]).intl;
    obj14.accessibilityLabel = intl3.string(tmp(onDismiss[30]).t.cpT0Cq);
    obj14.onPress = onDismiss;
    obj12.trailing = jsx(tmp(onDismiss[32]).IconButton, {
      icon: jsx(tmp(onDismiss[33]).XSmallIcon, {}),
      variant: "tertiary",
      size: "sm",
      accessibilityLabel: null,
      onPress: null,
    });
    obj12.onPress = function onPress() {
      if (!obj.isModalOpen()) {
        importDefault();
      }
      obj = NavigationRouteUtils;
    };
    const obj15 = { name: "dismiss", label: null };
    const intl4 = tmp(onDismiss[30]).intl;
    obj15.label = intl4.string(tmp(onDismiss[30]).t.cpT0Cq);
    const items2 = [obj15];
    obj12.accessibilityActions = items2;
    obj12.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
      if ("dismiss" === nativeEvent.nativeEvent.actionName) {
        onDismiss();
      }
    };
    obj11.children = jsx(tmp(onDismiss[28]).TableRow, {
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
let closure_20 = async function _markSeen(arg0) {
  closure_2 = tmp3;
  await SurveyActionCreators.surveySeen(closure_0);
  if (1 === tmp7) {
    c4 = 0;
    closure_129_0 = closure_3;
    closure_130_1(closure_130_2[35]).captureException(closure_129_0);
    c6 = 3;
    closure_130_1(closure_130_2[35]);
  } else if (arg0 === 1) {
    c6 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c4 = 0;
  }
  return value;
};
function NPSInvite(survey) {
  survey = survey.survey;
  importDefault = _slicedToArray(
    noop.useState(() => survey(dependencyMap[36]).v4()),
    1,
  )[0];
  let obj = { announcement: null, onShow: null, onDismiss: null, onOpen: null };
  const intl = survey(1114).intl;
  obj.announcement = intl.string(_modDef2200["8I9sPr"]);
  obj.onShow = function onShow() {
    AnalyticsUtilsDefault.track(constants.SENTIMENT_SURVEY_SHOWN, { survey_id: survey.id, response_id });
    (function markSeen() {
      const self = this;
      const apply = closure_1_20.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(survey.key);
  };
  obj.onDismiss = function onDismiss() {
    AnalyticsUtilsDefault.track(constants.SENTIMENT_SURVEY_ACTIONED, {
      survey_id: survey.id,
      response_id,
      action_type: "dismissed",
      has_text: false,
    });
    const obj2 = { survey_id: survey.id, response_id, action_type: "dismissed", has_text: false };
    SurveyActionCreators.surveyHide(survey.key, true);
  };
  obj.onOpen = function onOpen() {
    const obj = ModalActionCreatorsDefault;
    const obj2 = { surveyId: survey.id, surveyKey: survey.key, responseId };
    const tmp = asyncRequireImpl(18891, dependencyMap.paths);
    return obj.pushLazy(tmp, obj2, responseId, { trigger: Types.ModalOpenTrigger.USER_INTERACTION });
  };
  return <Invite announcement={null} onShow={null} onDismiss={null} onOpen={null} />;
}
function CUJInvite(survey) {
  survey = survey.survey;
  const cUJSurveyCardDelivery = survey(18894).useCUJSurveyCardDelivery(survey);
  const template = cUJSurveyCardDelivery.template;
  ({ markSeen, close } = cUJSurveyCardDelivery);
  dependencyMap = _slicedToArray(
    noop.useState(() => survey(modalKey[36]).v4()),
    1,
  )[0];
  let tmp4 = null;
  if (null != template) {
    let obj2 = { announcement: null, onShow: null, onDismiss: null, onOpen: null };
    const intl = survey(1114).intl;
    obj2.announcement = intl.string(template(2364).GidZkq);
    obj2.onShow = markSeen;
    obj2.onDismiss = close;
    obj2.onOpen = function onOpen() {
      const obj = ModalActionCreatorsDefault;
      const obj2 = { surveyId: survey.id, surveyKey: survey.key, template, modalKey };
      const tmp = asyncRequireImpl(18896, dependencyMap.paths);
      return obj.pushLazy(tmp, obj2, modalKey, { trigger: Types.ModalOpenTrigger.USER_INTERACTION });
    };
    tmp4 = <Invite announcement={null} onShow={null} onDismiss={null} onOpen={null} />;
  }
  return tmp4;
}
function EmbeddedSurveyInvite(survey) {
  let tmp = null;
  if (obj.useConfig({ location: "cuj_survey_presentation" }, { autoTrackExposure: false }).enabled) {
    const obj2 = { survey: survey.survey };
    tmp = <CUJInvite survey={survey.survey} />;
  }
  return tmp;
}
const View = fn(17).View;
const setSurveyInviteVisible = fn(18847).setSurveyInviteVisible;
const Constants = fn(1071);
({ AnalyticEvents: closure_15, AppStates: closure_16 } = Constants);
const jsx = fn(21).jsx;
const createStyles = fn(5310);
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
const result = size.fileFinishedImporting("modules/qualtrics/native/SurveyInvite.tsx");

export default function SurveyInvite() {
  items = [SurveyStore, AuthenticationStore];
  const stateFromStoresObject = initialize.useStateFromStoresObject(items, () => ({
    survey: currentSurvey.getCurrentSurvey(),
    userId: id.getId(),
  }));
  ({ survey, userId } = stateFromStoresObject);
  if (null != survey) {
    if (null != userId) {
      const _HermesInternal = HermesInternal;
      const combined = "" + userId + ":" + survey.key;
      if (true === survey.nps) {
        const obj2 = { survey };
        let tmp4 = <NPSInvite key={combined} survey={survey} />;
      } else {
        tmp4 = null;
        if (true === survey.embedded) {
          const obj3 = { survey };
          tmp4 = <EmbeddedSurveyInvite key={combined} survey={survey} />;
        }
      }
      return tmp4;
    }
  }
  return null;
}
