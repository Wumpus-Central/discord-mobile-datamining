// discord_app/modules/voice_panel/native/controls/VoicePanelVoiceControls.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import MetaQuestUtils from "../../../device/MetaQuestUtils.android.tsx";
import UserSettings from "../../../user_settings/UserSettings.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import LegacyBaseButton from "../../../../../_runtime/07024_LegacyBaseButton.js";
import StageChannelUnifiedCallExperiment from "../../../stage_channels/StageChannelUnifiedCallExperiment.tsx";
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import getEmbeddedActivityLaunchability from "../../../activities/utils/getEmbeddedActivityLaunchability.tsx";
import useIsVoiceChannelFullDefault from "../../../voice_calls/useIsVoiceChannelFull.tsx";
import MobileAudioOutputExperimentDefault from "../../../media_engine/MobileAudioOutputExperiment.tsx";
import UserSettingsVoiceProcessing from "../../../user_settings/voice/native/UserSettingsVoiceProcessing.tsx";
import useSelectedActiveStreamDefault from "../../../video_calls/native/useSelectedActiveStream.tsx";
import useCanInviteMembers from "../hooks/useCanInviteMembers.tsx";
import MobileGoLiveEntrypointExperiment from "../../../go_live/MobileGoLiveEntrypointExperiment.tsx";
import useShowConnectedControlsDefault from "useShowConnectedControls.tsx";
import VoicePanelVoiceControlsButtons from "VoicePanelVoiceControlsButtons.tsx";
import StreamVolumeMovedNoticeDefault from "../stream_volume_moved/StreamVolumeMovedNotice.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import 01659__ from "../../../../../_runtime/metro/01659__.js";

const require = globalThis.__r;
const MobileGoLiveEntrypointExperimentDefault = MobileGoLiveEntrypointExperiment;

