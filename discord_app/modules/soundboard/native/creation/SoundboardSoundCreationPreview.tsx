// discord_app/modules/soundboard/native/creation/SoundboardSoundCreationPreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import _modDef8954 from "../../../../../_runtime/metro/08954__.js";
import SoundboardWaveformTrimFrame from "SoundboardWaveformTrimFrame.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const _modDef1659 = _mod1659;

require = fn;
function PlayheadLine(arg0) {
  ({ width, progress } = arg0);
  const tmp = closure_14();
  const token = useToken.useToken(nativeDefault.colors.ICON_FEEDBACK_CRITICAL);
  items = [closure_15, width, 3, progress];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp5, tmp6, tmp7, tmp8] = items;
  class SoundboardSoundCreationPreviewTsx1 {
    constructor() {
      obj = { left: null, opacity: null };
      diff = closure_0 - closure_1;
      obj.left = Math.max(0, Math.min(diff, closure_2.get() * closure_0 - closure_1 / 2));
      num = 1;
      if (closure_2.get() < 0) {
        num = 0;
      }
      obj.opacity = num;
      return obj;
    }
  }
  const items1 = [tmp6, tmp7, tmp8];
  SoundboardSoundCreationPreviewTsx1.__closure = items1;
  SoundboardSoundCreationPreviewTsx1.__workletHash = 710320565142;
  SoundboardSoundCreationPreviewTsx1.__initData = tmp5;
  const animatedStyle = _mod1659.useAnimatedStyle(SoundboardSoundCreationPreviewTsx1);
  const obj3 = { pointerEvents: "none", style: null };
  const items2 = [tmp.playheadLine, animatedStyle, { backgroundColor: token }];
  obj3.style = items2;
  return refs(_modDef1659.View, obj3);
}
const View = fn(17).View;
const MAX_SOUND_LENGTH_SECONDS = fn(6744).MAX_SOUND_LENGTH_SECONDS;
const SoundOutputChannel = fn(5608).SoundOutputChannel;
const jsxProd = fn(21);
({ jsx: closure_10, Fragment: closure_11, jsxs: closure_12 } = jsxProd);
const PX_48 = nativeDefault.space.PX_48;
const createStyles = fn(5242);
let obj2 = {
  waveformRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_12,
    marginBottom: nativeDefault.space.PX_16,
  },
  playButton: null,
  playButtonDisabled: null,
  waveformCard: null,
  waveformCardBackground: null,
  waveformContainer: null,
  playheadLine: null,
  trimError: null,
  hiddenPlayer: null,
};
let size = {
  width: fn(5781).SMALL_BUTTON_HEIGHT,
  height: fn(5781).SMALL_BUTTON_HEIGHT,
  borderRadius: fn(5781).SMALL_BUTTON_HEIGHT / 2,
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.CONTROL_SECONDARY_BACKGROUND_DEFAULT,
};
obj2.playButton = size;
obj2.playButtonDisabled = { opacity: 0.5 };
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  marginBottom: nativeDefault.space.PX_16,
};
obj2.waveformCard = {
  flex: 1,
  borderRadius: fn(20648).OUTER_RADIUS,
  paddingVertical: fn(20648).TOP_BORDER_WIDTH,
  paddingHorizontal: fn(20648).SIDE_BORDER_WIDTH,
};
let obj4 = {
  flex: 1,
  borderRadius: fn(20648).OUTER_RADIUS,
  paddingVertical: fn(20648).TOP_BORDER_WIDTH,
  paddingHorizontal: fn(20648).SIDE_BORDER_WIDTH,
};
obj2.waveformCardBackground = { backgroundColor: nativeDefault.colors.INPUT_BACKGROUND_DEFAULT };
obj2.waveformContainer = { height: PX_48, justifyContent: "center" };
const size1 = { position: "absolute", top: 0, width: 3, height: PX_48, borderRadius: nativeDefault.radii.sm };
obj2.playheadLine = size1;
let obj5 = { backgroundColor: nativeDefault.colors.INPUT_BACKGROUND_DEFAULT };
obj2.trimError = { marginBottom: nativeDefault.space.PX_16 };
obj2.hiddenPlayer = { width: 0, height: 0 };
let closure_14 = createStyles.createStyles(obj2);
let closure_15 = {
  code: "(function SoundboardSoundCreationPreviewTsx1(){let[width,PLAYHEAD_WIDTH,progress]=this.__closure;return{left:Math.max(0,Math.min(width-PLAYHEAD_WIDTH,progress.get()*width-PLAYHEAD_WIDTH/2)),opacity:progress.get()<0?0:1};})",
};
const PlatformUtils = fn(1381);
let closure_17 = PlatformUtils.isIOS()
  ? function VideoPreviewPlayer(onLoad) {
      onLoad = onLoad.onLoad;
      ({ uri, volume, onEnd, onError } = onLoad);
      const tmp = closure_14();
      return refs(_modDef8954, {
        source: { uri },
        audioOnly: true,
        paused: false,
        volume,
        onLoad() {
          return onLoad();
        },
        onEnd,
        onError,
        ignoreSilentSwitch: "ignore",
        style: closure_14().hiddenPlayer,
      });
    }
  : function MobileAudioSoundPreviewPlayer(uri) {
      uri = uri.uri;
      let volume = uri.volume;
      ({ onLoad, onEnd, onError } = uri);
      const tmp = volume(7344)(onLoad);
      dependencyMap = tmp;
      const tmp2 = volume(7344)(onEnd);
      closure_3 = tmp2;
      const tmp3 = volume(7344)(onError);
      closure_4 = tmp3;
      items = [uri, volume, tmp, tmp2, tmp3];
      const effect = noop.useEffect(() => {
        closure_2 = async function _play() {
          closure_1 = tmp3;
          let v0 = 1;
          await mobileAudioSound.playWithListener(() => {
            if (!closure_1_1) {
              closure_2();
            }
          });
          if (1 === tmp7) {
            v0 = 0;
            closure_128_0 = closure_2;
            if (!closure_129_1) {
              v2(tmp14);
            }
            c5 = 3;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 !== 2) {
            if (!closure_129_1) {
              v0();
            }
            v0 = 0;
          }
          v0 = 0;
          return value;
        };
        mobileAudioSound = new uri(closure_2[16]).MobileAudioSound(
          mobileAudioSound,
          "soundboard_sound",
          volume,
          constants.VOICE,
        );
        mobileAudioSound.volume = volume;
        volume = false;
        (function play() {
          const self = this;
          const apply = closure_2.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
        return () => {
          c1 = true;
          mobileAudioSound.stop();
        };
      }, items);
      return null;
    };
size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardSoundCreationPreview.tsx");

export default function SoundboardSoundCreationPreview(source) {
  source = source.source;
  const volume = source.volume;
  const onDurationChange = source.onDurationChange;
  const onTrimChange = source.onTrimChange;
  noop = undefined;
  let num;
  let first;
  closure_10 = undefined;
  let first1;
  closure_12 = undefined;
  height = undefined;
  let sharedValue;
  let stateFromStores;
  let sharedValue1;
  let sharedValue2;
  let memo;
  let first2;
  closure_20 = undefined;
  let memo1;
  let memo2;
  closure_23 = undefined;
  let tmp = sharedValue();
  const uri = source.uri;
  const tmp3 = onTrimChange(noop.useState(null), 2);
  noop = tmp3[1];
  const tmp4 = onTrimChange(noop.useState(false), 2);
  closure_6 = tmp4[1];
  let preview = source.preview;
  if (preview == null) {
    preview = tmp3[0];
  }
  items = [uri, source.preview];
  const effect = obj.useEffect(() => {
    closure_1 = async function _load() {
      closure_1 = tmp3;
      await closure_2_0(20640).loadSoundboardAudioPreview(c4, closure_2_0(20640).WAVEFORM_BAR_COUNT);
      if (1 === tmp7) {
        c2 = 0;
        if (!closure_129_0) {
          closure_1_6(true);
        }
        c4 = 3;
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 !== 2) {
        closure_128_0 = value;
        if (!closure_129_0) {
          closure_1_5(closure_128_0);
        }
        c2 = 0;
      }
      return value;
    };
    if (null == source.preview) {
      source = false;
      (function load() {
        const self = this;
        const apply = closure_1.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      return () => {
        c0 = true;
      };
    }
  }, items);
  num = undefined;
  if (preview != null) {
    num = preview.durationMs;
  }
  if (num == null) {
    num = source.fallbackDurationMs;
  }
  if (num == null) {
    num = 0;
  }
  const items1 = [num, onDurationChange];
  const effect1 = obj.useEffect(() => {
    onDurationChange(num);
  }, items1);
  const tmp2Result = onTrimChange(noop.useState(null), 2);
  first = tmp2Result[0];
  closure_10 = tmp2Result[1];
  const tmp2Result4 = onTrimChange(noop.useState(false), 2);
  first1 = tmp2Result4[0];
  closure_12 = tmp2Result4[1];
  [tmp12, c13] = onTrimChange(noop.useState(0), 2);
  const tmp2Result5 = onTrimChange(noop.useState(0), 2);
  sharedValue = source(onDurationChange[13]).useSharedValue(-1);
  let obj2 = source(onDurationChange[13]);
  const items2 = [preview];
  stateFromStores = source(onDurationChange[19]).useStateFromStores(items2, () => preview.useReducedMotion);
  const obj3 = source(onDurationChange[19]);
  sharedValue1 = source(onDurationChange[13]).useSharedValue(0);
  let obj4 = source(onDurationChange[13]);
  sharedValue2 = source(onDurationChange[13]).useSharedValue(1);
  const items3 = [num];
  memo = obj.useMemo(
    () => SoundboardWaveformTrimFrame.getTrimWindowLimits(num, 1000 * MAX_SOUND_LENGTH_SECONDS),
    items3,
  );
  const tmp2Result6 = onTrimChange(noop.useState(null), 2);
  first2 = tmp2Result6[0];
  closure_20 = tmp22;
  const items4 = [first2, memo];
  memo1 = obj.useMemo(() => {
    let tmp = first2;
    if (first2 == null) {
      const obj = { start: 0, end: memo.maxLength };
      tmp = obj;
    }
    return tmp;
  }, items4);
  const items5 = [num, memo, sharedValue1, sharedValue2];
  const effect2 = obj.useEffect(() => {
    if (num > 0) {
      const result = sharedValue1.set(0);
      const result1 = sharedValue2.set(memo.maxLength);
      const obj = { start: 0, end: memo.maxLength };
      closure_20(obj);
    }
  }, items5);
  const items6 = [memo1, num];
  memo2 = obj.useMemo(
    () => SoundboardWaveformTrimFrame.getTrimInMs(memo1, num, 1000 * MAX_SOUND_LENGTH_SECONDS),
    items6,
  );
  if (null != memo2) {
    num = memo2.endMs - memo2.startMs;
  }
  const items7 = [memo2, onTrimChange];
  const effect3 = obj.useEffect(() => {
    onTrimChange(memo2);
  }, items7);
  const items8 = [first, stateFromStores, sharedValue];
  const items9 = [sharedValue];
  const callback = obj.useCallback(() => {
    let tmp2 = null == first || stateFromStores;
    if (!tmp2) {
      tmp2 = first.durationMs <= 0;
    }
    if (!tmp2) {
      const result = sharedValue.set(first.fromRatio);
      const obj2 = { duration: first.durationMs, easing: _mod1659.Easing.linear };
      const result1 = sharedValue.set(timing_timing.withTiming(first.toRatio, obj2));
    }
  }, items8);
  const callback1 = obj.useCallback(() => {
    closure_10(null);
    const result = sharedValue.set(-1);
  }, items9);
  const tmp32 = volume(onDurationChange[21])();
  closure_23 = tmp32;
  const items10 = [uri, preview, first, first1, memo2, memo1, volume, tmp32];
  let callback2 = obj.useCallback(
    uri(function* () {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              source = tmp8;
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              if (null != preview) {
                if (null == first) {
                  if (!first1) {
                    if (null != memo2) {
                      closure_12(true);
                      c3 = 2;
                      c4 = 3;
                      c5 = 1;
                      const obj5 = { value: source(tmp72[18]).trimSoundboardAudio(uri, tmp61), done: false };
                      return obj5;
                    } else {
                      const obj9 = { uri: null, fromRatio: 0, toRatio: 1, durationMs: null, volume: null };
                      ({ audioUri: obj7.uri, durationMs: obj7.durationMs } = preview);
                      obj9.volume = tmp4(tmp72[22])(volume);
                      closure_10(obj9);
                    }
                  }
                }
              }
              c5 = 3;
            }
          } else if (1 !== tmp8) {
            if (2 === tmp8) {
              c3 = 1;
              if (closure_129_23()) {
                const intl = source(tmp72[24]).intl;
                source(tmp72[23]).presentError(intl.string(source(tmp72[24]).t.M17qLj));
                const obj6 = source(tmp72[23]);
              }
            } else if (3 === tmp8) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (closure_129_23()) {
                  closure_129_12(false);
                }
                c5 = 3;
                const obj10 = { value, done: true };
                return obj10;
              } else {
                closure_128_0 = value;
                c4 = 4;
                c5 = 1;
                const obj11 = { value: source(tmp72[18]).loadSoundboardAudioPreview(closure_128_0, 1), done: false };
                return obj11;
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (closure_129_23()) {
                closure_129_12(false);
              }
              c5 = 3;
              const obj18 = { value, done: true };
              return obj18;
            } else {
              closure_128_1 = value;
              if (closure_129_23()) {
                const obj = {
                  uri: closure_128_1.audioUri,
                  fromRatio: null,
                  toRatio: null,
                  durationMs: null,
                  volume: null,
                };
                ({ start: obj.fromRatio, end: obj.toRatio } = closure_129_21);
                obj.durationMs = closure_128_1.durationMs;
                obj.volume = tmp4(tmp72[22])(closure_129_1);
                closure_129_10(obj);
                c3 = 1;
              } else {
                c3 = 0;
                if (closure_129_23()) {
                  closure_129_12(false);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            }
            c3 = 0;
            if (closure_129_23()) {
              closure_129_12(false);
            }
          }
          c3 = 0;
          if (closure_129_23()) {
            closure_129_12(false);
          }
          throw tmp72;
        } catch (tmp72) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp72;
          } else if (tmp2 === tmp74) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items10,
  );
  let waveform;
  if (preview != null) {
    waveform = preview.waveform;
  }
  if (waveform == null) {
    waveform = source.fallbackWaveform;
  }
  let tmp37 = null != first;
  let tmp40 = null;
  if (null != first) {
    const obj7 = { uri: null, volume: null, onLoad: null, onEnd: null, onError: null };
    ({ uri: obj6.uri, volume: obj6.volume } = first);
    obj7.onLoad = callback;
    obj7.onEnd = callback1;
    obj7.onError = callback1;
    tmp40 = closure_10(sharedValue2, obj7);
  }
  const children = [tmp40, ,];
  const obj8 = { style: tmp.waveformRow, children: null };
  const items12 = [tmp.playButton];
  let playButtonDisabled = null;
  if (null == preview) {
    playButtonDisabled = tmp.playButtonDisabled;
  }
  let obj9 = {
    style: items12,
    accessibilityRole: "button",
    accessibilityLabel: null,
    accessibilityState: null,
    onPress: null,
    disabled: null,
    children: null,
  };
  items12[1] = playButtonDisabled;
  let intl = tmp13(tmp14[24]).intl;
  const t = tmp13(tmp14[24]).t;
  obj9.accessibilityLabel = intl.string(tmp37 ? t.hHBkuG : t.CCRKNz);
  obj9.accessibilityState = { disabled: null == preview || first1, busy: first1 };
  if (tmp37) {
    callback2 = callback1;
  }
  obj9.onPress = callback2;
  obj9.disabled = null == preview || first1;
  if (first1) {
    let tmp44Result = tmp44(tmp13(tmp14[26]).ActivityIndicator, { size: "small" });
  } else {
    if (tmp37) {
      let PlayIcon = tmp13(tmp14[27]).StopIcon;
    } else {
      PlayIcon = tmp13(tmp14[28]).PlayIcon;
    }
    let obj10 = { size: "sm", color: tmp31(tmp14[8]).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
    tmp44Result = tmp44(PlayIcon, obj10);
  }
  obj9.children = tmp44Result;
  const items13 = [closure_10(source(onDurationChange[25]).PressableOpacity, obj9)];
  const items14 = [tmp.waveformCard];
  let prop = null;
  if (memo.maxLength < 1) {
    prop = tmp.waveformCardBackground;
  }
  let obj11 = { style: items14, children: null };
  items14[1] = prop;
  const obj12 = {
    style: tmp.waveformContainer,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    children: null,
  };
  if (tmp34) {
    let tmp44Result5 = tmp44(tmp13(tmp14[26]).ActivityIndicator, {});
  } else {
    const obj13 = { waveform, height, trimStartRatio: null, trimEndRatio: null };
    let num2 = 0;
    if (tmp36) {
      num2 = memo1.start;
    }
    obj13.trimStartRatio = num2;
    let num3 = 1;
    if (tmp36) {
      num3 = memo1.end;
    }
    obj13.trimEndRatio = num3;
    const items15 = [tmp44(tmp31(tmp14[29]), obj13), ,];
    let tmp44Result6 = null;
    if (!stateFromStores) {
      tmp44Result6 = null;
      if (tmp12 > 0) {
        const obj14 = { width: tmp12, progress: sharedValue };
        tmp44Result6 = tmp44(sharedValue1, obj14);
      }
    }
    items15[1] = tmp44Result6;
    let tmp44Result7 = null;
    if (tmp36) {
      tmp44Result7 = null;
      if (tmp12 > 0) {
        const size = {
          width: tmp12,
          height: tmp50,
          startRatio: sharedValue1,
          endRatio: sharedValue2,
          window: memo1,
          limits: memo,
          onChange: tmp22,
          disabled: null,
        };
        if (!tmp37) {
          tmp37 = first1;
        }
        size.disabled = tmp37;
        tmp44Result7 = tmp44(tmp31(tmp14[11]), size);
        const tmp31Result2 = tmp31(tmp14[11]);
      }
    }
    const obj15 = { children: null };
    items15[2] = tmp44Result7;
    obj15.children = items15;
    tmp44Result5 = tmp38(tmp39, obj15);
    const tmp31Result = tmp31(tmp14[29]);
    tmp50 = height;
  }
  obj12.children = tmp44Result5;
  obj11.children = closure_10(closure_6, obj12);
  items13[1] = closure_10(closure_6, obj11);
  obj8.children = items13;
  children[1] = closure_12(closure_6, obj8);
  let tmp44Result8 = null;
  if (tmp27) {
    const obj16 = { variant: "body-xs/medium", color: "text-feedback-warning", style: tmp.trimError, children: null };
    const intl2 = tmp13(tmp14[24]).intl;
    const obj17 = { limit: num };
    obj16.children = intl2.format(tmp13(tmp14[24]).t["e12/z4"], obj17);
    tmp44Result8 = tmp44(tmp13(tmp14[30]).Text, obj16);
  }
  children[2] = tmp44Result8;
  return closure_12(first1, { children });
}
