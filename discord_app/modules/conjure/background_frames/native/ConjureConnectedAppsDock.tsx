// discord_app/modules/conjure/background_frames/native/ConjureConnectedAppsDock.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import useBaseAppContainerDimensionsDefault from "../../../screen/native/useBaseAppContainerDimensions.tsx";
import EmbeddedSurfaceType from "../../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import getChannelIdForEmbeddedSurfaceDefault from "../../../embedded_apps/utils/getChannelIdForEmbeddedSurface.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import useKeyboardIsOpenDefault from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import VoicePanelDockLayout from "../../../voice_panel/native/dock/VoicePanelDockLayout.tsx";
import MainTabsNavigatorPanelContextDefault from "../../../main_tabs_v2/native/panels/MainTabsNavigatorPanelContext.tsx";
import conjureConnectedAppFrames from "../conjureConnectedAppFrames.tsx";
import closeFrameDefault from "../../../frames/closeFrame.tsx";
import useIsDockCoveredByActivityDefault from "../../../voice_panel/native/dock/useIsDockCoveredByActivity.tsx";
import AppChannelTransition from "../../../app_channels/native/AppChannelTransition.tsx";
import useDrawerWidth from "../../../screen/native/drawer/useDrawerWidth.tsx";
import useYouBarTotalHeight from "../../../main_tabs_v2/native/you_bar/hooks/useYouBarTotalHeight.tsx";
import useYouBarMargins from "../../../main_tabs_v2/native/you_bar/hooks/useYouBarMargins.tsx";
import QuestHooks from "../../../quests/native/QuestHooks.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import FramesStore from "../../../frames/FramesStore.tsx";
import QuestDockStore from "../../../quests/native/QuestDock/QuestDockStore.tsx";
import SelectedChannelStore from "../../../../stores/SelectedChannelStore.tsx";

