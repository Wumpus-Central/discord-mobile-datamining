// discord_app/modules/soundboard/native/creation/SoundboardWaveformDisplay.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import downsampleWaveformDefault from "../../../voice_messages/downsampleWaveform.tsx";
import VoiceMessageChat from "../../../voice_messages/native/components/VoiceMessageChat.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const WAVEFORM_WAVE_MAX_VALUE = fn(12715).WAVEFORM_WAVE_MAX_VALUE;
const jsx = fn(21).jsx;
const createStyles = fn(5151);
let obj2 = {
  container: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  bar: { width: fn(13413).WAVE_WIDTH, borderRadius: fn(13413).WAVE_WIDTH / 2 },
  barActive: null,
  barTrimmedOut: null,
};
const obj3 = { width: fn(13413).WAVE_WIDTH, borderRadius: fn(13413).WAVE_WIDTH / 2 };
obj2.barActive = { backgroundColor: nativeDefault.colors.MOBILE_VOICE_MESSAGE_RECORDING_WAVEFORM_BAR_BACKGROUND };
const obj4 = { backgroundColor: nativeDefault.colors.MOBILE_VOICE_MESSAGE_RECORDING_WAVEFORM_BAR_BACKGROUND };
obj2.barTrimmedOut = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardWaveformDisplay.tsx");

export default function SoundboardWaveformDisplay(waveform) {
  waveform = waveform.waveform;
  const height = waveform.height;
  let num = waveform.trimStartRatio;
  if (num === undefined) {
    num = 0;
  }
  let num2 = waveform.trimEndRatio;
  if (num2 === undefined) {
    num2 = 1;
  }
  const tmp = closure_8();
  noop = tmp;
  const tmp2 = num2(noop.useState(0), 2);
  const first = tmp2[0];
  closure_6 = tmp2[1];
  items = [waveform, first];
  const callback = noop.useCallback((nativeEvent) => {
    const sum = nativeEvent.nativeEvent.layout.width + VoiceMessageChat.WAVE_PADDING;
    closure_6(Math.max(0, Math.floor(sum / (VoiceMessageChat.WAVE_WIDTH + VoiceMessageChat.WAVE_PADDING))));
  }, []);
  const memo = noop.useMemo(() => {
    if (0 === first) {
      return [];
    } else {
      const arr = (function decodeWaveform(waveform) {
        if (null == waveform) {
          return [];
        } else {
          try {
            const _Array = Array;
            return Array.from(height(num[8]).toByteArray(waveform));
          } catch (err) {
            return [];
          }
        }
      })(waveform);
      if (0 === arr.length) {
        let _Array = Array;
        const array = new Array(first);
        let fillResult = array.fill(0);
      } else {
        fillResult = arr;
        if (arr.length > first) {
          fillResult = downsampleWaveformDefault(arr, first);
        }
      }
      return fillResult;
    }
  }, items);
  let obj = {
    style: null,
    onLayout: callback,
    children: memo.map((item, index) => {
      num = 0;
      if (memo.length > 1) {
        num = index / (memo.length - 1);
      }
      items = [bar.bar, ,];
      if (num >= num) {
        if (num <= num2) {
          let barTrimmedOut = bar.barActive;
        }
        const obj = { style: null };
        items[1] = barTrimmedOut;
        const obj2 = { height: null };
        const _Math = Math;
        const _Math2 = Math;
        const result = item / WAVEFORM_WAVE_MAX_VALUE;
        obj2.height = Math.max(
          VoiceMessageChat.WAVE_MIN_HEIGHT,
          Math.min(1, result * VoiceMessageChat.WAVEFORM_SCALE_FACTOR) * height,
        );
        items[2] = obj2;
        obj.style = items;
        return tmp(tmp2, obj, index);
      }
      barTrimmedOut = bar.barTrimmedOut;
    }),
  };
  const items1 = [tmp.container, { height }];
  obj.style = items1;
  return memo(first, obj);
}
