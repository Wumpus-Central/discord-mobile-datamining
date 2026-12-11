// discord_app/modules/voice_panel/native/dock/useAccessiblePTT.tsx
import useIsScreenReaderEnabled from "../../../a11y/native/useIsScreenReaderEnabled.native.tsx";
import useStableCallbackDefault from "../../../../hooks/useStableCallback.tsx";
import useIsConnectedToVoiceChannelDefault from "../hooks/useIsConnectedToVoiceChannel.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/useAccessiblePTT.tsx");

export default function useAccessiblePTT(arg0, arg1, arg2) {
  closure_0 = arg1;
  closure_1 = arg2;
  const isScreenReaderEnabled = useIsScreenReaderEnabled.useIsScreenReaderEnabled();
  const tmp2 = useIsConnectedToVoiceChannelDefault(arg0);
  closure_3 = tmp2;
  noop.useRef(false);
  [tmp4, closure_5] = noop.useState(false);
  items = [arg1, arg2];
  const callback = noop.useCallback((current) => {
    if (ref.current !== current) {
      ref.current = current;
      closure_1_5(current);
      if (current) {
        closure_0();
      } else {
        closure_1();
      }
    }
  }, items);
  const items1 = [tmp2, isScreenReaderEnabled, callback];
  const items2 = [isScreenReaderEnabled, callback];
  const callback1 = noop.useCallback(() => {
    let tmp = closure_3;
    if (closure_3) {
      tmp = !isScreenReaderEnabled;
    }
    if (tmp) {
      callback(true);
    }
  }, items1);
  const items3 = [tmp2, callback];
  const callback2 = noop.useCallback(() => {
    if (!isScreenReaderEnabled) {
      callback(false);
    }
  }, items2);
  const items4 = [tmp2, isScreenReaderEnabled, callback];
  const callback3 = noop.useCallback((arg0) => {
    let tmp = arg0;
    if (arg0) {
      tmp = !closure_3;
    }
    if (!tmp) {
      callback(arg0);
    }
  }, items3);
  const callback4 = noop.useCallback(() => {
    let tmp = closure_3;
    if (closure_3) {
      tmp = isScreenReaderEnabled;
    }
    if (tmp) {
      callback(!ref.current);
    }
  }, items4);
  const tmp10 = useStableCallbackDefault(() => callback(false));
  closure_7 = tmp10;
  const items5 = [arg0, tmp2, isScreenReaderEnabled, tmp10];
  const layoutEffect = noop.useLayoutEffect(() => {
    if (!closure_3) {
      closure_7();
    }
    return closure_7;
  }, items5);
  const obj2 = {
    isScreenReaderEnabled,
    isActive: tmp4,
    setActiveFromScreenReader: callback3,
    startGesture: callback1,
    endGesture: callback2,
    accessibilityProps: null,
  };
  const obj3 = { onPress: callback4, accessibilityRole: null, accessibilityState: null };
  let str = "button";
  if (isScreenReaderEnabled) {
    str = "togglebutton";
  }
  obj3.accessibilityRole = str;
  let tmp12;
  if (isScreenReaderEnabled) {
    const obj4 = { checked: tmp4 };
    tmp12 = obj4;
  }
  obj3.accessibilityState = tmp12;
  obj2.accessibilityProps = obj3;
  return obj2;
}