require = fn;
function useConnectedConjureAppsChatInset(id) {
  let tmp = id;
  const context = noop.useContext(MainTabsNavigatorPanelContextDefault);
  ({ isInMainTabs, isNavigatorPanelsBesideChannelList } = context);
  const connectedConjureAppFrameIds = stateFromStores(12298).useConnectedConjureAppFrameIds();
  const obj = stateFromStores(12298);
  items = [SelectedChannelStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => channelId.getChannelId());
  const obj2 = stateFromStores(504);
  const tmp6 = useIsDockCoveredByActivityDefault();
  const items1 = [QuestDockStore];
  const stateFromStores1 = stateFromStores(504).useStateFromStores(items1, () => isExpandedOnScreen.isExpandedOnScreen);
  if (id == null) {
    tmp = stateFromStores;
  }
  stateFromStores = tmp;
  if (tmp === StaticChannelRoute.CONJURE_PROJECT) {
    let items2 = [];
  } else {
    items2 = connectedConjureAppFrameIds;
    if (null != tmp) {
      items2 = connectedConjureAppFrameIds.filter((item) => {
        const frame = FramesStore.getFrame(item);
        let tmp2 = null != frame;
        if (tmp2) {
          let tmp5 = frame.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
          if (tmp5) {
            tmp5 = getChannelIdForEmbeddedSurfaceDefault(frame.surface) === activeChannelId;
          }
          tmp2 = !tmp5;
        }
        return tmp2;
      });
    }
  }
  const obj3 = stateFromStores(504);
  if (isInMainTabs) {
    isInMainTabs = !isNavigatorPanelsBesideChannelList;
  }
  if (isInMainTabs) {
    isInMainTabs = !tmp6;
  }
  if (isInMainTabs) {
    isInMainTabs = !stateFromStores1;
  }
  if (isInMainTabs) {
    isInMainTabs = length > 0;
  }
  let num2 = 0;
  if (tmp4Result.useIsConjureConnectedAppsPanelEnabled(isInMainTabs, "ConjureConnectedAppsChatInset", { autoTrackExposure: false })) {
    let num3 = 0;
    if (length > 0) {
      num3 = 40 * length + (length - 1) + 2;
    }
    num2 = num3 + PX_8;
  }
  return num2;
}
function ConnectedAppRow(frameId) {
  frameId = frameId.frameId;
  let rowDivider = frameId.hasDivider;
  let stateFromStores;
  closure_4 = undefined;
  let captureOrigin;
  const tmp = closure_17();
  importDefault = tmp;
  const ref = stateFromStores.useRef(null);
  items = [FramesStore];
  const items1 = [frameId];
  stateFromStores = frameId(ref[16]).useStateFromStores(items, () => asLaunched(FramesStore.getFrame(frameId)), items1);
  let obj = frameId(ref[16]);
  const items2 = [FramesStore];
  const stateFromStores1 = frameId(ref[16]).useStateFromStores(items2, () => deviceMuted.isDeviceMuted());
  let obj2 = frameId(ref[16]);
  let applicationId;
  if (stateFromStores != null) {
    applicationId = stateFromStores.applicationId;
  }
  const getOrFetchApplication = frameId(ref[20]).useGetOrFetchApplication(applicationId);
  const obj3 = frameId(ref[20]);
  const conjureConnectedAppOriginLabel = frameId(ref[15]).useConjureConnectedAppOriginLabel(stateFromStores);
  if (null == stateFromStores) {
    return null;
  } else {
    let tmp11 = null;
    if (stateFromStores.surface.type === tmp3(tmp4[12]).EmbeddedSurfaceType.APP_CHANNEL) {
      tmp11 = require("getChannelIdForEmbeddedSurface")(stateFromStores.surface);
    }
    closure_4 = tmp11;
    captureOrigin = function captureOrigin() {
      if (null != closure_4) {
        const result = AppChannelTransition.measureAppChannelTransitionOrigin(tmp, ref.current);
      }
    };
    let str;
    if (getOrFetchApplication != null) {
      str = getOrFetchApplication.name;
    }
    if (str == null) {
      str = "";
    }
    let icon;
    if (getOrFetchApplication != null) {
      icon = getOrFetchApplication.icon;
    }
    if (null != icon) {
      const obj4 = { id: null, icon: null, size: null };
      ({ id: obj6.id, icon: obj6.icon } = getOrFetchApplication);
      obj4.size = size;
      const applicationIconURL = require("AvatarUtils").getApplicationIconURL(obj4);
      const obj5 = require("AvatarUtils");
    }
    let conjureAppSoundToggle = null;
    if (tmp3Result4.showsFrameSoundToggle(stateFromStores)) {
      conjureAppSoundToggle = tmp3(tmp4[24]).getConjureAppSoundToggle(stateFromStores.id, stateFromStores.data.userMuted, stateFromStores1);
      const tmp3Result5 = tmp3(tmp4[24]);
    }
    if (conjureAppSoundToggle != null) {
      const IconComponent = conjureAppSoundToggle.IconComponent;
    }
    if (null != conjureConnectedAppOriginLabel) {
      const intl2 = tmp3(tmp4[25]).intl;
      const obj7 = { appName: str, origin: conjureConnectedAppOriginLabel };
      let formatToPlainStringResult = intl2.formatToPlainString(require("../../intl/ConjureUntranslated.messages.js").Xn5l1z, obj7);
      let tmp17 = importDefault;
    } else {
      const intl = tmp3(tmp4[25]).intl;
      tmp17 = importDefault;
      const obj8 = { appName: str };
      formatToPlainStringResult = intl.formatToPlainString(require("../../intl/ConjureUntranslated.messages.js").MQSMW3, obj8);
    }
    const formatToPlainString = tmp3(tmp4[25]).intl.formatToPlainString;
    { appName: null }.appName = str;
    if (null == conjureAppSoundToggle) {
      const obj10 = { ref, collapsable: false, style: null, children: null };
      const items3 = [tmp.row, ];
      if (rowDivider) {
        rowDivider = tmp.rowDivider;
      }
      items3[1] = rowDivider;
      obj10.style = items3;
      const obj11 = {
        style(pressed) {
              let appButtonPressed = pressed.pressed;
              items = [closure_1.appButton, ];
              if (appButtonPressed) {
                appButtonPressed = closure_1.appButtonPressed;
              }
              items[1] = appButtonPressed;
              return items;
            },
        accessibilityRole: "button",
        accessibilityLabel: formatToPlainStringResult,
        onPressIn: captureOrigin,
        onPress() {
              if (typeof captureOrigin === "function") {
                if (null != closure_4) {
                  const result = AppChannelTransition.measureAppChannelTransitionOrigin(tmp, ref.current);
                }
                const result1 = conjureConnectedAppFrames.openConnectedConjureAppFrame(stateFromStores);
              } else {
                throw new TypeError("Trying to call a non-function");
              }
            },
        children: null
      };
      const obj12 = { style: tmp.iconFrame, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null };
      if (null != applicationIconURL) {
        const obj13 = { source: null, style: null };
        const tmp17Result = tmp17(tmp4[27]);
        obj13.source = tmp3(tmp4[22]).makeSource(applicationIconURL);
        obj13.style = tmp.iconImage;
        let tmp27Result = closure_13(tmp17Result, obj13);
        const tmp3Result6 = tmp3(tmp4[22]);
      } else {
        const obj14 = { applicationId: stateFromStores.applicationId, name: str, size };
        tmp27Result = closure_13(tmp17(tmp4[28]), obj14);
      }
      obj12.children = tmp27Result;
      const items4 = [closure_13(closure_6, obj12), ];
      const obj15 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, style: tmp.appName, children: str };
      items4[1] = closure_13(tmp3(tmp4[29]).Text, obj15);
      obj11.children = items4;
      const items5 = [closure_14(closure_4, obj11), ];
      const obj16 = { style: tmp.actions, children: null };
      let tmp27Result2 = null;
      if (null != conjureAppSoundToggle) {
        tmp27Result2 = null;
        if (null != IconComponent) {
          tmp27Result2 = null;
          if (null != undefined) {
            const obj17 = { size: "sm", variant: "tertiary", accessibilityLabel: undefined, icon: closure_13(IconComponent, { size: "sm" }), onPress: conjureAppSoundToggle.onPress };
            tmp27Result2 = closure_13(tmp3(tmp4[30]).IconButton, obj17);
          }
        }
      }
      const items6 = [tmp27Result2, ];
      const obj18 = {
        size: "sm",
        variant: "tertiary",
        accessibilityLabel: tmp20,
        icon: closure_13(tmp3(tmp4[31]).XSmallIcon, { size: "sm" }),
        onPress() {
              return closeFrameDefault(stateFromStores.id);
            }
      };
      items6[1] = closure_13(tmp3(tmp4[30]).IconButton, obj18);
      obj16.children = items6;
      items5[1] = closure_14(closure_6, obj16);
      obj10.children = items5;
      return closure_14(closure_6, obj10);
    } else {
      if (!stateFromStores.data.userMuted) {
        if (!stateFromStores1) {
          let MnGj7G = tmp17(tmp4[26]).oKzkvl;
        }
        const obj19 = { appName: str };
        tmp22(MnGj7G, obj19);
      }
      MnGj7G = tmp17(tmp4[26]).MnGj7G;
    }
    const obj9 = { appName: null };
    tmp3Result4 = tmp3(tmp4[23]);
  }
  const tmp3Result = frameId(ref[15]);
}
function ConjureConnectedAppsDockContent(frameIds) {
  frameIds = frameIds.frameIds;
  ({ placement, isChannelOpen } = frameIds);
  const tmp = closure_17();
  const drawerWidth = useDrawerWidth.useDrawerWidth({ whileSliding: "wider" });
  let width = useBaseAppContainerDimensionsDefault().width;
  const token = useToken.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const voicePanelDockHeight = VoicePanelDockLayout.useVoicePanelDockHeight();
  const youBarTotalHeight = useYouBarTotalHeight.useYouBarTotalHeight();
  const youBarHorizontalMargin = useYouBarMargins.useYouBarHorizontalMargin();
  const mobileQuestDock = QuestHooks.useMobileQuestDock();
  let tmp13 = tmp12;
  const isMobileQuestDockRenderedBase = QuestHooks.useIsMobileQuestDockRenderedBase(mobileQuestDock);
  if ("channel-list" !== placement) {
    tmp13 = !isChannelOpen;
  }
  if (tmp13) {
    let num = 0;
    if (tmp13) {
      num = 0;
      if (isMobileQuestDockRenderedBase) {
        num = closure_12 + PX_8;
      }
    }
    let sum = youBarTotalHeight + num + PX_8;
  } else {
    const _Math = Math;
    sum = Math.max(token, useSafeAreaInsetsDefault().bottom, voicePanelDockHeight);
  }
  let PX_12 = youBarHorizontalMargin;
  if (!tmp13) {
    PX_12 = nativeDefault.space.PX_12;
  }
  if ("channel-list" === placement) {
    width = drawerWidth;
  }
  const obj8 = { style: null, pointerEvents: "box-none", children: null };
  items = [tmp.slot, { width, bottom: sum, paddingHorizontal: PX_12 }];
  obj8.style = items;
  const obj9 = { style: tmp.card, accessibilityLabel: null, children: null };
  const intl = util.intl;
  obj9.accessibilityLabel = intl.string(_modDef4499.Jq7aLs);
  obj9.children = frameIds.map((frameId, index) => closure_1_13(ConnectedAppRow, { frameId, hasDivider: index > 0 }, frameId));
  obj8.children = state(timestampProducer, obj9);
  return state(timestampProducer, obj8);
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const asLaunched = fn(5580).asLaunched;
let closure_12 = fn(12297).QUEST_DOCK_COLLAPSED_HEIGHT;
const jsxProd = fn(21);
({ jsx: map1, jsxs: closure_14 } = jsxProd);
let c15 = 20;
const PX_8 = nativeDefault.space.PX_8;
const createStyles = fn(5398);
let obj = { slot: { position: "absolute", left: 0 }, card: null, row: null, rowDivider: null, appButton: null, appButtonPressed: null, iconFrame: null, iconImage: null, appName: null, actions: null };
const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj.card = { borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, overflow: "hidden" };
let obj3 = { borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, overflow: "hidden" };
obj.row = { height: 40, flexDirection: "row", alignItems: "center", paddingLeft: nativeDefault.space.PX_10, paddingRight: nativeDefault.space.PX_4, gap: nativeDefault.space.PX_4 };
let obj4 = { height: 40, flexDirection: "row", alignItems: "center", paddingLeft: nativeDefault.space.PX_10, paddingRight: nativeDefault.space.PX_4, gap: nativeDefault.space.PX_4 };
obj.rowDivider = { borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
let obj5 = { borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
obj.appButton = { flex: 1, minWidth: 0, height: 40, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.appButtonPressed = { opacity: 0.7 };
let size = { width: 20, height: 20, borderRadius: null, overflow: "hidden", flexShrink: 0 };
const useConjureProjectIcon = fn(11326);
size.borderRadius = useConjureProjectIcon.conjureProjectIconMetrics(20).radius;
obj.iconFrame = size;
obj.iconImage = { width: 20, height: 20 };
obj.appName = { flex: 1, minWidth: 0 };
obj.actions = { flexDirection: "row", alignItems: "center", flexShrink: 0 };
let closure_17 = createStyles.createStyles(obj);
let obj6 = { flex: 1, minWidth: 0, height: 40, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/ConjureConnectedAppsDock.tsx");

export default noop.memo(function ConjureConnectedAppsDock(activeChannelId) {
  ({ placement, isChannelOpen } = activeChannelId);
  if (isChannelOpen === undefined) {
    isChannelOpen = false;
  }
  const connectedConjureAppFrameIds = activeChannelId(12298).useConnectedConjureAppFrameIds();
  const obj = activeChannelId(12298);
  const tmp3 = useKeyboardIsOpenDefault({ includeCustomKeyboard: true });
  const tmp4 = useIsDockCoveredByActivityDefault();
  items = [QuestDockStore];
  activeChannelId = null;
  const stateFromStores = activeChannelId(504).useStateFromStores(items, () => isExpandedOnScreen.isExpandedOnScreen);
  if (isChannelOpen) {
    activeChannelId = activeChannelId.activeChannelId;
  }
  if (activeChannelId === StaticChannelRoute.CONJURE_PROJECT) {
    let items1 = [];
  } else {
    items1 = connectedConjureAppFrameIds;
    if (null != activeChannelId) {
      items1 = connectedConjureAppFrameIds.filter((item) => {
        const frame = FramesStore.getFrame(item);
        let tmp2 = null != frame;
        if (tmp2) {
          let tmp5 = frame.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
          if (tmp5) {
            tmp5 = getChannelIdForEmbeddedSurfaceDefault(frame.surface) === activeChannelId;
          }
          tmp2 = !tmp5;
        }
        return tmp2;
      });
    }
  }
  const obj2 = activeChannelId(504);
  let tmp7 = noop.useContext(MainTabsNavigatorPanelContextDefault).isNavigatorPanelsBesideChannelList === ("channel-list" === placement);
  if (tmp7) {
    tmp7 = items1.length > 0;
  }
  const obj3 = { style: absoluteFill.absoluteFill, pointerEvents: "box-none", collapsable: false, children: null };
  let tmp8Result = null;
  if (tmp2Result.useIsConjureConnectedAppsPanelEnabled(tmp7, "ConjureConnectedAppsDock")) {
    tmp8Result = null;
    if (!tmp3) {
      tmp8Result = null;
      if (!tmp4) {
        tmp8Result = null;
        if (!stateFromStores) {
          const obj4 = { placement, frameIds: items1, isChannelOpen };
          tmp8Result = closure_13(ConjureConnectedAppsDockContent, obj4);
        }
      }
    }
  }
  obj3.children = tmp8Result;
  return closure_13(closure_6, obj3);
});
export { useConnectedConjureAppsChatInset };
export function useConnectedConjureAppsDockHeight(arg0, bottom, id) {
  const token = useToken.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const tmp2 = useConnectedConjureAppsChatInset(id);
  let sum = arg0;
  if (tmp2 > 0) {
    const _Math = Math;
    sum = Math.max(token, bottom, arg0) + tmp2;
  }
  return sum;
}