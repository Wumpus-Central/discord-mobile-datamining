// discord_app/modules/conjure/preview/native/ConjureNativePreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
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
import PlayIcon from "../../../../design/components/Icon/native/redesign/generated/PlayIcon.tsx";
import ChannelActionCreatorsDefault from "../../../../actions/ChannelActionCreators.tsx";
import UserProfileSharedStylesDefault from "../../../user_profile/native/UserProfileSharedStyles.tsx";
import FramesActionCreatorsDefault from "../../../frames/FramesActionCreators.native.tsx";
import conjurePausedPreviewViews from "../conjurePausedPreviewViews.tsx";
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
    flag = global.canLaunch;
    if (flag === undefined) {
      flag = true;
    }
    c5 = flag;
    onLoadEnd = global.onLoadEnd;
    flag2 = global.headerVisible;
    if (flag2 === undefined) {
      flag2 = true;
    }
    c7 = flag2;
    flag3 = global.moved;
    if (flag3 === undefined) {
      flag3 = false;
    }
    c8 = flag3;
    closure_9 = undefined;
    closure_10 = undefined;
    customId = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    closure_14 = undefined;
    c15 = undefined;
    closure_16 = undefined;
    closure_17 = undefined;
    closure_18 = undefined;
    closure_19 = undefined;
    closure_20 = undefined;
    closure_21 = undefined;
    c22 = undefined;
    closure_23 = undefined;
    closure_24 = undefined;
    isLoading = undefined;
    closure_26 = undefined;
    closure_27 = undefined;
    top = undefined;
    left = undefined;
    right = undefined;
    closure_31 = undefined;
    tmp = applicationId;
    tmp2 = frameSurface;
    obj = applicationId(frameSurface[20]);
    conjureControlActive = obj.useConjureControlActive(projectId);
    closure_9 = conjureControlActive;
    obj2 = c5;
    items = [,];
    items[0] = projectId;
    items[1] = visible;
    effect = c5.useEffect(() => () => closure_14(projectId), items);
    tmp5 = closure_26();
    obj3 = applicationId(frameSurface[21]);
    items1 = [];
    items1[0] = closure_16;
    stateFromStores = obj3.useStateFromStores(items1, () =>
      conjurePreviewSurface.getConjurePreviewGuildId(ConjureProjectStore.getProject(projectId)),
    );
    closure_10 = stateFromStores;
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
    closure_12 = memo;
    tmp9 = projectId;
    tmp10 = projectId(tmp2[23])(applicationId, memo);
    closure_13 = tmp10;
    tmp11 = null;
    if (closure_23(tmp10)) {
      tmp11 = tmp10;
    }
    closure_14 = tmp11;
    iframeId = undefined;
    if (tmp11 != null) {
      iframeId = tmp11.data.iframeId;
    }
    if (iframeId == null) {
      iframeId = null;
    }
    c15 = iframeId;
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
    closure_16 = combined;
    tmp15 = visible;
    tmp16 = visible(obj2.useState(null), 2);
    tmp17 = tmp16[1];
    closure_17 = tmp17;
    tmp18 = visible(obj2.useState(combined), 2);
    if (tmp18[0] !== combined) {
      tmp19 = tmp18[1](combined);
      tmp17Result = tmp17(null);
    }
    tmp21 = tmp16[0] === combined;
    closure_18 = tmp21;
    tmpResult = tmp(tmp2[25]);
    application = tmpResult.useApplication(applicationId);
    data = application.data;
    tmp23 = flag3;
    if (flag3) {
      tmp23 = null != data;
    }
    if (tmp23) {
      tmpResult1 = tmp(tmp2[26]);
      tmp23 = !tmpResult1.isEmbeddedApplication(data);
    }
    closure_19 = tmp23;
    pageLoaded = undefined;
    if (tmp11 != null) {
      pageLoaded = tmp11.data.pageLoaded;
    }
    tmp25 = true === pageLoaded;
    closure_20 = tmp25;
    tmp26 = null != onLoadEnd;
    closure_21 = tmp26;
    prop = undefined;
    if (tmp11 != null) {
      prop = tmp11.data.launch.waitForPreviewContent;
    }
    tmp28 = null;
    if (prop) {
      tmp28 = iframeId;
    }
    c22 = tmp28;
    tmp15Result = tmp15(obj2.useState(null), 2);
    closure_23 = tmp15Result[1];
    tmp30 = tmp21;
    if (!tmp21) {
      tmp30 = tmp23;
    }
    if (!tmp30) {
      tmp31 = null != tmp28 && tmp15Result[0] === tmp28;
      tmp30 = tmp31;
    }
    closure_24 = tmp30;
    items4 = [,];
    items4[0] = conjureControlActive;
    items4[1] = tmp28;
    effect2 = obj2.useEffect(() => {
      if (null != iframeId) {
        if (!conjureControlActive) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => closure_1_23(iframeId), 30000);
          return () => clearTimeout(closure_0);
        }
      }
    }, items4);
    items5 = [, ,];
    items5[0] = onLoadEnd;
    items5[1] = tmp25;
    items5[2] = tmp30;
    effect3 = obj2.useEffect(() => {
      if (closure_20) {
        if (onLoadEnd != null) {
          tmp5("loaded");
        }
      } else if (closure_24) {
        if (onLoadEnd != null) {
          tmp2("failed");
        }
      }
    }, items5);
    if (!tmp23) {
      isLoading = flag3;
      if (flag3) {
        isLoading = null == data;
      }
      if (isLoading) {
        isLoading = application.isLoading;
      }
      tmp23 = isLoading;
    }
    isLoading = tmp23;
    tmp15Result1 = tmp15(obj2.useState(false), 2);
    closure_26 = tmp15Result1[1];
    items6 = [];
    items6[0] = applicationId;
    closure_27 = obj2.useCallback(
      launch(function* () {
        closure_26(true);
        c2 = 1;
        yield tmp3(c2[27]).fetchConjureApplication(applicationId);
        if (1 === tmp7) {
          c2 = 0;
          closure_128_26(false);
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
    items7 = [, , , , , , , , ,];
    items7[0] = applicationId;
    items7[1] = flag;
    items7[2] = tmp21;
    items7[3] = tmp10;
    items7[4] = tmp23;
    items7[5] = launch;
    items7[6] = combined;
    items7[7] = flag3;
    items7[8] = memo;
    items7[9] = tmp26;
    effect4 = obj2.useEffect(() => {
      if (flag) {
        if (!isLoading) {
          if (!closure_18) {
            if (null == closure_13) {
              const mainFrame = FramesStore.getMainFrame();
              if (null != mainFrame) {
                leaveFrame.leaveFrame(mainFrame.id);
              }
              let launchFrame = FramesActionCreatorsDefault.launchFrame;
              let obj2 = { applicationId, surface: memo, launch: null, showErrorModal: null };
              let tmp13 = closure_21;
              let merged = launch;
              if (closure_21) {
                const obj3 = {};
                merged = Object.assign(merged);
                obj3.waitForPreviewContent = tmp13;
                let tmp15 = obj3;
              } else {
                tmp15 = merged;
              }
              obj2.launch = tmp15;
              tmp13 = !flag3;
              obj2.showErrorModal = tmp13;
              launchFrame = launchFrame(obj2);
              obj2 = launchFrame.catch;
              obj2(() => closure_1_17(combined));
            }
          }
        }
      }
    }, items7);
    context = obj2.useContext(top);
    insets = tmp9(tmp2[30])().insets;
    top = insets.top;
    left = insets.left;
    right = insets.right;
    isDuoResult = context;
    if (!context) {
      tmpResult2 = tmp(tmp2[31]);
      isDuoResult = tmpResult2.isDuo();
    }
    closure_31 = isDuoResult;
    items8 = [, , , ,];
    items8[0] = top;
    items8[1] = left;
    items8[2] = right;
    items8[3] = isDuoResult;
    items8[4] = flag2;
    memo1 = obj2.useMemo(() => {
      const rect = { top, bottom: 0, left: null, right: null };
      let num = 0;
      if (!c31) {
        num = left;
      }
      rect.left = num;
      let num2 = 0;
      if (!c31) {
        num2 = right;
      }
      rect.right = num2;
      return getInlineFramePresentationDefault(rect, flag2);
    }, items8);
    applicationId1 = undefined;
    tmp9Result = tmp9(tmp2[33]);
    if (tmp11 != null) {
      applicationId1 = tmp11.applicationId;
    }
    if (applicationId1 == null) {
      applicationId1 = null;
    }
    tmp39Result = tmp9Result(applicationId1);
    tmp42 = null;
    if (tmp30) {
      tmp43 = closure_24;
      tmp44 = closure_27;
      obj1 = { title: null, body: null, children: null };
      intl = tmp(tmp2[34]).intl;
      obj1.title = intl.string(tmp9(tmp2[35]).lTPbnG);
      intl2 = tmp(tmp2[34]).intl;
      obj1.body = intl2.string(tmp9(tmp2[35]).e6GiAZ);
      obj16 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
      intl3 = tmp(tmp2[34]).intl;
      obj16.text = intl3.string(tmp9(tmp2[35])["WFJ/vb"]);
      obj16.onPress = function onPress() {
        if (closure_19) {
          closure_27();
        } else if (null != closure_14) {
          restartFrames.restartFrame(tmp, { refresh: true });
        } else {
          closure_17(null);
        }
      };
      obj16.loading = tmp15Result1[0];
      obj1.children = closure_24(tmp(tmp2[36]).Button, obj16);
      tmp42 = closure_24(closure_27, obj1);
    }
    if (null != tmp11) {
      tmp49 = isLoading;
      tmp50 = c8;
      obj17 = { style: null, children: null };
      obj17.style = tmp5.frame;
      obj18 = { projectId: null, active: null, visible: null, children: null };
      obj18.projectId = projectId;
      obj18.active = conjureControlActive;
      obj18.visible = visible;
      tmp52 = closure_24;
      tmp9Result1 = tmp9(tmp2[38]);
      obj19 = { frameId: null, level: null, presentation: null, spinnerWhileLoading: null };
      obj19.frameId = tmp11.id;
      tmp9Result2 = tmp9(tmp2[39]);
      obj19.level = tmp(tmp2[40]).FrameStackLevel.WithinAppContent;
      obj19.presentation = memo1;
      tmpResult3 = tmp(tmp2[22]);
      obj19.spinnerWhileLoading = tmpResult3.isConjurePreviewSurface(tmp11.surface);
      items9 = [, ,];
      items9[0] = closure_24(tmp9Result2, obj19);
      tmp52Result = null;
      if (visible) {
        tmp52Result = null;
        if (c15(projectId).active) {
          tmp52Result = null;
          if (!conjureControlActive) {
            obj20 = { projectId: null };
            obj20.projectId = projectId;
            tmp52Result = tmp52(tmp9(tmp2[41]), obj20);
          }
        }
      }
      items9[1] = tmp52Result;
      tmp52Result1 = null;
      if (null != tmp42) {
        obj21 = { style: null, children: null };
        obj21.style = tmp5.recovery;
        obj21.children = tmp42;
        tmp52Result1 = tmp52(tmp50, obj21);
      }
      items9[2] = tmp52Result1;
      obj18.children = items9;
      items10 = [,];
      items10[0] = tmp49(tmp9Result1, obj18);
      tmp52Result2 = null;
      if (visible) {
        tmp52Result2 = null;
        if (context) {
          tmp57 = left;
          tmp52Result2 = tmp52(left, {});
        }
      }
      items10[1] = tmp52Result2;
      obj17.children = items10;
      tmp49Result = tmp49(tmp50, obj17);
    } else {
      tmp49Result = tmp42;
      if (null == tmp42) {
        tmp46 = closure_24;
        tmp47 = c8;
        obj22 = { style: null, children: null };
        obj22.style = tmp5.centered;
        tmp48 = onLoadEnd;
        obj22.children = closure_24(onLoadEnd, {});
        tmp49Result = closure_24(c8, obj22);
      }
    }
    return tmp49Result;
  }
}
function PreviewWidgetAuthorize(arg0) {
  ({ projectId, applicationId } = arg0);
  const tmp = closure_26();
  const obj = { title: null, body: null, children: null };
  ({ pending, failed, authorize } = useConjureAuthorizePreviewWidgetDefault(projectId, applicationId));
  const intl = util.intl;
  obj.title = intl.string(_modDef4499.HSmn1d);
  const intl2 = util.intl;
  obj.body = intl2.string(_modDef4499["5ptUPz"]);
  const obj2 = { variant: "primary", size: "sm", text: null, loading: null, onPress: null };
  const intl3 = util.intl;
  obj2.text = intl3.string(_modDef4499.vYIlne);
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
    obj3.children = intl4.string(_modDef4499.UWeNpn);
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
  const obj = applicationId(8984);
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
    obj3.title = intl.string(_modDef4499["08U+YO"]);
    const intl2 = tmp6(1114).intl;
    obj3.body = intl2.string(_modDef4499.pKBfrc);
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
  const chatInputRef = projectId.chatInputRef;
  const pendingSlashCommand = projectId.pendingSlashCommand;
  const onConsumePendingSlashCommand = projectId.onConsumePendingSlashCommand;
  noop = undefined;
  let channelId;
  let stateFromStores;
  closure_8 = undefined;
  closure_9 = undefined;
  let id;
  let stateFromStores1;
  let stateFromStores2;
  const tmp = closure_26();
  [tmp4, c5] = onConsumePendingSlashCommand(noop.useState(null), 2);
  let previewApplicationId1;
  if (tmp4 != null) {
    previewApplicationId1 = tmp4.previewApplicationId;
  }
  channelId = null;
  if (previewApplicationId1 === previewApplicationId) {
    channelId = tmp4.channelId;
  }
  let tmp2 = onConsumePendingSlashCommand;
  const tmp3 = onConsumePendingSlashCommand(noop.useState(null), 2);
  items = [stateFromStores1];
  const items1 = [channelId];
  stateFromStores = projectId(chatInputRef[21]).useStateFromStores(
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
  closure_8 = tmp2Result[1];
  closure_9 = tmp11;
  const items2 = [projectId, previewApplicationId, stateFromStores, tmp2Result[0] === previewApplicationId];
  const effect = obj.useEffect(() => {
    if (null == stateFromStores) {
      if (!closure_9) {
        c0 = false;
        const conjurePreviewDm = projectId(chatInputRef[50]).loadConjurePreviewDm(c0);
        conjurePreviewDm.then(
          (channelId) => {
            if (!c0) {
              const obj = { previewApplicationId, channelId };
              c5(obj);
            }
          },
          () => {
            if (!c0) {
              closure_8(previewApplicationId);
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
  const items4 = [id, chatInputRef, onConsumePendingSlashCommand, pendingSlashCommand];
  const effect2 = obj.useEffect(() => {
    if (null != id) {
      if (null != pendingSlashCommand) {
        const current = chatInputRef.current;
        if (null != current) {
          const _HermesInternal = HermesInternal;
          current.setText("/" + tmp + " ");
          current.focus();
          onConsumePendingSlashCommand();
        }
      }
    }
  }, items4);
  let obj2 = projectId(chatInputRef[21]);
  const items5 = [stateFromStores2];
  const items6 = [id];
  stateFromStores1 = projectId(chatInputRef[21]).useStateFromStores(
    items5,
    () => {
      let hasUnreadResult = null != id;
      if (hasUnreadResult) {
        hasUnreadResult = ReadStateStore.hasUnread(tmp);
      }
      return hasUnreadResult;
    },
    items6,
  );
  const tmp7Result = projectId(chatInputRef[21]);
  const items7 = [AppStateStore];
  stateFromStores2 = projectId(chatInputRef[21]).useStateFromStores(
    items7,
    () => state.getState() === constants.ACTIVE,
  );
  const items8 = [stateFromStores, stateFromStores1, stateFromStores2];
  const effect3 = obj.useEffect(() => {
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
  }, items8);
  if (tmp2Result[0] === previewApplicationId) {
    const obj3 = { title: null, body: null, children: null };
    const intl = tmp7(tmp8[34]).intl;
    obj3.title = intl.string(previewApplicationId(tmp8[35])["VP/O8s"]);
    const intl2 = tmp7(tmp8[34]).intl;
    obj3.body = intl2.string(previewApplicationId(tmp8[35]).Sl9ITD);
    const obj4 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl3 = tmp7(tmp8[34]).intl;
    obj4.text = intl3.string(tmp7(tmp8[34]).t["5911Lb"]);
    obj4.onPress = tmp19;
    obj3.children = closure_24(tmp7(tmp8[36]).Button, obj4);
    let tmp28Result = closure_24(StatusCard, obj3);
  } else if (null == stateFromStores) {
    const obj5 = { style: tmp.centered, children: closure_24(channelId, {}) };
    tmp28Result = closure_24(closure_8, obj5);
  } else {
    const obj6 = { style: tmp.dm, children: null };
    const obj7 = {
      guildId,
      channelId: stateFromStores.id,
      chatInputRef,
      screenIndex: "conjure-preview",
      alwaysRespectKeyboard: true,
      disableGradient: true,
      hideSafeAreaBottom: true,
    };
    const items9 = [closure_24(previewApplicationId(tmp8[53]), obj7, stateFromStores.id)];
    let tmp30Result = null;
    if (tmp7Result4.isAndroid()) {
      tmp30Result = closure_24(tmp7(tmp8[55]).PortalKeyboardRenderer, { portal: true });
    }
    items9[1] = tmp30Result;
    obj6.children = items9;
    tmp28Result = closure_25(closure_8, obj6);
    tmp7Result4 = tmp7(tmp8[54]);
  }
  return tmp28Result;
}
function PausedPreview(onResume) {
  onResume = onResume.onResume;
  const conjurePausedPreviewView = conjurePausedPreviewViews.useConjurePausedPreviewView(onResume.projectId);
  const obj2 = { title: null, body: null, children: null };
  const intl = util.intl;
  obj2.title = intl.string(_modDef4499["20HwTT"]);
  const intl2 = util.intl;
  obj2.body = intl2.string(_modDef4499.IDmoeG);
  let tmp4Result = null;
  if (null != onResume) {
    const obj3 = { variant: "primary", size: "sm", icon: null, text: null, onPress: null };
    const obj4 = { size: "xs", color: nativeDefault.colors.TEXT_OVERLAY_LIGHT };
    obj3.icon = set(PlayIcon.PlayIcon, obj4);
    const intl3 = util.intl;
    obj3.text = intl3.string(_modDef4499.ShwYoc);
    obj3.onPress = onResume;
    tmp4Result = set(components_Button_Button.Button, obj3);
  }
  obj2.children = tmp4Result;
  return set(StatusCard, obj2);
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, ScrollView: metroImportDefault, View: closure_8, StyleSheet } = get_ActivityIndicator);
const conjureDesignFeedbackStore = fn(19649);
({ exitConjureDesignFeedback: closure_14, useConjureDesignFeedback: closure_15 } = conjureDesignFeedbackStore);
const Constants = fn(1071);
({
  AnalyticsObjects: closure_18,
  AnalyticsObjectTypes: closure_19,
  AnalyticsSections: closure_20,
  AppStates: closure_21,
  ME: closure_22,
} = Constants);
let isLaunched = fn(5580).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_24, jsxs: closure_25 } = jsxProd);
const createStyles = fn(5398);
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
  const previewApplicationId = projectId.previewApplicationId;
  ({ mode, availability, widgetApplicationId, botInstall, moveSettling, paused } = projectId);
  ({ frameSurface, frameLaunchParams, frameHostAvailable, waitingForPreviewBot } = projectId);
  if (paused === undefined) {
    paused = false;
  }
  c3 = undefined;
  let commandName;
  noop = undefined;
  const tmp = closure_26();
  dependencyMap = noop.useRef(null);
  [tmp3, c3] = commandName(noop.useState(null), 2);
  let projectId1;
  if (tmp3 != null) {
    projectId1 = tmp3.projectId;
  }
  commandName = null;
  if (projectId1 === projectId) {
    commandName = tmp3.commandName;
  }
  noop = obj.useCallback(() => _undefined(null), []);
  items = [projectId];
  const callback = obj.useCallback((commandName) => {
    const current = chatInputRef.current;
    if (null != current) {
      _undefined(null);
      const _HermesInternal = HermesInternal;
      current.setText("/" + commandName + " ");
      current.focus();
    } else {
      const obj = { projectId, commandName };
      _undefined(obj);
    }
  }, items);
  const tmp2 = commandName(noop.useState(null), 2);
  const items1 = [ConjureProjectStore, ConjurePublishStatusStore];
  const items2 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items1,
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
    items2,
  );
  if (waitingForPreviewBot) {
    const obj3 = {
      style: tmp.settling,
      accessibilityRole: "progressbar",
      accessible: true,
      children: closure_24(closure_6, {}),
    };
    return closure_24(closure_8, obj3);
  } else {
    if (null != botInstall) {
      if (!tmp10) {
        const obj5 = { title: null, body: null, children: null };
        const intl = tmp7(1114).intl;
        obj5.title = intl.string(previewApplicationId(4499).xlEjZ8);
        const intl2 = tmp7(1114).intl;
        obj5.body = intl2.string(previewApplicationId(4499)["4ByPbd"]);
        const obj6 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
        const intl3 = tmp7(1114).intl;
        obj6.text = intl3.string(previewApplicationId(4499).RGeB11);
        ({ onAddBot: obj4.onPress, loading: obj4.loading } = botInstall);
        obj5.children = closure_24(tmp7(5940).Button, obj6);
        return closure_24(StatusCard, obj5);
      }
    }
    if ("settling" === moveSettling) {
      const obj7 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: null };
      const items3 = [closure_24(closure_6, {})];
      const obj8 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: null };
      const intl8 = tmp7(1114).intl;
      obj8.children = intl8.string(previewApplicationId(4499)["+1Em5x"]);
      items3[1] = closure_24(tmp7(5926).Text, obj8);
      obj7.children = items3;
      return closure_25(closure_8, obj7);
    } else if ("frame" === mode) {
      if (frameHostAvailable) {
        if (paused) {
          const obj9 = { projectId, onResume: projectId.onResume };
          let tmp30Result = closure_24(PausedPreview, obj9);
        } else {
          const obj10 = {
            applicationId: previewApplicationId,
            projectId,
            frameSurface,
            launch: frameLaunchParams,
            visible: true,
            moved: "settled" === moveSettling,
          };
          tmp30Result = closure_24(PreviewFrame, obj10);
        }
      } else {
        const obj11 = { title: null, body: null };
        const intl6 = tmp7(1114).intl;
        obj11.title = intl6.string(previewApplicationId(4499)["7k4GyN"]);
        const intl7 = tmp7(1114).intl;
        obj11.body = intl7.string(previewApplicationId(4499).zdIy3R);
        return closure_24(StatusCard, obj11);
      }
    } else if ("widget" === mode) {
      if (null == widgetApplicationId) {
        return null;
      } else if ("unavailable-not-authorized" === availability.profileState) {
        const obj12 = { projectId, applicationId: widgetApplicationId };
        let tmp26 = closure_24(PreviewWidgetAuthorize, obj12);
      } else {
        const obj13 = {
          projectId,
          applicationId: widgetApplicationId,
          revoked: "unavailable-authorization-revoked" === availability.profileState,
        };
        tmp26 = closure_24(PreviewWidget, obj13);
      }
    } else if ("bot" === mode) {
      const obj14 = {
        projectId,
        previewApplicationId,
        onTrySlashCommand: callback,
        renderLiveDm() {
          return set(PreviewBot, {
            projectId,
            previewApplicationId,
            chatInputRef,
            pendingSlashCommand: commandName,
            onConsumePendingSlashCommand,
          });
        },
      };
      return closure_24(previewApplicationId(19698), obj14);
    } else if ("overlay" === mode) {
      return null;
    } else if (null === mode) {
      const intl4 = tmp7(1114).intl;
      const tmp17 = previewApplicationId(4499);
      if (stateFromStores) {
        let JZvIcM = tmp17.JZvIcM;
        let tmp19 = tmp16;
      } else {
        JZvIcM = tmp17["7k4GyN"];
        tmp19 = tmp16;
      }
      const obj26 = { title: intl4.string(JZvIcM), body: null };
      const intl5 = tmp7(1114).intl;
      const tmp19Result = tmp19(4499);
      obj26.body = intl5.string(stateFromStores ? tmp19Result.VXcQmF : tmp19Result.zdIy3R);
      return closure_24(StatusCard, obj26);
    }
  }
  const obj2 = projectId(504);
}
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
