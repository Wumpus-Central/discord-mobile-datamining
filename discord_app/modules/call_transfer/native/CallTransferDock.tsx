// discord_app/modules/call_transfer/native/CallTransferDock.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef3529 from "../CallTransfer.messages.js";
import AccessibilityAnnouncer2 from "../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import useToken from "../../../design/tokens/native/useToken.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import useDockBoxShadowDefault from "../../voice_panel/native/dock/useDockBoxShadow.tsx";
import _modDef18712 from "../../../../_runtime/metro/18712__.js";
import _modDef18713 from "../../../../_runtime/metro/18713__.js";
import _modDef18714 from "../../../../_runtime/metro/18714__.js";
import _modDef18715 from "../../../../_runtime/metro/18715__.js";
import useGuardedVoiceJoinDefault from "../../voice_panel/native/hooks/useGuardedVoiceJoin.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import VoicePanelStore from "../../voice_panel/VoicePanelStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";

const require = globalThis.__r;

require = fn;
function useCallTransferStatus(channelId) {
  _require = channelId;
  const dockedSessionId = require("CallTransferDockedCall").useDockedSessionId(channelId);
  obj = require("CallTransferDockedCall");
  items = [RTCConnectionStore];
  const items1 = [channelId];
  let stateFromStores = require("initialize").useStateFromStores(
    items,
    () => RTCConnectionStore.getChannelId() === closure_0,
    items1,
  );
  const tmp5 = first2(noop.useState({ connected: stateFromStores, remoteSessionId: dockedSessionId }), 2);
  const first = tmp5[0];
  const tmp7 = first2(noop.useState(false), 2);
  const first1 = tmp7[0];
  dependencyMap = tmp9;
  const tmp10 = first2(noop.useState(null), 2);
  first2 = tmp10[0];
  noop = tmp12;
  const obj2 = require("initialize");
  const transferDevice = require("CallTransferDevices").useTransferDevice(dockedSessionId);
  ({ name, glyph } = transferDevice);
  if (!tmp14) {
    const obj5 = { connected: stateFromStores, remoteSessionId: dockedSessionId };
    tmp5[1](obj5);
    if (tmp16) {
      tmp9(true);
    }
    if (stateFromStores) {
      if (null != first.remoteSessionId) {
        const obj6 = { text: null, glyph: "phone" };
        const intl2 = tmp(1113).intl;
        obj6.text = intl2.string(first1(3529).tiCyVr);
        tmp12(obj6);
      }
    }
    if (null == dockedSessionId) {
      if (!stateFromStores) {
        stateFromStores = null != dockedSessionId;
      }
      if (!stateFromStores) {
        tmp12(null);
      }
    } else {
      const obj7 = { text: null, glyph: null };
      const intl = tmp(1113).intl;
      const obj8 = { deviceName: name };
      obj7.text = intl.formatToPlainString(first1(3529).dEp6yI, obj8);
      obj7.glyph = glyph;
      tmp12(obj7);
    }
    tmp16 = first.connected && !stateFromStores;
  }
  const items2 = [first1];
  const effect = obj3.useEffect(() => {
    if (first1) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_2(false), 2000);
      return () => clearTimeout(closure_0);
    }
  }, items2);
  const items3 = [first2];
  const effect1 = obj3.useEffect(() => {
    if (null != first2) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_4(null), 3500);
      return () => clearTimeout(closure_0);
    }
  }, items3);
  if (null != first2) {
    const obj9 = {};
    const merged = Object.assign(first2);
    obj9.moment = true;
    let tmp25 = obj9;
  } else {
    tmp25 = null;
    if (null != dockedSessionId) {
      const obj10 = { text: null, glyph: null, moment: false };
      const intl3 = tmp(1113).intl;
      const obj11 = { deviceName: name };
      obj10.text = intl3.formatToPlainString(first1(3529).TeD6sn, obj11);
      obj10.glyph = glyph;
      tmp25 = obj10;
    }
  }
  return tmp25;
}
const View = fn(17).View;
const VoicePanelDockConstants = fn(11645);
({ DOCK_TILE_SIZE, DOCK_TILE_RADIUS } = VoicePanelDockConstants);
const jsx = fn(21).jsx;
let obj = { browser: _modDef18712, computer: _modDef18713, laptop: _modDef18714, phone: _modDef18715 };
const createStyles = fn(5204);
let obj3 = { tile: null, glyph: null, button: null };
let size = {
  width: DOCK_TILE_SIZE,
  height: DOCK_TILE_SIZE,
  borderRadius: DOCK_TILE_RADIUS,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
};
obj3.tile = size;
const size1 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16 };
obj3.glyph = size1;
obj3.button = { borderRadius: nativeDefault.modules.button.BORDER_RADIUS };
let closure_10 = createStyles.createStyles(obj3);
size = fn(2);
let result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferDock.tsx");

