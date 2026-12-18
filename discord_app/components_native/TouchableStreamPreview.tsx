// discord_app/components_native/TouchableStreamPreview.tsx
import nativeDefault from "../../discord_common/js/packages/tokens/native.tsx";
import components_Button_Button from "../design/components/Button/native/Button.native.tsx";
import ChannelRTCActionCreatorsDefault from "../actions/ChannelRTCActionCreators.tsx";
import StreamKeyUtils from "../modules/go_live/utils/StreamKeyUtils.tsx";
import SelectedChannelActionCreatorsDefault from "../actions/SelectedChannelActionCreators.tsx";
import StreamActionCreators from "../actions/StreamActionCreators.tsx";
import transitionToStreamDefault from "../modules/go_live/utils/transitionToStream.native.tsx";
import ExperimentalJoinStreamAbstractUI from "../design/components/mana-assets/native/generated/ExperimentalJoinStreamAbstractUI.native.tsx";
import noop from "../../_runtime/metro/00019__.js";
import GameConsoleStore from "../modules/game_console/GameConsoleStore.tsx";
import ApplicationStreamingStore from "../stores/ApplicationStreamingStore.tsx";
import AuthenticationStore from "../stores/AuthenticationStore.tsx";
import ChannelStore from "../stores/ChannelStore.tsx";
import GuildStore from "../stores/GuildStore.tsx";
import PermissionStore from "../stores/PermissionStore.tsx";
import VoiceStateStore from "../stores/VoiceStateStore.tsx";

const require = globalThis.__r;

