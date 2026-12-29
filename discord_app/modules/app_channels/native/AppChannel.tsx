// discord_app/modules/app_channels/native/AppChannel.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AvatarUtilsDefault from "../../../utils/AvatarUtils.tsx";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import transitionToChannel from "../../routing/transitionToChannel.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import ApplicationActionCreators from "../../applications/ApplicationActionCreators.tsx";
import ConjurePreviewActionCreators from "../../conjure/preview/ConjurePreviewActionCreators.tsx";
import useActiveTheme from "../../client_themes/native/useActiveTheme.tsx";
import openChannelSecondaryViewChat from "openChannelSecondaryViewChat.tsx";
import ConjureAppIconTileDefault from "../../conjure/projects/native/ConjureAppIconTile.tsx";
import conjureDMAppChannel from "../../conjure/app_channel/conjureDMAppChannel.tsx";
import useChannelContentGate from "../../chat/native/useChannelContentGate.tsx";
import InsetFrame from "../../conjure/shared/native/InsetFrame.tsx";
import getInlineFramePresentationDefault from "../../frames/native/getInlineFramePresentation.tsx";
import FrameSurfaceState from "../../frames/native/FrameSurfaceState.tsx";
import useChannelAppFrameTeardownDefault from "../../frames/useChannelAppFrameTeardown.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function AppChannelMessage(arg0) {
  ({ description, heading } = arg0);
  const obj = { heading, description, descriptionColor: null };
  let str = "text-muted";
  if (tmp) {
    str = "text-default";
  }
  obj.descriptionColor = str;
  return metroImportDefault(FrameSurfaceState.FrameSurfaceExplanation, obj);
}
function AppChannelError() {
  const isCustomThemeActive = useActiveTheme.useIsCustomThemeActive();
  const intl = util.intl;
  const stringResult = intl.string(util.t.VquUff);
  const intl2 = util.intl;
  const stringResult1 = intl2.string(util.t["Sd9D/R"]);
  if (isCustomThemeActive) {
    const obj2 = { heading: stringResult, description: stringResult1, descriptionColor: "text-default" };
    let obj3 = obj2;
  } else {
    obj3 = { heading: stringResult, error: stringResult1 };
  }
  return metroImportDefault(FrameSurfaceState.FrameSurfaceExplanation, obj3);
}
function OpenAppChannel(applicationId) {
  applicationId = applicationId.applicationId;
  ({ channel, surface, headerVisible } = applicationId);
  if (headerVisible === undefined) {
    headerVisible = true;
  }
  let top;
  left = undefined;
  let num2;
  let id;
  const insets = headerVisible(top[13])().insets;
  top = insets.top;
  ({ bottom, left } = insets);
  const right = insets.right;
  const tmp3 = headerVisible(top[12])();
  const obj = applicationId(top[14]);
  const connectedConjureAppsDockHeight = obj.useConnectedConjureAppsDockHeight(
    applicationId(top[15]).useChannelDockHeight(),
    bottom,
    channel.id,
  );
  const tmp6 = closure_12(Math.max(tmp3, connectedConjureAppsDockHeight));
  let bound = bottom;
  if (channel.type === id.GUILD_APP) {
    const _Math = Math;
    bound = Math.max(0, bottom - PX_20);
  }
  num2 = 0;
  if (connectedConjureAppsDockHeight <= 0) {
    num2 = bound;
  }
  items = [top, num2, left, right, headerVisible];
  const memo = left.useMemo(() => {
    const rect = { top, bottom: num2, left, right };
    return getInlineFramePresentationDefault(rect, headerVisible);
  }, items);
  const obj2 = applicationId(top[15]);
  const obj3 = left;
  ({ frame, state } = headerVisible(top[17])({ applicationId, surface }));
  headerVisible(top[18])(applicationId, surface);
  const tmp11 = headerVisible(top[17])({ applicationId, surface });
  headerVisible(top[19])(state === applicationId(top[17]).FrameLifecycleState.Launched);
  const tmpResult = headerVisible(top[19]);
  let tmp16 = null;
  if (state === applicationId(top[17]).FrameLifecycleState.Launched) {
    tmp16 = applicationId;
  }
  headerVisible(top[20])(tmp16);
  const tmpResult3 = headerVisible(top[20]);
  let id1;
  const isConjureChannelCandidate = applicationId(top[21]).useIsConjureChannelCandidate(channel, "AppChannel");
  if (frame != null) {
    id1 = frame.id;
  }
  id = channel.id;
  const items1 = [id];
  const tmp4Result = applicationId(top[21]);
  const callback = obj3.useCallback((id) => {
    transitionToChannel.transitionToMessage(id, id.id);
  }, items1);
  if (applicationId(top[17]).FrameLifecycleState.Launched === state) {
    const obj4 = { frameId: frame.id, level: tmp4(tmp2[24]).FrameStackLevel.WithinAppContent, presentation: memo };
    const tmp34 = closure_7(tmp(tmp2[23]), obj4);
    let tmp32Result = null;
    if (tmp19Result) {
      let framedUpdateBar;
      if (tmp7) {
        framedUpdateBar = tmp6.framedUpdateBar;
      }
      const obj5 = {
        style: framedUpdateBar,
        onReload() {
          return ConjurePreviewActionCreators.reloadConjureAppFrames(applicationId, { refresh: true });
        },
      };
      tmp32Result = closure_7(tmp4(tmp2[25]).ConjureFrameUpdateBarContent, obj5);
    }
    const obj6 = { style: tmp6.container, children: null };
    if (tmp7) {
      const obj7 = { style: tmp6.frameStage, children: null };
      const items2 = [tmp32Result];
      const obj8 = { children: tmp34 };
      items2[1] = closure_7(tmp4(tmp2[7]).InsetFrameCard, obj8);
      obj7.children = items2;
      let tmp37Result = closure_8(tmp38, obj7);
    } else {
      const obj9 = { children: null };
      const items3 = [tmp34, tmp32Result];
      obj9.children = items3;
      tmp37Result = closure_8(closure_9, obj9);
    }
    const items4 = [tmp37Result];
    let tmp32Result2 = null;
    if (isConjureChannelCandidate) {
      const obj10 = { channelId: id, onOpenChat: callback };
      tmp32Result2 = closure_7(tmp(tmp2[27]), obj10);
    }
    items4[1] = tmp32Result2;
    obj6.children = items4;
    return closure_8(right, obj6);
  } else if (tmp4(tmp2[17]).FrameLifecycleState.RenderingElsewhere === state) {
    const obj11 = { description: null };
    const intl3 = tmp4(tmp2[11]).intl;
    obj11.description = intl3.string(tmp4(tmp2[11]).t["2KIDX+"]);
    return closure_7(AppChannelMessage, obj11);
  } else if (tmp4(tmp2[17]).FrameLifecycleState.NoApplication === state) {
    const obj12 = { description: null };
    const intl2 = tmp4(tmp2[11]).intl;
    obj12.description = intl2.string(tmp4(tmp2[11]).t.izggZO);
    return closure_7(AppChannelMessage, obj12);
  } else if (tmp4(tmp2[17]).FrameLifecycleState.DoesNotSupportSurface === state) {
    const obj13 = { description: null };
    const intl = tmp4(tmp2[11]).intl;
    obj13.description = intl.string(tmp4(tmp2[11]).t["iUWcU/"]);
    return closure_7(AppChannelMessage, obj13);
  } else if (tmp4(tmp2[17]).FrameLifecycleState.Error === state) {
    return closure_7(AppChannelError, {});
  } else {
    return closure_7(tmp4(tmp2[9]).FrameSurfaceLoading, {});
  }
  tmp19Result = num2(id1);
}
function ClosedAppChannel(arg0) {
  ({ applicationId, onLaunch } = arg0);
  const tmp = closure_11();
  const data = ApplicationActionCreators.useApplication(applicationId).data;
  let icon;
  if (data != null) {
    icon = data.icon;
  }
  if (null != icon) {
    const obj2 = { source: null, style: null };
    const tmp11 = FastImageDefault;
    ({ id: obj6.id, icon: obj6.icon } = data);
    obj2.source = AvatarUtilsDefault.getApplicationIconSource({ id: null, icon: null, size: 64 });
    obj2.style = tmp.icon;
    let tmp4Result = metroImportDefault(tmp11, obj2);
    const obj4 = { id: null, icon: null, size: 64 };
  } else {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    tmp4Result = null;
    if (null != conjureProjectId) {
      const obj7 = { style: tmp.icon, children: null };
      ({ id: obj3.applicationId, name: obj3.name } = data);
      obj7.children = metroImportDefault(ConjureAppIconTileDefault, { applicationId: null, name: null, size: 64 });
      tmp4Result = metroImportDefault(View, obj7);
      const obj8 = { applicationId: null, name: null, size: 64 };
    }
  }
  const obj14 = { icon: tmp4Result, heading: null, action: null };
  let name;
  if (data != null) {
    name = data.name;
  }
  obj14.heading = name;
  const obj15 = { text: null, onPress: null };
  const intl = util.intl;
  obj15.text = intl.string(util.t.PPYvuv);
  obj15.onPress = onLaunch;
  obj14.action = metroImportDefault(components_Button_Button.Button, obj15);
  return metroImportDefault(FrameSurfaceState.FrameSurfaceExplanation, obj14);
}
function AppChannel(isActive) {
  ({ applicationId, channel } = isActive);
  isActive = isActive.isActive;
  items = [,];
  ({ id: arr[0], guild_id: arr[1] } = channel);
  const memo = noop.useMemo(
    () => ({
      type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL,
      channelId: channel.id,
      guildId: channel.guild_id,
    }),
    items,
  );
  if (tmp3.isClosed) {
    const obj2 = { applicationId, onLaunch: tmp4 };
    let tmp5Result = closure_7(ClosedAppChannel, obj2);
  } else {
    const obj3 = {};
    const merged = Object.assign(isActive);
    obj3.surface = memo;
    tmp5Result = closure_7(OpenAppChannel, obj3);
  }
  return tmp5Result;
}
const View = fn(17).View;
let closure_5 = fn(19951).useConjureFrameUpdateAvailable;
const ChannelTypes = fn(1071).ChannelTypes;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const PX_20 = nativeDefault.space.PX_20;
let createStyles = fn(5398);
let obj2 = { icon: null };
let size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj2.icon = size;
let closure_11 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let closure_12 = createStyles.createStyles((paddingBottom) => {
  const obj = { container: { flex: 1, paddingBottom }, frameStage: null, framedUpdateBar: null };
  const obj3 = {};
  const merged = Object.assign(InsetFrame.insetFrameStage);
  obj3.paddingTop = nativeDefault.space.PX_0;
  obj3.paddingBottom = PX_20;
  obj3.gap = nativeDefault.space.PX_8;
  obj.frameStage = obj3;
  obj.framedUpdateBar = { position: "relative", borderRadius: nativeDefault.radii.lg };
  return obj;
});
size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannel.tsx");

export default function ConnectedAppChannel(channel) {
  channel = channel.channel;
  application_id = channel.application_id;
  if (application_id == null) {
    application_id = obj.useDMAppChannelApplicationId(channel);
  }
  useChannelAppFrameTeardownDefault(channel);
  obj = conjureDMAppChannel;
  const channelContentGate = useChannelContentGate.useChannelContentGate(channel.guild_id, channel);
  if (null != channelContentGate) {
    let result = useChannelContentGate.renderChannelContentGate(channelContentGate);
    const tmpResult2 = useChannelContentGate;
  } else if (null == application_id) {
    const obj2 = { heading: null, description: null };
    const intl = util.intl;
    obj2.heading = intl.string(util.t.tU5fiM);
    const intl2 = util.intl;
    obj2.description = intl2.string(util.t.E94mJf);
    result = metroImportDefault(AppChannelMessage, obj2);
  } else {
    const obj3 = { applicationId: application_id, channel, isActive: channel.isActive };
    result = metroImportDefault(AppChannel, obj3);
  }
  return result;
}
