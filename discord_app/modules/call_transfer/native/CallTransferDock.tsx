// discord_app/modules/call_transfer/native/CallTransferDock.tsx
import native from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef3651 from "../CallTransfer.messages.js";
import AccessibilityAnnouncer2 from "../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import IconButton from "../../../design/components/Button/native/IconButton.native.tsx";
import CallTransferDockedCall from "CallTransferDockedCall.tsx";
import useDockBoxShadowDefault from "../../voice_panel/native/dock/useDockBoxShadow.tsx";
import _modDef19258 from "../../../../_runtime/metro/19258__.js";
import CallTransferDevices from "../CallTransferDevices.tsx";
import useGuardedVoiceJoinDefault from "../../voice_panel/native/hooks/useGuardedVoiceJoin.tsx";
import _modDef19271 from "../../../../_runtime/metro/19271__.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import VoicePanelStore from "../../voice_panel/VoicePanelStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";

const require = globalThis.__r;
const nativeDefault = native;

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
        const obj6 = { text: null, announcement: null, glyph: "phone" };
        const intl3 = tmp(1114).intl;
        obj6.text = intl3.string(first1(3651).tiCyVr);
        const intl4 = tmp(1114).intl;
        obj6.announcement = intl4.string(first1(3651).G9jQWL);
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
      const obj7 = { text: null, announcement: null, glyph: null };
      const intl = tmp(1114).intl;
      const obj8 = { deviceName: name };
      obj7.text = intl.formatToPlainString(first1(3651).dEp6yI, obj8);
      const intl2 = tmp(1114).intl;
      const obj9 = { deviceName: name };
      obj7.announcement = intl2.formatToPlainString(first1(3651).xLiOC0, obj9);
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
    const obj10 = {};
    const merged = Object.assign(first2);
    obj10.moment = true;
    let tmp25 = obj10;
  } else {
    tmp25 = null;
    if (null != dockedSessionId) {
      const obj11 = { text: null, glyph: null, moment: false };
      const intl5 = tmp(1114).intl;
      const obj12 = { deviceName: name };
      obj11.text = intl5.formatToPlainString(first1(3651).TeD6sn, obj12);
      obj11.glyph = glyph;
      tmp25 = obj11;
    }
  }
  return tmp25;
}
const View = fn(17).View;
const jsx = fn(21).jsx;
let obj = {
  browser: fn(19251).ExperimentalBrowserTransferIcon,
  computer: fn(19253).ExperimentalScreenTransferIcon,
  laptop: fn(19255).ExperimentalLaptopTransferIcon,
  phone: fn(19257).ExperimentalMobilePhoneTransferIcon,
};
const createStyles = fn(5398);
let obj3 = { button: { borderRadius: nativeDefault.modules.button.BORDER_RADIUS } };
let closure_10 = createStyles.createStyles(obj3);
const size = fn(2);
let result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferDock.tsx");

export function useCallTransferPanel() {
  stateFromStores = stateFromStores(stateFromStores[12]).useStateFromStores(stateFromStores(stateFromStores[13])
    .DOCK_STORES, () => {
    const dockCandidate = stateFromStores(stateFromStores[13]).getDockCandidate();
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
  const CallTransferExperiment = stateFromStores(stateFromStores[14]).CallTransferExperiment;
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
export function getHeldCallStatus(name, glyph) {
  obj = { text: null, glyph: null, moment: false };
  const intl = util.intl;
  obj.text = intl.formatToPlainString(_modDef3651.TeD6sn, { deviceName: name });
  obj.glyph = glyph;
  return obj;
}
export { useCallTransferStatus };
export function CallTransferAnnouncer(channelId) {
  let announcement;
  const tmp = useCallTransferStatus(channelId.channelId);
  let moment;
  if (tmp != null) {
    moment = tmp.moment;
  }
  announcement = null;
  if (true === moment) {
    announcement = tmp.announcement;
  }
  items = [announcement];
  const effect = noop.useEffect(() => {
    if (null != announcement) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(tmp);
    }
  }, items);
  return null;
}
export function TransferMomentIcon(arg0) {
  obj = { size: "xs", color: nativeDefault.colors.ICON_VOICE_CONNECTED, accessible: false };
  return jsx(obj[arg0.glyph], { size: "xs", color: nativeDefault.colors.ICON_VOICE_CONNECTED, accessible: false });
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
    icon: _modDef19258,
    accessibilityLabel: null,
    accessibilityHint: null,
    onPress: null,
  };
  const intl = require("util").intl;
  obj3.accessibilityLabel = intl.string(_modDef3651["4nIedb"]);
  const intl2 = require("util").intl;
  obj3.accessibilityHint = intl2.formatToPlainString(_modDef3651.tz2XvI, {
    deviceName: obj.useTransferDevice(sessionId).name,
  });
  obj3.onPress = function handlePress() {
    const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
    closure_0();
  };
  obj2.children = jsx(require("IconButton").IconButton, {
    variant: "active",
    size: "sm",
    icon: _modDef19258,
    accessibilityLabel: null,
    accessibilityHint: null,
    onPress: null,
  });
  return <View style={null}>{null}</View>;
}
export function CallTransferRemoteControlsButton(arg0) {
  ({ channelId, onPress } = arg0);
  const tmp = closure_10();
  const tmp4Result = useDockBoxShadowDefault(native.Shadow.SHADOW_LOW);
  const remoteControlsSessionId = CallTransferDockedCall.useRemoteControlsSessionId(channelId);
  CallTransferDevices;
  let tmp10 = null;
  if (null != remoteControlsSessionId) {
    const obj2 = { style: null, children: null };
    items = [tmp.button];
    const obj3 = { boxShadow: tmp4Result };
    items[1] = obj3;
    obj2.style = items;
    const obj4 = {
      variant: "secondary",
      size: "sm",
      icon: _modDef19271,
      accessibilityLabel: null,
      accessibilityHint: null,
      onPress: null,
    };
    const intl = util.intl;
    obj4.accessibilityLabel = intl.string(util.t.PdRCRg);
    const intl2 = util.intl;
    const obj5 = { deviceName: tmp9 };
    obj4.accessibilityHint = intl2.formatToPlainString(_modDef3651.uWHJZf, obj5);
    obj4.onPress = onPress;
    obj2.children = jsx(IconButton.IconButton, {
      variant: "secondary",
      size: "sm",
      icon: _modDef19271,
      accessibilityLabel: null,
      accessibilityHint: null,
      onPress: null,
    });
    tmp10 = <View style={null}>{null}</View>;
  }
  return tmp10;
}
