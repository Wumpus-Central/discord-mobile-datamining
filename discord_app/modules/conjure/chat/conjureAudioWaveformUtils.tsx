// discord_app/modules/conjure/chat/conjureAudioWaveformUtils.tsx
import byteLengthDefault from "../../../../_runtime/00206_byteLength.js";
import VoiceMessageConstants from "../../voice_messages/VoiceMessageConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const WAVEFORM_WAVE_MAX_VALUE = VoiceMessageConstants.WAVEFORM_WAVE_MAX_VALUE;
let result = size.fileFinishedImporting("modules/conjure/chat/conjureAudioWaveformUtils.tsx");

export function encodeConjureWaveform(arg0) {
  let length;
  const uint8Array = new Uint8Array(arg0.length);
  let num = 0;
  if (0 < arg0.length) {
    do {
      let _Math = Math;
      let _Math2 = Math;
      let _Math3 = Math;
      uint8Array[num] = Math.round(Math.max(0, Math.min(1, arg0[num])) * WAVEFORM_WAVE_MAX_VALUE);
      num = num + 1;
      length = arg0.length;
    } while (num < length);
  }
  return byteLengthDefault.fromByteArray(uint8Array);
}
export function extractPeakAmplitudes(arg0, arg1) {
  let sum;
  if (0 !== arg0.length) {
    if (arg1 > 0) {
      const _Math5 = Math;
      const bound = Math.min(arg1, arg0.length);
      const result = arg0.length / bound;
      items = [];
      let num = 0;
      let num5 = 0;
      let num3 = 0;
      let num4 = 0;
      if (0 < bound) {
        do {
          let _Math = Math;
          let rounded = Math.floor(num5 * result);
          let _Math2 = Math;
          let _Math3 = Math;
          sum = num5 + 1;
          let sum1 = rounded + 1;
          let bound1 = Math.max(sum1, Math.floor(sum * result));
          let tmp5 = num3;
          num = 0;
          if (rounded < bound1) {
            let tmp6 = rounded;
            let num2 = 0;
            num = 0;
            if (rounded < arg0.length) {
              while (true) {
                let _Math4 = Math;
                let absolute = Math.abs(arg0[tmp6]);
                let tmp9 = num2;
                if (absolute > num2) {
                  tmp9 = absolute;
                }
                let sum2 = tmp6 + 1;
                num = tmp9;
                if (sum2 >= bound1) {
                  break;
                } else {
                  num2 = tmp9;
                  num = tmp9;
                  tmp6 = sum2;
                  if (sum2 >= arg0.length) {
                    break;
                  }
                }
              }
            }
          }
          let arr = items.push(num);
          if (num > tmp5) {
            tmp5 = num;
          }
          num3 = tmp5;
          num4 = tmp5;
          num5 = sum;
        } while (sum < bound);
      }
      let mapped = items;
      if (num4 > 0) {
        mapped = items.map((item) => item / num);
      }
      return mapped;
    }
  }
  return [];
}
export function buildPlaceholderWaveform(id) {
  let length;
  let length2;
  let sum;
  let num = 2166136261;
  let num2 = 0;
  let num3 = 2166136261;
  if (0 < id.length) {
    do {
      let _Math = Math;
      num = Math.imul(num ^ id.charCodeAt(num2), 16777619);
      num2 = num2 + 1;
      num3 = num;
      length = id.length;
    } while (num2 < length);
  }
  items = [];
  let num4 = 0;
  do {
    let _Math2 = Math;
    sum = num4 + 1;
    let imulResult = Math.imul(num3 ^ sum, 16777619);
    let _Math3 = Math;
    let _Math4 = Math;
    let tmp3 = imulResult >>> 0;
    let arr = items.push((0.2 + 0.7 * ((tmp3 % 1000) / 1000)) * (0.35 + 0.65 * Math.sin((num4 / 47) * Math.PI)));
    num3 = imulResult;
    num4 = sum;
  } while (sum < 48);
  const uint8Array = new Uint8Array(items.length);
  let num5 = 0;
  if (0 < items.length) {
    do {
      let _Math5 = Math;
      let _Math6 = Math;
      let _Math7 = Math;
      uint8Array[num5] = Math.round(Math.max(0, Math.min(1, items[num5])) * WAVEFORM_WAVE_MAX_VALUE);
      num5 = num5 + 1;
      length2 = items.length;
    } while (num5 < length2);
  }
  return byteLengthDefault.fromByteArray(uint8Array);
}
export function formatAudioClock(bound) {
  if (null != bound) {
    const _Number = Number;
    if (Number.isFinite(bound)) {
      if (bound >= 0) {
        const _Math = Math;
        const rounded = Math.ceil(bound);
        const _Math2 = Math;
        const _String = String;
        const rounded1 = Math.floor(rounded / 60);
        const _HermesInternal = HermesInternal;
        return "" + rounded1 + ":" + String(rounded % 60).padStart(2, "0");
      }
    }
  }
  return "--:--";
}
