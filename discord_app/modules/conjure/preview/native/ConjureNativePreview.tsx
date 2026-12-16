// discord_app/modules/conjure/preview/native/ConjureNativePreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../../projects/ConjureProjectTypes.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import useThemeDefault from "../../../../hooks/useTheme.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import ReadStateActionCreators from "../../../../actions/ReadStateActionCreators.tsx";
import conjurePreviewSurface from "../conjurePreviewSurface.tsx";
import leaveFrame from "../../../frames/leaveFrame.tsx";
import UserProfileApplicationWidgetTypes from "../../../user_profile/UserProfileApplicationWidgetTypes.tsx";
import ConjurePlatformUtils from "../../shared/ConjurePlatformUtils.native.tsx";
import ChannelActionCreatorsDefault from "../../../../actions/ChannelActionCreators.tsx";
import UserProfileSharedStylesDefault from "../../../user_profile/native/UserProfileSharedStyles.tsx";
import FramesActionCreatorsDefault from "../../../frames/FramesActionCreators.native.tsx";
import UserProfileApplicationWidgetCardDefault from "../../../user_profile/native/UserProfileApplicationWidgetCard.tsx";
import useEdgeOnlySwipeExitDefault from "../../../main_tabs_v2/native/panels/useEdgeOnlySwipeExit.tsx";
import getInlineFramePresentationDefault from "../../../frames/native/getInlineFramePresentation.tsx";
import useConjureAuthorizePreviewWidgetDefault from "../useConjureAuthorizePreviewWidget.tsx";
import ConjureProfileWidgetActionButtonDefault from "ConjureProfileWidgetActionButton.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import FramesStore from "../../../frames/FramesStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import ReadStateStore from "../../../../stores/ReadStateStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