require = fn;
function JoinStreamIllustration() {
  return (
    <React4 style={closure_14().illustration}>
      {jsx(ExperimentalJoinStreamAbstractUI.ExperimentalJoinStreamAbstractUI, {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
      })}
    </React4>
  );
}
function renderIllustratedFallback(arg0) {
  let tmp = null;
  if (!arg0) {
    tmp = <JoinStreamIllustration />;
  }
  return tmp;
}
function StreamPreviewContainer(illustrated) {
  ({ style, disableTransition } = illustrated);
  let flag = illustrated.illustrated;
  if (flag === undefined) {
    flag = false;
  }
  const stream = illustrated.stream;
  const channel = illustrated.channel;
  let stringResult3;
  c6 = undefined;
  let onPress;
  const tmp = closure_14();
  closure_4 = tmp;
  let obj = disableTransition(stream[15]);
  const isChannelFullResult = disableTransition(stream[15]).isChannelFull(channel, VoiceStateStore, GuildStore);
  items = [stringResult3];
  const stateFromStores = disableTransition(stream[16]).useStateFromStores(
    items,
    () => null != stringResult3.getRemoteSessionId(),
  );
  let obj2 = disableTransition(stream[16]);
  const items1 = [PermissionStore];
  const stateFromStores1 = disableTransition(stream[16]).useStateFromStores(
    items1,
    () => !PermissionStore.can(Permissions.CONNECT, channel),
  );
  const obj3 = disableTransition(stream[16]);
  const items2 = [VoiceStateStore];
  let stateFromStores2 = disableTransition(stream[16]).useStateFromStores(items2, () =>
    VoiceStateStore.isInChannel(channel.id),
  );
  const obj4 = disableTransition(stream[16]);
  const items3 = [c6, onPress];
  const items4 = [channel.id, stream.ownerId];
  const stateFromStores3 = disableTransition(stream[16]).useStateFromStores(
    items3,
    () => {
      let isSelfStreamHiddenResult = stream.ownerId === AuthenticationStore.getId();
      if (isSelfStreamHiddenResult) {
        isSelfStreamHiddenResult = ApplicationStreamingStore.isSelfStreamHidden(channel.id);
      }
      return isSelfStreamHiddenResult;
    },
    items4,
  );
  const intl = disableTransition(stream[17]).intl;
  let stringResult = intl.string(disableTransition(stream[17]).t["7Xq/nV"]);
  stringResult3 = stringResult;
  c6 = false;
  if (stateFromStores) {
    const intl4 = disableTransition(tmp3[17]).intl;
    const stringResult1 = intl4.string(disableTransition(tmp3[17]).t.gcnYT2);
    stringResult3 = stringResult1;
    c6 = true;
    let flag2 = true;
    let tmp10 = stringResult1;
  } else {
    if (!stateFromStores2) {
      stateFromStores2 = stateFromStores3;
    }
    flag2 = false;
    tmp10 = stringResult;
    if (!stateFromStores2) {
      if (isChannelFullResult) {
        const intl3 = disableTransition(tmp3[17]).intl;
        const stringResult2 = intl3.string(disableTransition(tmp3[17]).t.rZfiNq);
        stringResult3 = stringResult2;
        c6 = true;
        let flag3 = true;
        stringResult = stringResult2;
      } else {
        flag3 = false;
        if (stateFromStores1) {
          const intl2 = disableTransition(tmp3[17]).intl;
          stringResult3 = intl2.string(disableTransition(tmp3[17]).t.TVBCKZ);
          c6 = true;
          flag3 = true;
          stringResult = stringResult3;
        }
      }
      flag2 = flag3;
      tmp10 = stringResult;
    }
  }
  const items5 = [stream, disableTransition, onPress];
  onPress = channel.useCallback(() => {
    const voiceChannel = SelectedChannelActionCreatorsDefault.selectVoiceChannel(stream.channelId);
    StreamActionCreators.watchStream(stream);
    if (disableTransition) {
      const result = ChannelRTCActionCreatorsDefault.rebuildRTCActiveChannels();
      const tmpResult = ChannelRTCActionCreatorsDefault;
    } else {
      transitionToStreamDefault(stream);
    }
    const tmpResult2 = ChannelRTCActionCreatorsDefault;
    const participant = tmpResult2.selectParticipant(stream.channelId, StreamKeyUtils.encodeStreamKey(stream));
    if (onPress != null) {
      onPress();
    }
    const tmp5Result = StreamKeyUtils;
  }, items5);
  onPress(stream[23])(() => {
    if (channel.isGuildStageVoice()) {
      StreamActionCreators.watchStream(stream, { noFocus: true });
    }
  });
  const obj5 = disableTransition(stream[16]);
  if (flag) {
    const obj6 = {
      stream,
      ctaText: tmp10,
      style: null,
      onPress: null,
      disabled: null,
      renderFallback: null,
      children: null,
    };
    const items6 = [tmp.touchable, style];
    obj6.style = items6;
    obj6.onPress = onPress;
    obj6.disabled = flag2;
    obj6.renderFallback = renderIllustratedFallback;
    obj6.children = function children(arg0) {
      const obj = {
        style: arg0 ? closure_4.illustratedCtaWrapper : closure_4.ctaWrapper,
        children: jsx(components_Button_Button.Button, {
          variant: "active",
          text: stringResult3,
          disabled,
          onPress,
          accessibilityRole: "none",
        }),
      };
      return (
        <React4 style={arg0 ? closure_4.illustratedCtaWrapper : closure_4.ctaWrapper}>
          {jsx(components_Button_Button.Button, {
            variant: "active",
            text: stringResult3,
            disabled,
            onPress,
            accessibilityRole: "none",
          })}
        </React4>
      );
    };
    let obj7 = obj6;
  } else {
    obj7 = { stream, ctaText: tmp10, style: null, onPress: null, disabled: null, children: null };
    const items7 = [tmp.touchable, style];
    obj7.style = items7;
    obj7.onPress = onPress;
    obj7.disabled = flag2;
    const obj8 = { style: tmp.ctaWrapper, children: null };
    const obj9 = { style: tmp.ctaBackground, children: null };
    const obj10 = { style: tmp.ctaText, variant: "body-md/semibold", color: "text-overlay-light", children: tmp10 };
    obj9.children = jsx(disableTransition(tmp3[26]).Text, {
      style: tmp.ctaText,
      variant: "body-md/semibold",
      color: "text-overlay-light",
      children: tmp10,
    });
    obj8.children = <closure_4 style={tmp.ctaBackground}>{null}</closure_4>;
    obj7.children = <closure_4 style={tmp.ctaWrapper}>{null}</closure_4>;
  }
  return jsx(onPress(stream[24]), obj7);
}
get_ActivityIndicator = fn(17);
({ StyleSheet, View: closure_4 } = get_ActivityIndicator);
const Permissions = fn(1071).Permissions;
const jsx = fn(21).jsx;
const createStyles = fn(5327);
let obj2 = {
  touchable: { borderRadius: 5, overflow: "hidden" },
  ctaWrapper: null,
  ctaBackground: null,
  ctaText: null,
  illustratedCtaWrapper: null,
  illustration: null,
};
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.alignItems = "center";
obj3.justifyContent = "center";
const ColorUtils = fn(5324);
obj3.backgroundColor = ColorUtils.hexWithOpacity(nativeDefault.unsafe_rawColors.PRIMARY_700, 0.7);
obj2.ctaWrapper = obj3;
obj2.ctaBackground = {
  height: 40,
  paddingHorizontal: 16,
  borderRadius: 20,
  backgroundColor: nativeDefault.unsafe_rawColors.PRIMARY_500,
  justifyContent: "center",
  alignItems: "center",
};
obj2.ctaText = { lineHeight: 20 };
let obj6 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj6.alignItems = "center";
obj6.justifyContent = "center";
obj2.illustratedCtaWrapper = obj6;
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj2.illustration = {};
let closure_14 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("components_native/TouchableStreamPreview.tsx");

export default function VoiceChannelSettingsStreamPreview(arg0) {
  _require = arg0;
  items = [ApplicationStreamingStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () =>
    ApplicationStreamingStore.getStreamForUser(closure_0.userId, closure_0.guildId),
  );
  const obj = require("initialize");
  const items1 = [ChannelStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => {
    let channel = null;
    if (null != stateFromStores) {
      channel = ChannelStore.getChannel(tmp.channelId);
    }
    return channel;
  });
  let tmp3 = null;
  if (null != stateFromStores) {
    tmp3 = null;
    if (null != stateFromStores1) {
      const obj3 = {};
      const merged = Object.assign(arg0);
      obj3.stream = stateFromStores;
      obj3.channel = stateFromStores1;
      tmp3 = <StreamPreviewContainer />;
    }
  }
  return tmp3;
}