export function useCallTransferPanel() {
  stateFromStores = stateFromStores(stateFromStores[13]).useStateFromStores(stateFromStores(stateFromStores[14])
    .DOCK_STORES, () => {
    const dockCandidate = stateFromStores(stateFromStores[14]).getDockCandidate();
    let channelId;
    if (dockCandidate != null) {
      channelId = dockCandidate.channelId;
    }
    if (channelId == null) {
      channelId = null;
    }
    return channelId;
  }, []);
  const tmp2 = VoicePanelStore((channels) => {
    let str = "none";
    let str2 = "none";
    if (null != stateFromStores) {
      channels = channels.channels;
      let str3 = "open";
      if (!channels.has(tmp)) {
        if (channels.channels.size > 0) {
          str = "other";
        }
        str3 = str;
      }
      str2 = str3;
    }
    return str2;
  });
  closure_1 = tmp2;
  const CallTransferExperiment = stateFromStores(stateFromStores[15]).CallTransferExperiment;
  let autoTrackExposure = null != stateFromStores;
  if (autoTrackExposure) {
    autoTrackExposure = "other" !== tmp2;
  }
  let tmp4 = null;
  if (CallTransferExperiment.useConfig({ location: "CallTransferPanel" }, { autoTrackExposure }).enabled) {
    tmp4 = stateFromStores;
  }
  stateFromStores = tmp4;
  noop.useRef(null);
  items = [tmp4];
  const effect = noop.useEffect(() => {
    const current = ref.current;
    if (null != current) {
      if (current !== stateFromStores) {
        tmp.current = null;
        if (RTCConnectionStore.getChannelId() !== current) {
          state = VoicePanelStore.getState();
          state.setChannelPanelPIP(current, false);
          state.closeChannel(current);
        }
      }
    }
  }, items);
  const items1 = [tmp4, tmp2];
  const effect1 = noop.useEffect(() => {
    if (null != stateFromStores) {
      closure_3.current = stateFromStores;
      if ("none" === closure_1) {
        state = VoicePanelStore.getState();
        state.setChannelPanelPIP(stateFromStores, true);
        state.openChannel(stateFromStores);
      }
    }
  }, items1);
}
export { useCallTransferStatus };
export function CallTransferAnnouncer(channelId) {
  c0 = undefined;
  const tmp = useCallTransferStatus(channelId.channelId);
  let moment;
  if (tmp != null) {
    moment = tmp.moment;
  }
  let text = null;
  if (true === moment) {
    text = tmp.text;
  }
  c0 = text;
  items = [text];
  const effect = noop.useEffect(() => {
    if (null != c0) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(tmp);
    }
  }, items);
  return null;
}
export function TransferTile(arg0) {
  const tmp = closure_10();
  obj = useToken;
  const obj2 = { style: tmp.tile, accessible: false, importantForAccessibility: "no-hide-descendants", children: null };
  const token = obj.useToken(nativeDefault.colors.ICON_STRONG);
  obj2.children = jsx(FastImageDefault, {
    source: obj[arg0.glyph],
    style: tmp.glyph,
    tintColor: token,
    accessible: false,
  });
  return (
    <View style={tmp.tile} accessible={false} importantForAccessibility="no-hide-descendants">
      {null}
    </View>
  );
}
export function CallTransferButton(arg0) {
  _require = undefined;
  ({ channelId, sessionId } = arg0);
  obj = require("CallTransferDevices");
  const tmp = closure_10();
  _require = useGuardedVoiceJoinDefault(channelId);
  const obj2 = { style: null, children: null };
  items = [tmp.button, { boxShadow: useDockBoxShadowDefault(require("native").Shadow.SHADOW_LOW) }];
  obj2.style = items;
  const obj3 = {
    variant: "active",
    size: "sm",
    icon: _modDef18715,
    accessibilityLabel: null,
    accessibilityHint: null,
    onPress: null,
  };
  const intl = require("util").intl;
  obj3.accessibilityLabel = intl.string(_modDef3529["4nIedb"]);
  const intl2 = require("util").intl;
  obj3.accessibilityHint = intl2.formatToPlainString(_modDef3529.tz2XvI, {
    deviceName: obj.useTransferDevice(sessionId).name,
  });
  obj3.onPress = function handlePress() {
    const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
    closure_0();
  };
  obj2.children = jsx(require("IconButton").IconButton, {
    variant: "active",
    size: "sm",
    icon: _modDef18715,
    accessibilityLabel: null,
    accessibilityHint: null,
    onPress: null,
  });
  return <View style={null}>{null}</View>;
}
