// discord_app/modules/conjure/preview/native/ConjureNativePreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4246 from "../../intl/ConjureUntranslated.messages.js";
import useThemeDefault from "../../../../hooks/useTheme.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import UserProfileApplicationWidgetTypes from "../../../user_profile/UserProfileApplicationWidgetTypes.tsx";
import ReadStateActionCreators from "../../../../actions/ReadStateActionCreators.tsx";
import conjurePreviewSurface from "../conjurePreviewSurface.tsx";
import leaveFrame from "../../../frames/leaveFrame.tsx";
import ConjurePlatformUtils from "../../shared/ConjurePlatformUtils.native.tsx";
import ChannelActionCreatorsDefault from "../../../../actions/ChannelActionCreators.tsx";
import UserProfileSharedStylesDefault from "../../../user_profile/native/UserProfileSharedStyles.tsx";
import FramesActionCreatorsDefault from "../../../frames/FramesActionCreators.native.tsx";
import UserProfileApplicationWidgetCardDefault from "../../../user_profile/native/UserProfileApplicationWidgetCard.tsx";
import useEdgeOnlySwipeExitDefault from "../../../main_tabs_v2/native/panels/useEdgeOnlySwipeExit.tsx";
import getInlineFramePresentationDefault from "../../../frames/native/getInlineFramePresentation.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import FramesStore from "../../../frames/FramesStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import ReadStateStore from "../../../../stores/ReadStateStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
function StatusCard(body) {
  body = body.body;
  ({ title, children } = body);
  const tmp = closure_25();
  const obj = { style: tmp.centered, children: null };
  const obj2 = { variant: "primary", style: tmp.card, children: null };
  const obj3 = { style: tmp.cardBody, children: null };
  const obj4 = { style: tmp.cardCopy, children: null };
  items = [
    closure_1_23(Text_Text.Text, {
      variant: "heading-sm/semibold",
      color: "text-default",
      style: tmp.cardText,
      children: title,
    }),
  ];
  let tmp2Result = null;
  if (null != body) {
    const obj6 = { variant: "body-sm/normal", color: "text-muted", style: tmp.cardText, children: body };
    tmp2Result = closure_1_23(Text_Text.Text, obj6);
  }
  items[1] = tmp2Result;
  obj4.children = items;
  const items1 = [dependencyMap(React5, obj4), children];
  obj3.children = items1;
  obj2.children = dependencyMap(React5, obj3);
  obj.children = closure_1_23(Card.Card, obj2);
  return closure_1_23(React5, obj);
}
function HoldSwipeExit() {
  useEdgeOnlySwipeExitDefault(true);
  return null;
}
class PreviewFrame {
  constructor(arg0) {
    applicationId = global.applicationId;
    projectId = global.projectId;
    frameSurface = global.frameSurface;
    launch = global.launch;
    visible = global.visible;
    flag = global.headerVisible;
    if (flag === undefined) {
      flag = true;
    }
    c5 = flag;
    flag2 = global.moved;
    if (flag2 === undefined) {
      flag2 = false;
    }
    c6 = flag2;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    c10 = undefined;
    closure_11 = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    isLoading = undefined;
    closure_15 = undefined;
    top = undefined;
    bottom = undefined;
    left = undefined;
    right = undefined;
    tmp = applicationId;
    tmp2 = frameSurface;
    obj = applicationId(frameSurface[19]);
    conjureControlActive = obj.useConjureControlActive(projectId);
    obj2 = c5;
    items = [,];
    items[0] = projectId;
    items[1] = visible;
    effect = c5.useEffect(() => () => isLoading(projectId), items);
    tmp5 = closure_25();
    obj3 = applicationId(frameSurface[20]);
    items1 = [];
    items1[0] = top;
    stateFromStores = obj3.useStateFromStores(items1, () =>
      conjurePreviewSurface.getConjurePreviewGuildId(ConjureProjectStore.getProject(projectId)),
    );
    closure_7 = stateFromStores;
    items2 = [,];
    items2[0] = stateFromStores;
    items2[1] = frameSurface;
    memo = c5.useMemo(() => conjurePreviewSurface.getConjurePreviewSurface(stateFromStores, frameSurface), items2);
    closure_8 = memo;
    tmp8 = projectId;
    tmp9 = projectId(frameSurface[22])(applicationId, memo);
    closure_9 = tmp9;
    tmp10 = null;
    if (null != tmp9) {
      tmp11 = isLaunched;
      tmp10 = null;
      if (isLaunched(tmp9)) {
        tmp10 = tmp9;
      }
    }
    iframeId = undefined;
    if (tmp10 != null) {
      iframeId = tmp10.data.iframeId;
    }
    if (iframeId == null) {
      iframeId = null;
    }
    c10 = iframeId;
    items3 = [,];
    items3[0] = iframeId;
    items3[1] = visible;
    effect1 = obj2.useEffect(() => {
      if (null != iframeId) {
        const result = ConjurePlatformUtils.setConjurePreviewFrameVisibility(tmp, visible);
      }
    }, items3);
    str = undefined;
    if (launch != null) {
      str = launch.customId;
    }
    if (str == null) {
      str = "";
    }
    combined = "" + frameSurface + ":" + str;
    closure_11 = combined;
    tmp15 = visible;
    tmp16 = visible(obj2.useState(null), 2);
    tmp17 = tmp16[1];
    closure_12 = tmp17;
    tmp18 = visible(obj2.useState(combined), 2);
    if (tmp18[0] !== combined) {
      tmp19 = tmp18[1](combined);
      tmp17Result = tmp17(null);
    }
    tmp21 = tmp16[0] === combined;
    closure_13 = tmp21;
    tmpResult = tmp(tmp2[24]);
    application = tmpResult.useApplication(applicationId);
    data = application.data;
    tmp23 = flag2;
    if (flag2) {
      tmp23 = null != data;
    }
    if (tmp23) {
      tmpResult1 = tmp(tmp2[25]);
      tmp23 = !tmpResult1.isEmbeddedApplication(data);
    }
    tmp24 = tmp23;
    if (!tmp23) {
      isLoading = flag2;
      if (flag2) {
        isLoading = null == data;
      }
      if (isLoading) {
        isLoading = application.isLoading;
      }
      tmp24 = isLoading;
    }
    isLoading = tmp24;
    tmp15Result = tmp15(obj2.useState(false), 2);
    closure_15 = tmp15Result[1];
    items4 = [];
    items4[0] = applicationId;
    fn = obj2.useCallback(
      launch(function* () {
        closure_15(true);
        c2 = 1;
        yield tmp3(c2[26]).fetchConjureApplication(applicationId);
        if (1 === tmp7) {
          c2 = 0;
          closure_128_15(false);
          c3 = 3;
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c2 = 0;
        }
        c2 = 0;
        return value;
      }),
      items4,
    );
    items5 = [, , , , , , ,];
    items5[0] = applicationId;
    items5[1] = tmp21;
    items5[2] = tmp9;
    items5[3] = tmp24;
    items5[4] = launch;
    items5[5] = combined;
    items5[6] = flag2;
    items5[7] = memo;
    effect2 = obj2.useEffect(() => {
      if (!isLoading) {
        if (!closure_13) {
          if (null == closure_9) {
            const mainFrame = FramesStore.getMainFrame();
            if (null != mainFrame) {
              leaveFrame.leaveFrame(mainFrame.id);
            }
            const obj3 = { applicationId, surface: memo, launch, showErrorModal: !flag2 };
            FramesActionCreatorsDefault.launchFrame(obj3).catch(() => closure_1_12(combined));
            const launchFrameResult = FramesActionCreatorsDefault.launchFrame(obj3);
          }
        }
      }
    }, items5);
    insets = tmp8(tmp2[29])().insets;
    top = insets.top;
    bottom = insets.bottom;
    left = insets.left;
    right = insets.right;
    items6 = [, , , ,];
    items6[0] = top;
    items6[1] = bottom;
    items6[2] = left;
    items6[3] = right;
    items6[4] = flag;
    memo1 = obj2.useMemo(() => {
      const rect = { top, bottom, left, right };
      return getInlineFramePresentationDefault(rect, flag);
    }, items6);
    context = obj2.useContext(closure_27);
    applicationId1 = undefined;
    tmp8Result = tmp8(tmp2[31]);
    if (tmp10 != null) {
      applicationId1 = tmp10.applicationId;
    }
    if (applicationId1 == null) {
      applicationId1 = null;
    }
    tmp29Result = tmp8Result(applicationId1);
    if (null != tmp10) {
      tmp38 = jsxs;
      obj1 = { style: null, children: null };
      obj1.style = tmp5.frame;
      tmp39 = closure_8;
      obj14 = { projectId: null, active: null, visible: null, children: null };
      obj14.projectId = projectId;
      obj14.active = conjureControlActive;
      obj14.visible = visible;
      tmp41 = jsx;
      tmp8Result1 = tmp8(tmp2[32]);
      obj15 = { frameId: null, level: null, presentation: null, spinnerWhileLoading: null };
      obj15.frameId = tmp10.id;
      tmp8Result2 = tmp8(tmp2[33]);
      obj15.level = tmp(tmp2[34]).FrameStackLevel.WithinAppContent;
      obj15.presentation = memo1;
      tmpResult2 = tmp(tmp2[21]);
      obj15.spinnerWhileLoading = tmpResult2.isConjurePreviewSurface(tmp10.surface);
      items7 = [,];
      items7[0] = jsx(tmp8Result2, obj15);
      tmp41Result = null;
      if (visible) {
        tmp41Result = null;
        if (closure_15(projectId).active) {
          tmp41Result = null;
          if (!conjureControlActive) {
            obj16 = { projectId: null };
            obj16.projectId = projectId;
            tmp41Result = tmp41(tmp8(tmp2[35]), obj16);
          }
        }
      }
      items7[1] = tmp41Result;
      obj14.children = items7;
      items8 = [,];
      items8[0] = tmp38(tmp8Result1, obj14);
      tmp41Result1 = null;
      if (visible) {
        tmp41Result1 = null;
        if (context) {
          tmp45 = HoldSwipeExit;
          tmp41Result1 = tmp41(HoldSwipeExit, {});
        }
      }
      items8[1] = tmp41Result1;
      obj1.children = items8;
      tmp38Result = tmp38(tmp39, obj1);
    } else {
      if (!tmp21) {
        if (!tmp23) {
          tmp32 = jsx;
          tmp33 = closure_8;
          obj17 = { style: null, children: null };
          obj17.style = tmp5.centered;
          tmp34 = c6;
          obj17.children = jsx(c6, {});
          tmp38Result = jsx(closure_8, obj17);
        }
      }
      tmp36 = jsx;
      obj18 = { title: null, body: null, children: null };
      tmp37 = StatusCard;
      intl = tmp(tmp2[36]).intl;
      obj18.title = intl.string(tmp8(tmp2[37]).lTPbnG);
      intl2 = tmp(tmp2[36]).intl;
      obj18.body = intl2.string(tmp8(tmp2[37]).e6GiAZ);
      obj19 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
      intl3 = tmp(tmp2[36]).intl;
      obj19.text = intl3.string(tmp8(tmp2[37])["WFJ/vb"]);
      if (!tmp23) {
        fn = () => closure_12(null);
      }
      obj19.onPress = fn;
      obj19.loading = tmp15Result[0];
      obj18.children = tmp36(tmp(tmp2[38]).Button, obj19);
      tmp38Result = tmp36(tmp37, obj18);
    }
    return tmp38Result;
  }
}
function PreviewWidget(applicationId) {
  applicationId = applicationId.applicationId;
  const tmp = closure_25();
  const tmp4 = UserProfileSharedStylesDefault();
  const tmp5 = useThemeDefault();
  const obj = applicationId(9490);
  items = [AuthenticationStore];
  const stateFromStores = applicationId(504).useStateFromStores(items, () => id.getId());
  const items1 = [applicationId];
  const memo = noop.useMemo(() => {
    const applicationWidget = new UserProfileApplicationWidgetTypes.ApplicationWidget({ applicationId });
    return applicationWidget;
  }, items1);
  if (applicationId.revoked) {
    const obj3 = { title: null, body: null };
    const intl = tmp6(1112).intl;
    obj3.title = intl.string(_modDef4246["08U+YO"]);
    const intl2 = tmp6(1112).intl;
    obj3.body = intl2.string(_modDef4246.pKBfrc);
    let tmp10Result = closure_23(StatusCard, obj3);
  } else {
    const obj4 = { contentContainerStyle: tmp.widget, children: null };
    const obj5 = { userId: stateFromStores, widget: memo, rendererProps: tmp9, cardStyle: null };
    const items2 = [tmp4.card];
    const obj6 = {
      backgroundColor: obj.useUserProfileColors({ theme: tmp5, primaryColor: null, secondaryColor: null })
        .containerBackground,
    };
    items2[1] = obj6;
    obj5.cardStyle = items2;
    obj4.children = closure_23(UserProfileApplicationWidgetCardDefault, obj5);
    tmp10Result = closure_23(closure_7, obj4);
  }
  return tmp10Result;
}
function PreviewBot(projectId) {
  projectId = projectId.projectId;
  const previewApplicationId = projectId.previewApplicationId;
  dependencyMap = undefined;
  let channelId;
  let stateFromStores;
  noop = undefined;
  closure_6 = undefined;
  let id;
  let stateFromStores1;
  let stateFromStores2;
  const tmp = closure_25();
  [tmp4, c2] = stateFromStores(noop.useState(null), 2);
  let previewApplicationId1;
  if (tmp4 != null) {
    previewApplicationId1 = tmp4.previewApplicationId;
  }
  channelId = null;
  if (previewApplicationId1 === previewApplicationId) {
    channelId = tmp4.channelId;
  }
  let tmp2 = stateFromStores;
  const tmp3 = stateFromStores(noop.useState(null), 2);
  items = [ChannelStore];
  const items1 = [channelId];
  stateFromStores = projectId(504).useStateFromStores(
    items,
    () => {
      let channel = null;
      if (null != channelId) {
        channel = ChannelStore.getChannel(tmp);
      }
      return channel;
    },
    items1,
  );
  const tmp2Result = tmp2(noop.useState(null), 2);
  noop = tmp2Result[1];
  closure_6 = tmp11;
  const items2 = [projectId, previewApplicationId, stateFromStores, tmp2Result[0] === previewApplicationId];
  const effect = obj.useEffect(() => {
    if (null == stateFromStores) {
      if (!closure_6) {
        c0 = false;
        const conjurePreviewDm = projectId(_undefined[45]).loadConjurePreviewDm(c0);
        conjurePreviewDm.then(
          (channelId) => {
            if (!c0) {
              const obj = { previewApplicationId, channelId };
              c2(obj);
            }
          },
          () => {
            if (!c0) {
              closure_5(previewApplicationId);
            }
          },
        );
        return () => {
          c0 = true;
        };
      }
    }
  }, items2);
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  if (id == null) {
    id = null;
  }
  const items3 = [id];
  const effect1 = obj.useEffect(() => {
    if (null != id) {
      ChannelActionCreatorsDefault.preload(guildId, tmp);
    }
  }, items3);
  let obj2 = projectId(504);
  const items4 = [ReadStateStore];
  const items5 = [id];
  stateFromStores1 = projectId(504).useStateFromStores(
    items4,
    () => {
      let hasUnreadResult = null != id;
      if (hasUnreadResult) {
        hasUnreadResult = ReadStateStore.hasUnread(tmp);
      }
      return hasUnreadResult;
    },
    items5,
  );
  const tmp7Result = projectId(504);
  const items6 = [AppStateStore];
  stateFromStores2 = projectId(504).useStateFromStores(items6, () => state.getState() === constants.ACTIVE);
  const items7 = [stateFromStores, stateFromStores1, stateFromStores2];
  const effect2 = obj.useEffect(() => {
    let tmp2 = null != stateFromStores;
    if (tmp2) {
      tmp2 = stateFromStores1;
    }
    if (tmp2) {
      tmp2 = stateFromStores2;
    }
    if (tmp2) {
      const obj2 = {
        section: constants3.CHANNEL,
        object: constants.ACK_INCOMING_MESSAGE,
        objectType: constants2.ACK_AUTOMATIC,
      };
      ReadStateActionCreators.ackChannel(stateFromStores, obj2);
    }
  }, items7);
  const callback = obj.useCallback(() => closure_5(null), []);
  if (tmp2Result[0] === previewApplicationId) {
    const obj3 = { title: null, body: null, children: null };
    const intl = tmp7(1112).intl;
    obj3.title = intl.string(previewApplicationId(4246)["VP/O8s"]);
    const intl2 = tmp7(1112).intl;
    obj3.body = intl2.string(previewApplicationId(4246).Sl9ITD);
    const obj4 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl3 = tmp7(1112).intl;
    obj4.text = intl3.string(tmp7(1112).t["5911Lb"]);
    obj4.onPress = callback;
    obj3.children = closure_23(tmp7(5642).Button, obj4);
    let tmp28Result = closure_23(StatusCard, obj3);
  } else if (null == stateFromStores) {
    const obj5 = { style: tmp.centered, children: closure_23(closure_6, {}) };
    tmp28Result = closure_23(stateFromStores1, obj5);
  } else {
    const obj6 = { style: tmp.dm, children: null };
    const obj7 = {
      guildId,
      channelId: stateFromStores.id,
      chatInputRef: tmp19,
      screenIndex: "conjure-preview",
      alwaysRespectKeyboard: true,
      disableGradient: true,
    };
    const items8 = [closure_23(previewApplicationId(11783), obj7, stateFromStores.id)];
    let tmp30Result = null;
    if (tmp7Result4.isAndroid()) {
      tmp30Result = closure_23(tmp7(18642).PortalKeyboardRenderer, { portal: true });
    }
    items8[1] = tmp30Result;
    obj6.children = items8;
    tmp28Result = closure_24(stateFromStores1, obj6);
    tmp7Result4 = tmp7(1380);
  }
  return tmp28Result;
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, ScrollView: metroImportDefault, View: closure_8 } = get_ActivityIndicator);
const conjureDesignFeedbackStore = fn(18619);
({ exitConjureDesignFeedback: closure_14, useConjureDesignFeedback: closure_15 } = conjureDesignFeedbackStore);
const Constants = fn(1071);
({
  AnalyticsObjects: closure_17,
  AnalyticsObjectTypes: closure_18,
  AnalyticsSections: closure_19,
  AppStates: closure_20,
  ME: closure_21,
} = Constants);
const isLaunched = fn(6938).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_23, jsxs: closure_24 } = jsxProd);
const createStyles = fn(5044);
let obj = {
  frame: { flex: 1 },
  centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 },
  settling: null,
  card: null,
  cardBody: null,
  cardCopy: null,
  cardText: null,
  widget: null,
  dm: null,
};
let obj3 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
obj.settling = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  padding: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_16,
};
obj.card = { alignSelf: "stretch" };
let obj4 = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  padding: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_16,
};
obj.cardBody = { padding: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj5 = { padding: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_12 };
obj.cardCopy = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj.cardText = { textAlign: "center" };
let obj6 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj.widget = { padding: nativeDefault.space.PX_16 };
obj.dm = { flex: 1 };
let closure_25 = createStyles.createStyles(obj);
let context = noop.createContext(false);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativePreview.tsx");

export default function ConjureNativePreview(arg0) {
  ({ projectId, previewApplicationId, mode, widgetApplicationId, botInstall, moveSettling } = arg0);
  ({ availability, frameSurface, frameLaunchParams, frameHostAvailable } = arg0);
  const tmp = closure_25();
  if (null != botInstall) {
    const obj2 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
    const intl6 = util.intl;
    obj2.text = intl6.string(_modDef4246.RGeB11);
    ({ onAddBot: obj8.onPress, loading: obj8.loading } = botInstall);
    const tmp31 = closure_1_23(components_Button_Button.Button, obj2);
    const agentPrompt = botInstall.agentPrompt;
    if (null == agentPrompt) {
      const obj3 = { title: null, body: null, children: null };
      const intl7 = util.intl;
      obj3.title = intl7.string(_modDef4246.xlEjZ8);
      const intl8 = util.intl;
      obj3.body = intl8.string(_modDef4246["4ByPbd"]);
      obj3.children = tmp31;
      let obj4 = obj3;
    } else {
      obj4 = { title: null, body: null, children: null };
      const intl9 = util.intl;
      obj4.title = intl9.string(_modDef4246.sRzJdk);
      const intl10 = util.intl;
      const obj5 = { reason: agentPrompt.reason };
      obj4.body = intl10.formatToPlainString(_modDef4246.cbU1iq, obj5);
      const obj6 = { direction: "horizontal", spacing: nativeDefault.space.PX_8, children: null };
      items = [tmp31];
      const obj7 = { variant: "secondary", size: "sm", text: null, onPress: null, disabled: null };
      const intl11 = util.intl;
      obj7.text = intl11.string(_modDef4246.Vmb0K4);
      obj7.onPress = agentPrompt.onSkip;
      obj7.disabled = botInstall.loading;
      items[1] = closure_1_23(components_Button_Button.Button, obj7);
      obj6.children = items;
      obj4.children = dependencyMap(Stack_Stack.Stack, obj6);
    }
    return closure_1_23(StatusCard, obj4);
  }
  if (tmp2) {
    const obj9 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: null };
    const items1 = [closure_1_23(timestampProducer, {})];
    const obj10 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: null };
    const intl5 = util.intl;
    obj10.children = intl5.string(_modDef4246["+1Em5x"]);
    items1[1] = closure_1_23(Text_Text.Text, obj10);
    obj9.children = items1;
    return dependencyMap(React5, obj9);
  } else if ("frame" === mode) {
    if (frameHostAvailable) {
      const obj11 = {
        applicationId: previewApplicationId,
        projectId,
        frameSurface,
        launch: frameLaunchParams,
        visible: true,
        moved: "settled" === moveSettling,
      };
      let tmp13Result = closure_1_23(PreviewFrame, obj11);
    } else {
      const obj12 = { title: null, body: null };
      const intl3 = util.intl;
      obj12.title = intl3.string(_modDef4246["7k4GyN"]);
      const intl4 = util.intl;
      obj12.body = intl4.string(_modDef4246.zdIy3R);
      tmp13Result = closure_1_23(StatusCard, obj12);
    }
    return tmp13Result;
  } else if ("widget" === mode) {
    let tmp10 = null;
    if (null != widgetApplicationId) {
      const obj13 = {
        applicationId: widgetApplicationId,
        revoked: "unavailable-authorization-revoked" === availability.profileState,
      };
      tmp10 = closure_1_23(PreviewWidget, obj13);
    }
    return tmp10;
  } else if ("bot" === mode) {
    const obj25 = { projectId, previewApplicationId };
    return closure_1_23(PreviewBot, obj25);
  } else if ("overlay" === mode) {
    return null;
  } else if (null === mode) {
    const obj = { title: null, body: null };
    const intl = util.intl;
    obj.title = intl.string(_modDef4246["7k4GyN"]);
    const intl2 = util.intl;
    obj.body = intl2.string(_modDef4246.zdIy3R);
    return closure_1_23(StatusCard, obj);
  }
  tmp2 = "settling" === moveSettling;
}
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
