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
import openChannelSecondaryViewChat from "openChannelSecondaryViewChat.tsx";
import ConjureAppIconTileDefault from "../../conjure/projects/native/ConjureAppIconTile.tsx";
import conjureDMAppChannel from "../../conjure/app_channel/conjureDMAppChannel.tsx";
import useChannelContentGate from "../../chat/native/useChannelContentGate.tsx";
import getInlineFramePresentationDefault from "../../frames/native/getInlineFramePresentation.tsx";
import FrameSurfaceState from "../../frames/native/FrameSurfaceState.tsx";
import useChannelAppFrameTeardownDefault from "../../frames/useChannelAppFrameTeardown.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function OpenAppChannel(applicationId) {
  applicationId = applicationId.applicationId;
  ({ channel, surface, headerVisible } = applicationId);
  if (headerVisible === undefined) {
    headerVisible = true;
  }
  let top;
  let id;
  const tmp3 = headerVisible(top[6])();
  const channelDockHeight = applicationId(top[7]).useChannelDockHeight();
  const obj = applicationId(top[7]);
  const insets = headerVisible(top[8])().insets;
  top = insets.top;
  const left = insets.left;
  const right = insets.right;
  let num = 0;
  if (channelDockHeight <= 0) {
    num = insets.bottom;
  }
  items = [top, num, left, right, headerVisible];
  const memo = left.useMemo(() => {
    const rect = { top, bottom: num, left, right };
    return getInlineFramePresentationDefault(rect, headerVisible);
  }, items);
  const obj2 = left;
  const tmp6 = closure_9(Math.max(tmp3, channelDockHeight));
  ({ frame, state } = headerVisible(top[10])({ applicationId, surface }));
  headerVisible(top[11])(applicationId, surface);
  const tmp8 = headerVisible(top[10])({ applicationId, surface });
  headerVisible(top[12])(state === applicationId(top[10]).FrameLifecycleState.Launched);
  const tmpResult = headerVisible(top[12]);
  let tmp13 = null;
  if (state === applicationId(top[10]).FrameLifecycleState.Launched) {
    tmp13 = applicationId;
  }
  headerVisible(top[13])(tmp13);
  const tmpResult3 = headerVisible(top[13]);
  let id1;
  const isConjureChannelCandidate = applicationId(top[14]).useIsConjureChannelCandidate(channel, "AppChannel");
  if (frame != null) {
    id1 = frame.id;
  }
  id = channel.id;
  const items1 = [id];
  const tmp4Result = applicationId(top[14]);
  const callback = obj2.useCallback((id) => {
    transitionToChannel.transitionToMessage(id, id.id);
  }, items1);
  if (applicationId(top[10]).FrameLifecycleState.Launched === state) {
    const obj3 = { style: tmp6.container, children: null };
    const obj4 = { frameId: frame.id, level: tmp4(tmp2[17]).FrameStackLevel.WithinAppContent, presentation: memo };
    const items2 = [id(tmp(tmp2[16]), obj4), ,];
    let tmp27Result = null;
    if (tmp16Result) {
      const obj5 = {
        onReload() {
          return ConjurePreviewActionCreators.reloadConjureAppFrames(applicationId, { refresh: true });
        },
      };
      tmp27Result = tmp27(tmp4(tmp2[18]).ConjureFrameUpdateBarContent, obj5);
    }
    items2[1] = tmp27Result;
    let tmp27Result2 = null;
    if (isConjureChannelCandidate) {
      const obj6 = { channelId: id, onOpenChat: callback };
      tmp27Result2 = tmp27(tmp(tmp2[20]), obj6);
    }
    items2[2] = tmp27Result2;
    obj3.children = items2;
    return closure_7(right, obj3);
  } else if (tmp4(tmp2[10]).FrameLifecycleState.RenderingElsewhere === state) {
    const obj7 = { description: null };
    const intl5 = tmp4(tmp2[22]).intl;
    obj7.description = intl5.string(tmp4(tmp2[22]).t["2KIDX+"]);
    return id(tmp4(tmp2[21]).FrameSurfaceExplanation, obj7);
  } else if (tmp4(tmp2[10]).FrameLifecycleState.NoApplication === state) {
    const obj8 = { description: null };
    const intl4 = tmp4(tmp2[22]).intl;
    obj8.description = intl4.string(tmp4(tmp2[22]).t.izggZO);
    return id(tmp4(tmp2[21]).FrameSurfaceExplanation, obj8);
  } else if (tmp4(tmp2[10]).FrameLifecycleState.DoesNotSupportSurface === state) {
    const obj9 = { description: null };
    const intl3 = tmp4(tmp2[22]).intl;
    obj9.description = intl3.string(tmp4(tmp2[22]).t["iUWcU/"]);
    return id(tmp4(tmp2[21]).FrameSurfaceExplanation, obj9);
  } else if (tmp4(tmp2[10]).FrameLifecycleState.Error === state) {
    const obj10 = { heading: null, error: null };
    const intl = tmp4(tmp2[22]).intl;
    obj10.heading = intl.string(tmp4(tmp2[22]).t.VquUff);
    const intl2 = tmp4(tmp2[22]).intl;
    obj10.error = intl2.string(tmp4(tmp2[22]).t["Sd9D/R"]);
    return id(tmp4(tmp2[21]).FrameSurfaceExplanation, obj10);
  } else {
    return id(tmp4(tmp2[21]).FrameSurfaceLoading, {});
  }
  tmp16Result = num(id1);
}
function ClosedAppChannel(arg0) {
  ({ applicationId, onLaunch } = arg0);
  const tmp = closure_8();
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
    let tmp4Result = timestampProducer(tmp11, obj2);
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
      obj7.children = timestampProducer(ConjureAppIconTileDefault, { applicationId: null, name: null, size: 64 });
      tmp4Result = timestampProducer(View, obj7);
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
  obj14.action = timestampProducer(components_Button_Button.Button, obj15);
  return timestampProducer(FrameSurfaceState.FrameSurfaceExplanation, obj14);
}
function AppChannel(arg0) {
  ({ applicationId, channel } = arg0);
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
  if (tmp2.isClosed) {
    const obj2 = { applicationId, onLaunch: tmp3 };
    let tmp4Result = closure_6(ClosedAppChannel, obj2);
  } else {
    const obj3 = {};
    const merged = Object.assign(arg0);
    obj3.surface = memo;
    tmp4Result = closure_6(OpenAppChannel, obj3);
  }
  return tmp4Result;
}
const View = fn(17).View;
let closure_5 = fn(19699).useConjureFrameUpdateAvailable;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
let createStyles = fn(5310);
let obj2 = { icon: null };
let size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj2.icon = size;
let closure_8 = createStyles.createStyles(obj2);
createStyles = fn(5310);
let closure_9 = createStyles.createStyles((paddingBottom) => {
  const obj = { container: { flex: 1, paddingBottom } };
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
    result = timestampProducer(FrameSurfaceState.FrameSurfaceExplanation, obj2);
  } else {
    const obj3 = { applicationId: application_id, channel };
    result = timestampProducer(AppChannel, obj3);
  }
  return result;
}