require = fn;
function StatusCard(body) {
  body = body.body;
  ({ title, children } = body);
  const tmp = closure_26();
  const obj = { style: tmp.centered, children: null };
  const obj2 = { variant: "primary", style: tmp.card, children: null };
  const obj3 = { style: tmp.cardBody, children: null };
  const obj4 = { style: tmp.cardCopy, children: null };
  items = [
    set(Text_Text.Text, {
      variant: "heading-sm/semibold",
      color: "text-default",
      style: tmp.cardText,
      children: title,
    }),
  ];
  let tmp2Result = null;
  if (null != body) {
    const obj6 = { variant: "body-sm/normal", color: "text-muted", style: tmp.cardText, children: body };
    tmp2Result = set(Text_Text.Text, obj6);
  }
  items[1] = tmp2Result;
  obj4.children = items;
  const items1 = [closure_1_25(React5, obj4), children];
  obj3.children = items1;
  obj2.children = closure_1_25(React5, obj3);
  obj.children = set(Card.Card, obj2);
  return set(React5, obj);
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
    customId = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    c11 = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    closure_14 = undefined;
    isLoading = undefined;
    closure_16 = undefined;
    top = undefined;
    left = undefined;
    right = undefined;
    tmp = applicationId;
    tmp2 = frameSurface;
    obj = applicationId(frameSurface[23]);
    conjureControlActive = obj.useConjureControlActive(projectId);
    obj2 = c5;
    items = [,];
    items[0] = projectId;
    items[1] = visible;
    effect = c5.useEffect(() => () => closure_14(projectId), items);
    tmp5 = closure_26();
    obj3 = applicationId(frameSurface[24]);
    items1 = [];
    items1[0] = closure_16;
    stateFromStores = obj3.useStateFromStores(items1, () =>
      conjurePreviewSurface.getConjurePreviewGuildId(ConjureProjectStore.getProject(projectId)),
    );
    closure_7 = stateFromStores;
    customId = undefined;
    if (launch != null) {
      customId = launch.customId;
    }
    items2 = [, ,];
    items2[0] = stateFromStores;
    items2[1] = frameSurface;
    items2[2] = customId;
    memo = obj2.useMemo(
      () => conjurePreviewSurface.getConjurePreviewSurface(stateFromStores, frameSurface, customId),
      items2,
    );
    closure_9 = memo;
    tmp9 = projectId;
    tmp10 = projectId(tmp2[26])(applicationId, memo);
    closure_10 = tmp10;
    tmp11 = null;
    if (null != tmp10) {
      tmp12 = isLaunched;
      tmp11 = null;
      if (isLaunched(tmp10)) {
        tmp11 = tmp10;
      }
    }
    iframeId = undefined;
    if (tmp11 != null) {
      iframeId = tmp11.data.iframeId;
    }
    if (iframeId == null) {
      iframeId = null;
    }
    c11 = iframeId;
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
    closure_12 = combined;
    tmp16 = visible;
    tmp17 = visible(obj2.useState(null), 2);
    tmp18 = tmp17[1];
    closure_13 = tmp18;
    tmp19 = visible(obj2.useState(combined), 2);
    if (tmp19[0] !== combined) {
      tmp20 = tmp19[1](combined);
      tmp18Result = tmp18(null);
    }
    tmp22 = tmp17[0] === combined;
    closure_14 = tmp22;
    tmpResult = tmp(tmp2[28]);
    application = tmpResult.useApplication(applicationId);
    data = application.data;
    tmp24 = flag2;
    if (flag2) {
      tmp24 = null != data;
    }
    if (tmp24) {
      tmpResult1 = tmp(tmp2[29]);
      tmp24 = !tmpResult1.isEmbeddedApplication(data);
    }
    tmp25 = tmp24;
    if (!tmp24) {
      isLoading = flag2;
      if (flag2) {
        isLoading = null == data;
      }
      if (isLoading) {
        isLoading = application.isLoading;
      }
      tmp25 = isLoading;
    }
    isLoading = tmp25;
    tmp16Result = tmp16(obj2.useState(false), 2);
    closure_16 = tmp16Result[1];
    items4 = [];
    items4[0] = applicationId;
    fn = obj2.useCallback(
      launch(function* () {
        closure_16(true);
        c2 = 1;
        yield tmp3(c2[30]).fetchConjureApplication(applicationId);
        if (1 === tmp7) {
          c2 = 0;
          closure_128_16(false);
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
    items5[1] = tmp22;
    items5[2] = tmp10;
    items5[3] = tmp25;
    items5[4] = launch;
    items5[5] = combined;
    items5[6] = flag2;
    items5[7] = memo;
    effect2 = obj2.useEffect(() => {
      if (!isLoading) {
        if (!closure_14) {
          if (null == closure_10) {
            const mainFrame = FramesStore.getMainFrame();
            if (null != mainFrame) {
              leaveFrame.leaveFrame(mainFrame.id);
            }
            const obj3 = { applicationId, surface: memo, launch, showErrorModal: !flag2 };
            FramesActionCreatorsDefault.launchFrame(obj3).catch(() => closure_1_13(combined));
            const launchFrameResult = FramesActionCreatorsDefault.launchFrame(obj3);
          }
        }
      }
    }, items5);
    insets = tmp9(tmp2[33])().insets;
    top = insets.top;
    left = insets.left;
    right = insets.right;
    items6 = [, , ,];
    items6[0] = top;
    items6[1] = left;
    items6[2] = right;
    items6[3] = flag;
    memo1 = obj2.useMemo(() => {
      const rect = { top, bottom: 0, left, right };
      return getInlineFramePresentationDefault(rect, flag);
    }, items6);
    context = obj2.useContext(closure_28);
    applicationId1 = undefined;
    tmp9Result = tmp9(tmp2[35]);
    if (tmp11 != null) {
      applicationId1 = tmp11.applicationId;
    }
    if (applicationId1 == null) {
      applicationId1 = null;
    }
    tmp30Result = tmp9Result(applicationId1);
    if (null != tmp11) {
      tmp39 = jsxs;
      obj1 = { style: null, children: null };
      obj1.style = tmp5.frame;
      tmp40 = customId;
      obj14 = { projectId: null, active: null, visible: null, children: null };
      obj14.projectId = projectId;
      obj14.active = conjureControlActive;
      obj14.visible = visible;
      tmp42 = jsx;
      tmp9Result1 = tmp9(tmp2[36]);
      obj15 = { frameId: null, level: null, presentation: null, spinnerWhileLoading: null };
      obj15.frameId = tmp11.id;
      tmp9Result2 = tmp9(tmp2[37]);
      obj15.level = tmp(tmp2[38]).FrameStackLevel.WithinAppContent;
      obj15.presentation = memo1;
      tmpResult2 = tmp(tmp2[25]);
      obj15.spinnerWhileLoading = tmpResult2.isConjurePreviewSurface(tmp11.surface);
      items7 = [,];
      items7[0] = jsx(tmp9Result2, obj15);
      tmp42Result = null;
      if (visible) {
        tmp42Result = null;
        if (isLoading(projectId).active) {
          tmp42Result = null;
          if (!conjureControlActive) {
            obj16 = { projectId: null };
            obj16.projectId = projectId;
            tmp42Result = tmp42(tmp9(tmp2[39]), obj16);
          }
        }
      }
      items7[1] = tmp42Result;
      obj14.children = items7;
      items8 = [,];
      items8[0] = tmp39(tmp9Result1, obj14);
      tmp42Result1 = null;
      if (visible) {
        tmp42Result1 = null;
        if (context) {
          tmp46 = HoldSwipeExit;
          tmp42Result1 = tmp42(HoldSwipeExit, {});
        }
      }
      items8[1] = tmp42Result1;
      obj1.children = items8;
      tmp39Result = tmp39(tmp40, obj1);
    } else {
      if (!tmp22) {
        if (!tmp24) {
          tmp33 = jsx;
          tmp34 = customId;
          obj17 = { style: null, children: null };
          obj17.style = tmp5.centered;
          tmp35 = c6;
          obj17.children = jsx(c6, {});
          tmp39Result = jsx(customId, obj17);
        }
      }
      tmp37 = jsx;
      obj18 = { title: null, body: null, children: null };
      tmp38 = StatusCard;
      intl = tmp(tmp2[40]).intl;
      obj18.title = intl.string(tmp9(tmp2[41]).lTPbnG);
      intl2 = tmp(tmp2[40]).intl;
      obj18.body = intl2.string(tmp9(tmp2[41]).e6GiAZ);
      obj19 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
      intl3 = tmp(tmp2[40]).intl;
      obj19.text = intl3.string(tmp9(tmp2[41])["WFJ/vb"]);
      if (!tmp24) {
        fn = () => closure_13(null);
      }
      obj19.onPress = fn;
      obj19.loading = tmp16Result[0];
      obj18.children = tmp37(tmp(tmp2[42]).Button, obj19);
      tmp39Result = tmp37(tmp38, obj18);
    }
    return tmp39Result;
  }
}
function PreviewWidgetAuthorize(arg0) {
  ({ projectId, applicationId } = arg0);
  const tmp = closure_26();
  const obj = { title: null, body: null, children: null };
  ({ pending, failed, authorize } = useConjureAuthorizePreviewWidgetDefault(projectId, applicationId));
  const intl = util.intl;
  obj.title = intl.string(_modDef4451.HSmn1d);
  const intl2 = util.intl;
  obj.body = intl2.string(_modDef4451["5ptUPz"]);
  const obj2 = { variant: "primary", size: "sm", text: null, loading: null, onPress: null };
  const intl3 = util.intl;
  obj2.text = intl3.string(_modDef4451.vYIlne);
  obj2.loading = pending;
  obj2.onPress = authorize;
  items = [set(components_Button_Button.Button, obj2)];
  let tmp8Result = null;
  if (failed) {
    const obj3 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      style: tmp.cardText,
      accessibilityRole: "alert",
      children: null,
    };
    const intl4 = util.intl;
    obj3.children = intl4.string(_modDef4451.UWeNpn);
    tmp8Result = set(Text_Text.Text, obj3);
  }
  items[1] = tmp8Result;
  obj.children = items;
  return closure_1_25(StatusCard, obj);
}
function PreviewWidget(applicationId) {
  applicationId = applicationId.applicationId;
  ({ projectId, revoked } = applicationId);
  const tmp = closure_26();
  const tmp4 = UserProfileSharedStylesDefault();
  const tmp5 = useThemeDefault();
  const obj = applicationId(8870);
  items = [AuthenticationStore];
  const stateFromStores = applicationId(504).useStateFromStores(items, () => id.getId());
  const items1 = [applicationId];
  const memo = noop.useMemo(() => {
    const applicationWidget = new UserProfileApplicationWidgetTypes.ApplicationWidget({ applicationId });
    return applicationWidget;
  }, items1);
  if (revoked) {
    const obj3 = { title: null, body: null };
    const intl = tmp6(1114).intl;
    obj3.title = intl.string(_modDef4451["08U+YO"]);
    const intl2 = tmp6(1114).intl;
    obj3.body = intl2.string(_modDef4451.pKBfrc);
    let tmp13 = closure_24(StatusCard, obj3);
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
    const items3 = [closure_24(UserProfileApplicationWidgetCardDefault, obj5)];
    const obj7 = { projectId };
    items3[1] = closure_24(ConjureProfileWidgetActionButtonDefault, obj7);
    obj4.children = items3;
    tmp13 = closure_25(closure_7, obj4);
  }
  return tmp13;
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
  const tmp = closure_26();
  const token = projectId(5822).useToken(previewApplicationId(575).modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  let obj = projectId(5822);
  let num = 0;
  if (obj2.isIOS()) {
    const _Math = Math;
    num = Math.max(0, previewApplicationId(1635)().bottom - token);
  }
  obj2 = projectId(1382);
  const tmp7 = stateFromStores;
  [tmp9, c2] = stateFromStores(noop.useState(null), 2);
  let previewApplicationId1;
  if (tmp9 != null) {
    previewApplicationId1 = tmp9.previewApplicationId;
  }
  channelId = null;
  if (previewApplicationId1 === previewApplicationId) {
    channelId = tmp9.channelId;
  }
  const tmp8 = stateFromStores(noop.useState(null), 2);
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
  const tmp7Result = tmp7(noop.useState(null), 2);
  noop = tmp7Result[1];
  closure_6 = tmp14;
  const items2 = [projectId, previewApplicationId, stateFromStores, tmp7Result[0] === previewApplicationId];
  const effect = obj3.useEffect(() => {
    if (null == stateFromStores) {
      if (!closure_6) {
        c0 = false;
        const conjurePreviewDm = projectId(_undefined[51]).loadConjurePreviewDm(c0);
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
  const effect1 = obj3.useEffect(() => {
    if (null != id) {
      ChannelActionCreatorsDefault.preload(guildId, tmp);
    }
  }, items3);
  const tmp4Result = projectId(504);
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
  const tmp4Result4 = projectId(504);
  const items6 = [AppStateStore];
  stateFromStores2 = projectId(504).useStateFromStores(items6, () => state.getState() === constants.ACTIVE);
  const items7 = [stateFromStores, stateFromStores1, stateFromStores2];
  const effect2 = obj3.useEffect(() => {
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
  const callback = obj3.useCallback(() => closure_5(null), []);
  if (tmp7Result[0] === previewApplicationId) {
    const obj4 = { title: null, body: null, children: null };
    const intl = tmp4(1114).intl;
    obj4.title = intl.string(tmp2(4451)["VP/O8s"]);
    const intl2 = tmp4(1114).intl;
    obj4.body = intl2.string(tmp2(4451).Sl9ITD);
    const obj5 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl3 = tmp4(1114).intl;
    obj5.text = intl3.string(tmp4(1114).t["5911Lb"]);
    obj5.onPress = callback;
    obj4.children = closure_24(tmp4(5845).Button, obj5);
    let tmp30Result = closure_24(StatusCard, obj4);
  } else if (null == stateFromStores) {
    const obj6 = { style: tmp.centered, children: closure_24(closure_6, {}) };
    tmp30Result = closure_24(stateFromStores1, obj6);
  } else {
    const obj7 = { style: null, children: null };
    const items8 = [tmp.dm];
    const obj8 = { marginBottom: -num };
    items8[1] = obj8;
    obj7.style = items8;
    const obj9 = {
      guildId,
      channelId: stateFromStores.id,
      chatInputRef: tmp22,
      screenIndex: "conjure-preview",
      alwaysRespectKeyboard: true,
      disableGradient: true,
    };
    const items9 = [closure_24(tmp2(11755), obj9, stateFromStores.id)];
    let tmp32Result = null;
    if (tmp4Result6.isAndroid()) {
      tmp32Result = closure_24(tmp4(19369).PortalKeyboardRenderer, { portal: true });
    }
    items9[1] = tmp32Result;
    obj7.children = items9;
    tmp30Result = closure_25(stateFromStores1, obj7);
    tmp4Result6 = tmp4(1382);
  }
  return tmp30Result;
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, ScrollView: metroImportDefault, View: closure_8 } = get_ActivityIndicator);
const conjureDesignFeedbackStore = fn(19315);
({ exitConjureDesignFeedback: closure_14, useConjureDesignFeedback: closure_15 } = conjureDesignFeedbackStore);
const Constants = fn(1071);
({
  AnalyticsObjects: closure_18,
  AnalyticsObjectTypes: closure_19,
  AnalyticsSections: closure_20,
  AppStates: closure_21,
  ME: closure_22,
} = Constants);
const isLaunched = fn(5501).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_24, jsxs: closure_25 } = jsxProd);
const createStyles = fn(5310);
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
let closure_26 = createStyles.createStyles(obj);
let context = noop.createContext(false);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativePreview.tsx");

export default function ConjureNativePreview(projectId) {
  projectId = projectId.projectId;
  ({ previewApplicationId, mode, availability, widgetApplicationId, botInstall, botLive } = projectId);
  ({ frameSurface, frameLaunchParams, frameHostAvailable } = projectId);
  if (botLive === undefined) {
    botLive = null;
  }
  const moveSettling = projectId.moveSettling;
  const tmp = closure_26();
  items = [ConjureProjectStore, ConjurePublishStatusStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
      let surface;
      if (publishStatus != null) {
        surface = publishStatus.surface;
      }
      if (null != surface) {
        let tmp9 = "automod" === surface;
      } else {
        const project = ConjureProjectStore.getProject(projectId);
        let hasItem;
        if (project != null) {
          const preview_supported_surfaces = project.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp9 = true === hasItem;
      }
      return tmp9;
    },
    items1,
  );
  if (projectId.waitingForPreviewBot) {
    const obj2 = {
      style: tmp.settling,
      accessibilityRole: "progressbar",
      accessible: true,
      children: closure_24(closure_6, {}),
    };
    return closure_24(closure_8, obj2);
  } else {
    if (null != botLive) {
      if (!tmp5) {
        const obj3 = { title: null, body: null, children: null };
        const intl = tmp2(1114).intl;
        obj3.title = intl.string(_modDef4451.d2sT9m);
        const intl2 = tmp2(1114).intl;
        obj3.body = intl2.string(_modDef4451.w80StK);
        const obj4 = { variant: "primary", size: "sm", text: null, onPress: null };
        const intl3 = tmp2(1114).intl;
        obj4.text = intl3.string(_modDef4451.EhlAIs);
        obj4.onPress = botLive.onOpenBotDm;
        obj3.children = closure_24(tmp2(5845).Button, obj4);
        return closure_24(StatusCard, obj3);
      }
    }
    if (null != botInstall) {
      if (!tmp5) {
        const obj6 = { title: null, body: null, children: null };
        const intl4 = tmp2(1114).intl;
        obj6.title = intl4.string(_modDef4451.xlEjZ8);
        const intl5 = tmp2(1114).intl;
        obj6.body = intl5.string(_modDef4451["4ByPbd"]);
        const obj7 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
        const intl6 = tmp2(1114).intl;
        obj7.text = intl6.string(_modDef4451.RGeB11);
        ({ onAddBot: obj5.onPress, loading: obj5.loading } = botInstall);
        obj6.children = closure_24(tmp2(5845).Button, obj7);
        return closure_24(StatusCard, obj6);
      }
    }
    if ("settling" === moveSettling) {
      const obj8 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: null };
      const items2 = [closure_24(closure_6, {})];
      const obj9 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: null };
      const intl11 = tmp2(1114).intl;
      obj9.children = intl11.string(_modDef4451["+1Em5x"]);
      items2[1] = closure_24(tmp2(5831).Text, obj9);
      obj8.children = items2;
      return closure_25(closure_8, obj8);
    } else if ("frame" === mode) {
      if (frameHostAvailable) {
        const obj10 = {
          applicationId: previewApplicationId,
          projectId,
          frameSurface,
          launch: frameLaunchParams,
          visible: true,
          moved: "settled" === moveSettling,
        };
        let tmp29Result = closure_24(PreviewFrame, obj10);
      } else {
        const obj11 = { title: null, body: null };
        const intl9 = tmp2(1114).intl;
        obj11.title = intl9.string(_modDef4451["7k4GyN"]);
        const intl10 = tmp2(1114).intl;
        obj11.body = intl10.string(_modDef4451.zdIy3R);
        tmp29Result = closure_24(StatusCard, obj11);
      }
      return tmp29Result;
    } else if ("widget" === mode) {
      if (null == widgetApplicationId) {
        return null;
      } else if ("unavailable-not-authorized" === availability.profileState) {
        const obj12 = { projectId, applicationId: widgetApplicationId };
        let tmp25 = closure_24(PreviewWidgetAuthorize, obj12);
      } else {
        const obj13 = {
          projectId,
          applicationId: widgetApplicationId,
          revoked: "unavailable-authorization-revoked" === availability.profileState,
        };
        tmp25 = closure_24(PreviewWidget, obj13);
      }
    } else if ("bot" === mode) {
      const obj14 = { projectId, previewApplicationId };
      return closure_24(PreviewBot, obj14);
    } else if ("overlay" === mode) {
      return null;
    } else if (null === mode) {
      const intl7 = tmp2(1114).intl;
      const tmp16 = _modDef4451;
      if (stateFromStores) {
        let JZvIcM = tmp16.JZvIcM;
        let tmp18 = importDefault;
      } else {
        JZvIcM = tmp16["7k4GyN"];
        tmp18 = importDefault;
      }
      const obj27 = { title: intl7.string(JZvIcM), body: null };
      const intl8 = tmp2(1114).intl;
      const tmp18Result = tmp18(4451);
      obj27.body = intl8.string(stateFromStores ? tmp18Result.VXcQmF : tmp18Result.zdIy3R);
      return closure_24(StatusCard, obj27);
    }
  }
  const obj = projectId(504);
}
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