require = fn;
function NOOP() {

}
const CONTROLS_DRAWER_HEADER_EXPANDED_SIZE = fn(11682).CONTROLS_DRAWER_HEADER_EXPANDED_SIZE;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6, Fragment: metroImportDefault } = jsxProd);
const createStyles = fn(5244);
let obj = { scrollView: { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 }, scrollViewScreenReader: null, blurRegion: null };
let obj3 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 };
obj.scrollViewScreenReader = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16, marginTop: CONTROLS_DRAWER_HEADER_EXPANDED_SIZE };
obj.blurRegion = { height: CONTROLS_DRAWER_HEADER_EXPANDED_SIZE };
let closure_8 = createStyles.createStyles(obj);
let closure_9 = module_1659.createAnimatedComponent(fn(17).ScrollView);
let closure_10 = noop.memo(function ListItems(arg0) {
  ({ channel, openTab } = arg0);
  const channelId = noop.useContext(VoicePanelStateContextDefault).channelId;
  const tmp3 = useShowConnectedControlsDefault(channelId);
  const embeddedActivityLaunchability = getEmbeddedActivityLaunchability.useEmbeddedActivityLaunchability(channelId);
  const DeveloperMode = UserSettings.DeveloperMode;
  const setting = DeveloperMode.useSetting();
  const treatment = MobileGoLiveEntrypointExperimentDefault.useConfig({ location: "VoicePanelVoiceControls" }).treatment;
  const tmp7 = useSelectedActiveStreamDefault(channel);
  const obj3 = MobileAudioOutputExperimentDefault;
  const isStageUnifiedCall = StageChannelUnifiedCallExperiment.useIsStageUnifiedCall(channel, "VoicePanelVoiceControls");
  const canInviteMembers = useCanInviteMembers.useCanInviteMembers(channel.id);
  let tmp12 = tmp3;
  if (tmp3) {
    tmp12 = isStageUnifiedCall;
  }
  if (tmp12) {
    const obj6 = { channel, openTab };
    tmp12 = hasOwnProperty(VoicePanelVoiceControlsButtons.StageButtons, obj6);
  }
  items = [tmp12, , , , , , , ];
  let tmp14 = tmp3;
  if (tmp3) {
    tmp14 = !isStageUnifiedCall;
  }
  if (!tmp14) {
    items[1] = tmp14;
    let tmp18 = !isStageUnifiedCall;
    if (!isStageUnifiedCall) {
      const obj7 = { channel, connected: tmp3 };
      tmp18 = hasOwnProperty(VoicePanelVoiceControlsButtons.GameConsoles, obj7);
    }
    items[2] = tmp18;
    if (obj3.useConfig({ location: "VoicePanelVoiceControls" }).nonContextualStreamOutputPresent) {
      let StreamVolumeItem = VoicePanelVoiceControlsButtons.StreamVolumeItem;
    } else {
      StreamVolumeItem = StreamVolumeMovedNoticeDefault;
    }
    items[3] = hasOwnProperty(StreamVolumeItem, {});
    const obj8 = { title: null, hasIcons: true, children: null };
    const intl = util.intl;
    obj8.title = intl.string(util.t.dsXapM);
    const items1 = [hasOwnProperty(VoicePanelVoiceControlsButtons.DeafenSwitch, {}), , , , ];
    const obj9 = { channel, connected: tmp3 };
    items1[1] = hasOwnProperty(VoicePanelVoiceControlsButtons.AudioRouteButton, obj9);
    let tmp20Result = !isStageUnifiedCall;
    if (!isStageUnifiedCall) {
      const obj10 = { channelId };
      tmp20Result = hasOwnProperty(VoicePanelVoiceControlsButtons.HideNonVideoParticipants, obj10);
    }
    items1[2] = tmp20Result;
    items1[3] = hasOwnProperty(VoicePanelVoiceControlsButtons.HideSelfVideo, {});
    let tmp20Result3 = tmp3;
    if (tmp3) {
      tmp20Result3 = canInviteMembers;
    }
    if (tmp20Result3) {
      tmp20Result3 = !tmp10;
    }
    if (tmp20Result3) {
      const obj11 = { channel, connected: tmp3 };
      tmp20Result3 = hasOwnProperty(VoicePanelVoiceControlsButtons.InviteButton, obj11);
    }
    items1[4] = tmp20Result3;
    obj8.children = items1;
    items[4] = timestampProducer(TableRowGroup.TableRowGroup, obj8);
    items[5] = hasOwnProperty(UserSettingsVoiceProcessing.VoiceProcessingOptions, {});
    const obj12 = { guildId: channel.guild_id };
    const items2 = [hasOwnProperty(VoicePanelVoiceControlsButtons.VoiceSettingsButton, obj12), ];
    let tmp20Result4 = null != tmp7;
    if (tmp20Result4) {
      const obj13 = { stream: tmp7 };
      tmp20Result4 = hasOwnProperty(VoicePanelVoiceControlsButtons.ReportStreamIssueButton, obj13);
    }
    const obj14 = { hasIcons: true, children: null };
    items2[1] = tmp20Result4;
    obj14.children = items2;
    items[6] = timestampProducer(TableRowGroup.TableRowGroup, obj14);
    let tmp11Result = null;
    if (tmp3) {
      tmp11Result = null;
      if (setting) {
        tmp11Result = null;
        if (embeddedActivityLaunchability === getEmbeddedActivityLaunchability.EmbeddedActivityLaunchability.CAN_LAUNCH) {
          const obj15 = { title: null, hasIcons: true, children: null };
          const intl2 = util.intl;
          obj15.title = intl2.string(util.t.J6rqB7);
          const items3 = [hasOwnProperty(VoicePanelVoiceControlsButtons.LeaveActivitiesButton, {}), hasOwnProperty(VoicePanelVoiceControlsButtons.ShareActivityLogsButton, {}), hasOwnProperty(VoicePanelVoiceControlsButtons.ToggleShowActivitiesDebugOverlay, {})];
          obj15.children = items3;
          tmp11Result = timestampProducer(TableRowGroup.TableRowGroup, obj15);
        }
      }
    }
    const obj16 = { spacing: 24, children: null };
    items[7] = tmp11Result;
    obj16.children = items;
    return timestampProducer(Stack_Stack.Stack, obj16);
  } else {
    const obj17 = { openTab };
    const items4 = [hasOwnProperty(VoicePanelVoiceControlsButtons.ActivitiesButton, obj17), ];
    if (MobileGoLiveEntrypointExperiment.MobileGoLiveEntrypointTreatment.SCREENSHARE_REPLACES_CHAT === treatment) {
      const obj18 = { openTab };
      let tmp15Result = hasOwnProperty(VoicePanelVoiceControlsButtons.ChatButton, obj18);
      const obj19 = { hasIcons: true, children: null };
      items4[1] = tmp15Result;
      obj19.children = items4;
      timestampProducer(TableRowGroup.TableRowGroup, obj19);
    } else if (MobileGoLiveEntrypointExperiment.MobileGoLiveEntrypointTreatment.SCREENSHARE_REPLACES_SOUNDBOARD !== treatment) {
      const obj20 = { channel };
      tmp15Result = hasOwnProperty(VoicePanelVoiceControlsButtons.ScreenshareButton, obj20);
    }
    const obj21 = { channel };
    tmp15Result = hasOwnProperty(VoicePanelVoiceControlsButtons.SoundboardButton, obj21);
  }
  tmp10 = useIsVoiceChannelFullDefault(channel);
});
const scrollIndicatorInsets = { top: CONTROLS_DRAWER_HEADER_EXPANDED_SIZE };
let closure_13 = { code: "(function VoicePanelVoiceControlsTsx1({offset:offset}){let[isScrolled]=this.__closure;isScrolled.set(offset>0);})" };
let obj4 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16, marginTop: CONTROLS_DRAWER_HEADER_EXPANDED_SIZE };
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/controls/VoicePanelVoiceControls.tsx");

