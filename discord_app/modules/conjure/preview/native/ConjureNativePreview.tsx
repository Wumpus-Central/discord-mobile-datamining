// discord_app/modules/conjure/preview/native/ConjureNativePreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4454 from "../../intl/ConjureUntranslated.messages.js";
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
import restartFrames from "../../../frames/native/restartFrames.tsx";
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
    onLoadEnd = global.onLoadEnd;
    flag = global.headerVisible;
    if (flag === undefined) {
      flag = true;
    }
    c6 = flag;
    flag2 = global.moved;
    if (flag2 === undefined) {
      flag2 = false;
    }
    c7 = flag2;
    closure_8 = undefined;
    closure_9 = undefined;
    customId = undefined;
    closure_11 = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    c14 = undefined;
    closure_15 = undefined;
    closure_16 = undefined;
    closure_17 = undefined;
    closure_18 = undefined;
    closure_19 = undefined;
    closure_20 = undefined;
    c21 = undefined;
    closure_22 = undefined;
    closure_23 = undefined;
    isLoading = undefined;
    closure_25 = undefined;
    closure_26 = undefined;
    top = undefined;
    left = undefined;
    right = undefined;
    tmp = applicationId;
    tmp2 = frameSurface;
    obj = applicationId(frameSurface[23]);
    conjureControlActive = obj.useConjureControlActive(projectId);
    closure_8 = conjureControlActive;
    obj2 = onLoadEnd;
    items = [,];
    items[0] = projectId;
    items[1] = visible;
    effect = onLoadEnd.useEffect(() => () => iframeId(projectId), items);
    tmp5 = closure_26();
    obj3 = applicationId(frameSurface[24]);
    items1 = [];
    items1[0] = closure_16;
    stateFromStores = obj3.useStateFromStores(items1, () =>
      conjurePreviewSurface.getConjurePreviewGuildId(ConjureProjectStore.getProject(projectId)),
    );
    closure_9 = stateFromStores;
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
    closure_11 = memo;
    tmp9 = projectId;
    tmp10 = projectId(tmp2[26])(applicationId, memo);
    closure_12 = tmp10;
    tmp11 = null;
    if (closure_23(tmp10)) {
      tmp11 = tmp10;
    }
    closure_13 = tmp11;
    iframeId = undefined;
    if (tmp11 != null) {
      iframeId = tmp11.data.iframeId;
    }
    if (iframeId == null) {
      iframeId = null;
    }
    c14 = iframeId;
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
    closure_15 = combined;
    tmp15 = visible;
    tmp16 = visible(obj2.useState(null), 2);
    tmp17 = tmp16[1];
    closure_16 = tmp17;
    tmp18 = visible(obj2.useState(combined), 2);
    if (tmp18[0] !== combined) {
      tmp19 = tmp18[1](combined);
      tmp17Result = tmp17(null);
    }
    tmp21 = tmp16[0] === combined;
    closure_17 = tmp21;
    tmpResult = tmp(tmp2[28]);
    application = tmpResult.useApplication(applicationId);
    data = application.data;
    tmp23 = flag2;
    if (flag2) {
      tmp23 = null != data;
    }
    if (tmp23) {
      tmpResult1 = tmp(tmp2[29]);
      tmp23 = !tmpResult1.isEmbeddedApplication(data);
    }
    closure_18 = tmp23;
    pageLoaded = undefined;
    if (tmp11 != null) {
      pageLoaded = tmp11.data.pageLoaded;
    }
    tmp25 = true === pageLoaded;
    closure_19 = tmp25;
    tmp26 = null != onLoadEnd;
    closure_20 = tmp26;
    prop = undefined;
    if (tmp11 != null) {
      prop = tmp11.data.launch.waitForPreviewContent;
    }
    tmp28 = null;
    if (prop) {
      tmp28 = iframeId;
    }
    c21 = tmp28;
    tmp15Result = tmp15(obj2.useState(null), 2);
    closure_22 = tmp15Result[1];
    tmp30 = tmp21;
    if (!tmp21) {
      tmp30 = tmp23;
    }
    if (!tmp30) {
      tmp31 = null != tmp28 && tmp15Result[0] === tmp28;
      tmp30 = tmp31;
    }
    closure_23 = tmp30;
    items4 = [,];
    items4[0] = conjureControlActive;
    items4[1] = tmp28;
    effect2 = obj2.useEffect(() => {
      if (null != iframeId) {
        if (!conjureControlActive) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => closure_1_22(iframeId), 30000);
          return () => clearTimeout(closure_0);
        }
      }
    }, items4);
    items5 = [, ,];
    items5[0] = onLoadEnd;
    items5[1] = tmp25;
    items5[2] = tmp30;
    effect3 = obj2.useEffect(() => {
      if (closure_19) {
        if (onLoadEnd != null) {
          tmp5("loaded");
        }
      } else if (closure_23) {
        if (onLoadEnd != null) {
          tmp2("failed");
        }
      }
    }, items5);
    if (!tmp23) {
      isLoading = flag2;
      if (flag2) {
        isLoading = null == data;
      }
      if (isLoading) {
        isLoading = application.isLoading;
      }
      tmp23 = isLoading;
    }
    isLoading = tmp23;
    tmp15Result1 = tmp15(obj2.useState(false), 2);
    closure_25 = tmp15Result1[1];
    items6 = [];
    items6[0] = applicationId;
    closure_26 = obj2.useCallback(
      launch(function* () {
        closure_25(true);
        c2 = 1;
        yield tmp3(c2[30]).fetchConjureApplication(applicationId);
        if (1 === tmp7) {
          c2 = 0;
          closure_128_25(false);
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
      items6,
    );
    items7 = [, , , , , , , ,];
    items7[0] = applicationId;
    items7[1] = tmp21;
    items7[2] = tmp10;
    items7[3] = tmp23;
    items7[4] = launch;
    items7[5] = combined;
    items7[6] = flag2;
    items7[7] = memo;
    items7[8] = tmp26;
    effect4 = obj2.useEffect(() => {
      if (!isLoading) {
        if (!closure_17) {
          if (null == closure_12) {
            const mainFrame = FramesStore.getMainFrame();
            if (null != mainFrame) {
              leaveFrame.leaveFrame(mainFrame.id);
            }
            let launchFrame = FramesActionCreatorsDefault.launchFrame;
            let obj2 = { applicationId, surface: memo, launch: null, showErrorModal: null };
            let tmp12 = closure_20;
            let merged = launch;
            if (closure_20) {
              const obj3 = {};
              merged = Object.assign(merged);
              obj3.waitForPreviewContent = tmp12;
              let tmp14 = obj3;
            } else {
              tmp14 = merged;
            }
            obj2.launch = tmp14;
            tmp12 = !flag2;
            obj2.showErrorModal = tmp12;
            launchFrame = launchFrame(obj2);
            obj2 = launchFrame.catch;
            obj2(() => closure_1_16(combined));
          }
        }
      }
    }, items7);
    insets = tmp9(tmp2[33])().insets;
    top = insets.top;
    left = insets.left;
    right = insets.right;
    items8 = [, , ,];
    items8[0] = top;
    items8[1] = left;
    items8[2] = right;
    items8[3] = flag;
    memo1 = obj2.useMemo(() => {
      const rect = { top, bottom: 0, left, right };
      return getInlineFramePresentationDefault(rect, flag);
    }, items8);
    context = obj2.useContext(left);
    applicationId1 = undefined;
    tmp9Result = tmp9(tmp2[35]);
    if (tmp11 != null) {
      applicationId1 = tmp11.applicationId;
    }
    if (applicationId1 == null) {
      applicationId1 = null;
    }
    tmp38Result = tmp9Result(applicationId1);
    tmp41 = null;
    if (tmp30) {
      tmp42 = isLoading;
      tmp43 = top;
      obj1 = { title: null, body: null, children: null };
      intl = tmp(tmp2[36]).intl;
      obj1.title = intl.string(tmp9(tmp2[37]).lTPbnG);
      intl2 = tmp(tmp2[36]).intl;
      obj1.body = intl2.string(tmp9(tmp2[37]).e6GiAZ);
      obj15 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
      intl3 = tmp(tmp2[36]).intl;
      obj15.text = intl3.string(tmp9(tmp2[37])["WFJ/vb"]);
      obj15.onPress = function onPress() {
        if (closure_18) {
          closure_26();
        } else if (null != closure_13) {
          restartFrames.restartFrame(tmp, { refresh: true });
        } else {
          closure_16(null);
        }
      };
      obj15.loading = tmp15Result1[0];
      obj1.children = isLoading(tmp(tmp2[38]).Button, obj15);
      tmp41 = isLoading(top, obj1);
    }
    if (null != tmp11) {
      tmp48 = closure_25;
      tmp49 = closure_8;
      obj16 = { style: null, children: null };
      obj16.style = tmp5.frame;
      obj17 = { projectId: null, active: null, visible: null, children: null };
      obj17.projectId = projectId;
      obj17.active = conjureControlActive;
      obj17.visible = visible;
      tmp51 = isLoading;
      tmp9Result1 = tmp9(tmp2[40]);
      obj18 = { frameId: null, level: null, presentation: null, spinnerWhileLoading: null };
      obj18.frameId = tmp11.id;
      tmp9Result2 = tmp9(tmp2[41]);
      obj18.level = tmp(tmp2[42]).FrameStackLevel.WithinAppContent;
      obj18.presentation = memo1;
      tmpResult2 = tmp(tmp2[25]);
      obj18.spinnerWhileLoading = tmpResult2.isConjurePreviewSurface(tmp11.surface);
      items9 = [, ,];
      items9[0] = isLoading(tmp9Result2, obj18);
      tmp51Result = null;
      if (visible) {
        tmp51Result = null;
        if (closure_15(projectId).active) {
          tmp51Result = null;
          if (!conjureControlActive) {
            obj19 = { projectId: null };
            obj19.projectId = projectId;
            tmp51Result = tmp51(tmp9(tmp2[43]), obj19);
          }
        }
      }
      items9[1] = tmp51Result;
      tmp51Result1 = null;
      if (null != tmp41) {
        obj20 = { style: null, children: null };
        obj20.style = tmp5.recovery;
        obj20.children = tmp41;
        tmp51Result1 = tmp51(tmp49, obj20);
      }
      items9[2] = tmp51Result1;
      obj17.children = items9;
      items10 = [,];
      items10[0] = tmp48(tmp9Result1, obj17);
      tmp51Result2 = null;
      if (visible) {
        tmp51Result2 = null;
        if (context) {
          tmp56 = right;
          tmp51Result2 = tmp51(right, {});
        }
      }
      items10[1] = tmp51Result2;
      obj16.children = items10;
      tmp48Result = tmp48(tmp49, obj16);
    } else {
      tmp48Result = tmp41;
      if (null == tmp41) {
        tmp45 = isLoading;
        tmp46 = closure_8;
        obj21 = { style: null, children: null };
        obj21.style = tmp5.centered;
        tmp47 = c6;
        obj21.children = isLoading(c6, {});
        tmp48Result = isLoading(closure_8, obj21);
      }
    }
    return tmp48Result;
  }
}
function PreviewWidgetAuthorize(arg0) {
  ({ projectId, applicationId } = arg0);
  const tmp = closure_26();
  const obj = { title: null, body: null, children: null };
  ({ pending, failed, authorize } = useConjureAuthorizePreviewWidgetDefault(projectId, applicationId));
  const intl = util.intl;
  obj.title = intl.string(_modDef4454.HSmn1d);
  const intl2 = util.intl;
  obj.body = intl2.string(_modDef4454["5ptUPz"]);
  const obj2 = { variant: "primary", size: "sm", text: null, loading: null, onPress: null };
  const intl3 = util.intl;
  obj2.text = intl3.string(_modDef4454.vYIlne);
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
    obj3.children = intl4.string(_modDef4454.UWeNpn);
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
  const obj = applicationId(8880);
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
    obj3.title = intl.string(_modDef4454["08U+YO"]);
    const intl2 = tmp6(1114).intl;
    obj3.body = intl2.string(_modDef4454.pKBfrc);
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
  const token = projectId(5837).useToken(previewApplicationId(575).modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  let obj = projectId(5837);
  let num = 0;
  if (obj2.isIOS()) {
    const _Math = Math;
    num = Math.max(0, previewApplicationId(1636)().bottom - token);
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
        const conjurePreviewDm = projectId(_undefined[52]).loadConjurePreviewDm(c0);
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
    obj4.title = intl.string(tmp2(4454)["VP/O8s"]);
    const intl2 = tmp4(1114).intl;
    obj4.body = intl2.string(tmp2(4454).Sl9ITD);
    const obj5 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl3 = tmp4(1114).intl;
    obj5.text = intl3.string(tmp4(1114).t["5911Lb"]);
    obj5.onPress = callback;
    obj4.children = closure_24(tmp4(5860).Button, obj5);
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
    const items9 = [closure_24(tmp2(11767), obj9, stateFromStores.id)];
    let tmp32Result = null;
    if (tmp4Result6.isAndroid()) {
      tmp32Result = closure_24(tmp4(19405).PortalKeyboardRenderer, { portal: true });
    }
    items9[1] = tmp32Result;
    obj7.children = items9;
    tmp30Result = closure_25(stateFromStores1, obj7);
    tmp4Result6 = tmp4(1382);
  }
  return tmp30Result;
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, ScrollView: metroImportDefault, View: closure_8, StyleSheet } = get_ActivityIndicator);
const conjureDesignFeedbackStore = fn(19293);
({ exitConjureDesignFeedback: closure_14, useConjureDesignFeedback: closure_15 } = conjureDesignFeedbackStore);
const Constants = fn(1071);
({
  AnalyticsObjects: closure_18,
  AnalyticsObjectTypes: closure_19,
  AnalyticsSections: closure_20,
  AppStates: closure_21,
  ME: closure_22,
} = Constants);
let isLaunched = fn(5507).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_24, jsxs: closure_25 } = jsxProd);
const createStyles = fn(5315);
let obj = {
  frame: { flex: 1 },
  recovery: null,
  centered: null,
  settling: null,
  card: null,
  cardBody: null,
  cardCopy: null,
  cardText: null,
  widget: null,
  dm: null,
};
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOWER;
obj.recovery = obj3;
obj.centered = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
let obj4 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
obj.settling = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  padding: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_16,
};
obj.card = { alignSelf: "stretch" };
let obj5 = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  padding: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_16,
};
obj.cardBody = { padding: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj6 = { padding: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_12 };
obj.cardCopy = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj.cardText = { textAlign: "center" };
let obj7 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj.widget = { padding: nativeDefault.space.PX_16 };
obj.dm = { flex: 1 };
let closure_26 = createStyles.createStyles(obj);
let context = noop.createContext(false);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativePreview.tsx");

export default function ConjureNativePreview(projectId) {
  projectId = projectId.projectId;
  ({ previewApplicationId, mode, availability, widgetApplicationId, botInstall, moveSettling } = projectId);
  ({ frameSurface, frameLaunchParams, frameHostAvailable, waitingForPreviewBot } = projectId);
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
  if (waitingForPreviewBot) {
    const obj2 = {
      style: tmp.settling,
      accessibilityRole: "progressbar",
      accessible: true,
      children: closure_24(closure_6, {}),
    };
    return closure_24(closure_8, obj2);
  } else {
    if (null != botInstall) {
      if (!tmp5) {
        const obj4 = { title: null, body: null, children: null };
        const intl = tmp2(1114).intl;
        obj4.title = intl.string(_modDef4454.xlEjZ8);
        const intl2 = tmp2(1114).intl;
        obj4.body = intl2.string(_modDef4454["4ByPbd"]);
        const obj5 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
        const intl3 = tmp2(1114).intl;
        obj5.text = intl3.string(_modDef4454.RGeB11);
        ({ onAddBot: obj3.onPress, loading: obj3.loading } = botInstall);
        obj4.children = closure_24(tmp2(5860).Button, obj5);
        return closure_24(StatusCard, obj4);
      }
    }
    if ("settling" === moveSettling) {
      const obj6 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: null };
      const items2 = [closure_24(closure_6, {})];
      const obj7 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: null };
      const intl8 = tmp2(1114).intl;
      obj7.children = intl8.string(_modDef4454["+1Em5x"]);
      items2[1] = closure_24(tmp2(5846).Text, obj7);
      obj6.children = items2;
      return closure_25(closure_8, obj6);
    } else if ("frame" === mode) {
      if (frameHostAvailable) {
        const obj8 = {
          applicationId: previewApplicationId,
          projectId,
          frameSurface,
          launch: frameLaunchParams,
          visible: true,
          moved: "settled" === moveSettling,
        };
        let tmp26Result = closure_24(PreviewFrame, obj8);
      } else {
        const obj9 = { title: null, body: null };
        const intl6 = tmp2(1114).intl;
        obj9.title = intl6.string(_modDef4454["7k4GyN"]);
        const intl7 = tmp2(1114).intl;
        obj9.body = intl7.string(_modDef4454.zdIy3R);
        tmp26Result = closure_24(StatusCard, obj9);
      }
      return tmp26Result;
    } else if ("widget" === mode) {
      if (null == widgetApplicationId) {
        return null;
      } else if ("unavailable-not-authorized" === availability.profileState) {
        const obj10 = { projectId, applicationId: widgetApplicationId };
        let tmp22 = closure_24(PreviewWidgetAuthorize, obj10);
      } else {
        const obj11 = {
          projectId,
          applicationId: widgetApplicationId,
          revoked: "unavailable-authorization-revoked" === availability.profileState,
        };
        tmp22 = closure_24(PreviewWidget, obj11);
      }
    } else if ("bot" === mode) {
      const obj12 = { projectId, previewApplicationId };
      return closure_24(PreviewBot, obj12);
    } else if ("overlay" === mode) {
      return null;
    } else if (null === mode) {
      const intl4 = tmp2(1114).intl;
      const tmp13 = _modDef4454;
      if (stateFromStores) {
        let JZvIcM = tmp13.JZvIcM;
        let tmp15 = importDefault;
      } else {
        JZvIcM = tmp13["7k4GyN"];
        tmp15 = importDefault;
      }
      const obj23 = { title: intl4.string(JZvIcM), body: null };
      const intl5 = tmp2(1114).intl;
      const tmp15Result = tmp15(4454);
      obj23.body = intl5.string(stateFromStores ? tmp15Result.VXcQmF : tmp15Result.zdIy3R);
      return closure_24(StatusCard, obj23);
    }
  }
  const obj = projectId(504);
}
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