export default noop.memo(function VoicePanelVoiceControls(isVisible) {
  isVisible = isVisible.isVisible;
  _require = isVisible;
  let channelId;
  let gestureRef;
  let scrollerRef;
  const tmp = closure_8();
  channelId = scrollerRef.useContext(channelId(gestureRef[8])).channelId;
  items = [ChannelStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  let obj2 = require("initialize");
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(false);
  const items1 = [closure_13, sharedValue];
  _require = undefined;
  [tmp7, tmp8] = items1;
  class VoicePanelVoiceControlsTsx1 {
    constructor(arg0) {
      result = closure_0.set(isVisible.offset > 0);
      return;
    }
  }
  const items2 = [tmp8];
  VoicePanelVoiceControlsTsx1.__closure = items2;
  VoicePanelVoiceControlsTsx1.__workletHash = 4252778421250;
  VoicePanelVoiceControlsTsx1.__initData = tmp7;
  const items3 = [sharedValue];
  const callback = scrollerRef.useCallback(VoicePanelVoiceControlsTsx1, items3);
  const obj3 = require("../../../../../_runtime/metro/01659__.js");
  const animatedScrollLock = require("useAnimatedScrollLock").useAnimatedScrollLock({ onScrollHandlerWorkletized: callback });
  gestureRef = animatedScrollLock.gestureRef;
  scrollerRef = animatedScrollLock.scrollerRef;
  ({ onScroll, animatedProps } = animatedScrollLock);
  const tmp4Result = require("useAnimatedScrollLock");
  const isScreenReaderEnabled = require("useIsScreenReaderEnabled").useIsScreenReaderEnabled();
  const items4 = [isVisible, scrollerRef];
  const effect = obj.useEffect(() => {
    if (c0) {
      const current = scrollerRef.current;
      if (current != null) {
        current.scrollTo({ x: 0, y: 0, animated: false });
      }
    }
  }, items4);
  const items5 = [gestureRef];
  const memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const NativeResult = Gesture.Native();
    return NativeResult.enabled(!MetaQuestUtils.isMetaQuest()).simultaneousWithExternalGesture(gestureRef);
  }, items5);
  const obj4 = { gesture: memo, children: null };
  const obj5 = { style: isScreenReaderEnabled ? tmp.scrollViewScreenReader : tmp.scrollView, ref: scrollerRef, onScroll, animatedProps, onMomentumScrollEnd: NOOP, scrollEventThrottle: 8.333333333333334, scrollIndicatorInsets, children: null };
  let tmp16Result = !isScreenReaderEnabled;
  if (!isScreenReaderEnabled) {
    const obj6 = { style: tmp.blurRegion };
    tmp16Result = closure_5(tmp2(tmp3[29]), obj6);
  }
  const items6 = [tmp16Result, , ];
  let tmp16Result3 = null != stateFromStores;
  if (tmp16Result3) {
    const obj7 = { channel: stateFromStores, openTab: isVisible.openTab };
    tmp16Result3 = closure_5(closure_10, obj7);
  }
  items6[1] = tmp16Result3;
  items6[2] = closure_5(require("common/SafeAreaView").SafeAreaPaddingView, { bottom: true });
  obj5.children = items6;
  obj4.children = closure_6(closure_9, obj5);
  const children = [closure_5(require("LegacyBaseButton").GestureDetector, obj4), ];
  let tmp16Result4 = !isScreenReaderEnabled;
  if (!isScreenReaderEnabled) {
    const obj8 = { shown: sharedValue, style: tmp.blurRegion };
    tmp16Result4 = closure_5(tmp2(tmp3[31]), obj8);
  }
  children[1] = tmp16Result4;
  return closure_6(closure_7, { children });
});