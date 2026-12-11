// discord_app/modules/soundboard/native/creation/SoundboardRecordSoundActionSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1712 from "../../../../../_runtime/metro/01712__.js";
import ToastUtils from "../../../toast/native/ToastUtils.tsx";
import LegacyBaseButton from "../../../../../_runtime/07023_LegacyBaseButton.js";
import VoiceMessageUtils from "../../../voice_messages/native/VoiceMessageUtils.tsx";
import SoundboardRecordingSessionDefault from "SoundboardRecordingSession.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import MediaEngineStore from "../../../../stores/MediaEngineStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ AppState: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const NativePermissionTypes = fn(6581).NativePermissionTypes;
const VoiceMessageConstants = fn(12968);
({ VOICE_RECORDING_MAX_DB: closure_10, WAVEFORM_WAVE_MAX_VALUE: closure_11 } = VoiceMessageConstants);
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  body: { gap: nativeDefault.space.PX_12 },
  row: null,
  pill: null,
  idlePill: null,
  trashButton: null,
  recordButton: null,
  hint: null,
};
let obj3 = { gap: nativeDefault.space.PX_12 };
obj2.row = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.pill = { flex: 1, height: 48 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.idlePill = {
  flex: 1,
  justifyContent: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT,
  borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH,
  borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_ACTIVE,
};
let obj5 = {
  flex: 1,
  justifyContent: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT,
  borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH,
  borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_ACTIVE,
};
obj2.trashButton = { borderRadius: nativeDefault.radii.round, overflow: "hidden" };
obj2.recordButton = {
  width: 48,
  height: 48,
  borderRadius: 24,
  overflow: "hidden",
  alignItems: "center",
  justifyContent: "center",
};
obj2.hint = { textAlign: "center" };
let closure_14 = createStyles.createStyles(obj2);
let closure_15 = {
  code: "(function SoundboardRecordSoundActionSheetTsx1(event){let[isInDeleteZoneShared,scheduleOnRN,handleTouchDown]=this.__closure;if(event.numberOfTouches>1)return;isInDeleteZoneShared.set(false);scheduleOnRN(handleTouchDown);})",
};
let closure_16 = {
  code: "(function SoundboardRecordSoundActionSheetTsx2(event){let[deleteZoneMaxX,isInDeleteZoneShared,scheduleOnRN,handleDeleteZoneChange]=this.__closure;const next=event.absoluteX<deleteZoneMaxX;if(next===isInDeleteZoneShared.get())return;isInDeleteZoneShared.set(next);scheduleOnRN(handleDeleteZoneChange,next);})",
};
let closure_17 = {
  code: "(function SoundboardRecordSoundActionSheetTsx3(){let[scheduleOnRN,release]=this.__closure;scheduleOnRN(release);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardRecordSoundActionSheet.tsx");

export default function SoundboardRecordSoundActionSheet(guildId) {
  guildId = guildId.guildId;
  const analyticsSource = guildId.analyticsSource;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  let tmp = closure_14();
  [tmp5, c2] = noop.useState("idle");
  const tmp6 = _slicedToArray(noop.useState([]), 2);
  _slicedToArray = tmp6[1];
  const tmp7 = _slicedToArray(noop.useState(0), 2);
  closure_4 = tmp7[1];
  const tmp8 = _slicedToArray(noop.useState(false), 2);
  noop = tmp8[1];
  const tmp4 = _slicedToArray(noop.useState("idle"), 2);
  const sharedValue = guildId(1659).useSharedValue(0);
  let obj = guildId(1659);
  const sharedValue1 = guildId(1659).useSharedValue(false);
  closure_8 = noop.useRef(() => {});
  items = [guildId, analyticsSource];
  const effect = noop.useEffect(() => {
    closure_8.current = (uri) => {
      const obj = {
        guildId,
        analyticsSource,
        localSource: {
          uri: uri.uri,
          isOgg: true,
          fallbackDurationMs: 1000 * uri.durationSecs,
          fallbackWaveform: uri.waveform,
        },
      };
      return analyticsSource(c2[15])(obj);
    };
  }, items);
  const first = _slicedToArray(
    noop.useState(() => {
      function removeVoiceActivityListener() {
        if (null != c0) {
          const mediaEngine = ref.getMediaEngine();
          mediaEngine.removeListener(guildId(5474).MediaEngineEvent.VoiceActivity, c0);
          c0 = null;
        }
      }
      c0 = null;
      let obj2 = {
        onStatusChange(status) {
          dependencyMap(status);
          if ("starting" === status) {
            closure_1_3([]);
            closure_1_4(0);
            const obj2 = { duration: 250, easing: guildId(1659).Easing.quad };
            const result = sharedValue.set(guildId(5788).withTiming(1, obj2));
            const obj = guildId(5788);
          } else if ("idle" === status) {
            closure_1_5(false);
            const result1 = sharedValue1.set(false);
            const result2 = sharedValue.set(0);
          }
        },
        onProgress(arg0, arg1) {
          closure_1_3(arg0);
          closure_1_4(arg1);
        },
        onRecordingStarted: VoiceMessageUtils.triggerHaptic,
        onStartFailed: ToastUtils.showVoiceRecordingFailed,
        onFinished(AUTO_DISMISS) {
          return ref.current(AUTO_DISMISS);
        },
      };
      let obj = {
        requestPermission() {
          return removeVoiceActivityListener(6588).requestPermission(constants.AUDIO);
        },
        start(arg0) {
          closure_0 = arg0;
          return closure_1_4(function* () {
            if (c5 === 2) {
              c5 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp6 === 3) {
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
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    let t = tmp7;
                    const mediaEngine = ref.getMediaEngine();
                    tmp3();
                    t = function t(arg0) {
                      return closure_1_0(
                        Math.max(0, Math.min(closure_3_11, closure_3_11 * ((arg0 - -70) / (closure_3_10 - -70)))),
                      );
                    };
                    mediaEngine.on(t(dependencyMap[8]).MediaEngineEvent.VoiceActivity, t);
                    c3 = 1;
                    const obj4 = {
                      echoCancellation: ref.getEchoCancellation(),
                      echoCancellationPreEcho: false,
                      noiseSuppression: ref.getNoiseSuppression(),
                      automaticGainControlConfig: null,
                      noiseCancellation: null,
                    };
                    const obj5 = { enabled: ref.getAutomaticGainControl() };
                    obj4.automaticGainControlConfig = obj5;
                    obj4.noiseCancellation = ref.getNoiseCancellation();
                    c4 = 2;
                    c5 = 1;
                    const obj6 = { value: mediaEngine.startLocalAudioRecording(obj4), done: false };
                    return obj6;
                  }
                } else if (1 === tmp7) {
                  c3 = 0;
                  closure_128_0 = closure_2;
                  tmp3();
                  throw closure_128_0;
                } else if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 0;
                  c5 = 3;
                  const obj = { value, done: true };
                  return obj;
                } else {
                  c3 = 0;
                  c5 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
              } catch (tmp15) {
                closure_2 = tmp15;
                if (tmp4 === c3) {
                  c5 = tmp2;
                  throw tmp15;
                } else {
                  c4 = tmp;
                }
              }
            }
          })();
        },
        stop(arg0) {
          if (null != c0) {
            let mediaEngine = ref.getMediaEngine();
            mediaEngine.removeListener(guildId(5474).MediaEngineEvent.VoiceActivity, c0);
            c0 = null;
          }
          closure_0 = guildId(13233).generateBase64EncodedWaveform(arg0);
          const obj2 = guildId(13233);
          return new Promise((waveform) => {
            const timeout = setTimeout(() => waveform({ uri: "", durationSecs: 0, waveform }), 5000);
            mediaEngine = mediaEngine.getMediaEngine();
            const result = mediaEngine.stopLocalAudioRecording((uri, arg1) => {
              clearTimeout(closure_1);
              waveform({ uri, durationSecs: arg1 / 1000, waveform });
            });
          });
        },
      };
      return new SoundboardRecordingSessionDefault(
        {
          requestPermission() {
            return removeVoiceActivityListener(6588).requestPermission(constants.AUDIO);
          },
          start(arg0) {
            closure_0 = arg0;
            return closure_1_4(function* () {
              if (c5 === 2) {
                c5 = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp6 === 3) {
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
                      const obj3 = { value, done: true };
                      return obj3;
                    } else {
                      let t = tmp7;
                      const mediaEngine = ref.getMediaEngine();
                      tmp3();
                      t = function t(arg0) {
                        return closure_1_0(
                          Math.max(0, Math.min(closure_3_11, closure_3_11 * ((arg0 - -70) / (closure_3_10 - -70)))),
                        );
                      };
                      mediaEngine.on(t(dependencyMap[8]).MediaEngineEvent.VoiceActivity, t);
                      c3 = 1;
                      const obj4 = {
                        echoCancellation: ref.getEchoCancellation(),
                        echoCancellationPreEcho: false,
                        noiseSuppression: ref.getNoiseSuppression(),
                        automaticGainControlConfig: null,
                        noiseCancellation: null,
                      };
                      const obj5 = { enabled: ref.getAutomaticGainControl() };
                      obj4.automaticGainControlConfig = obj5;
                      obj4.noiseCancellation = ref.getNoiseCancellation();
                      c4 = 2;
                      c5 = 1;
                      const obj6 = { value: mediaEngine.startLocalAudioRecording(obj4), done: false };
                      return obj6;
                    }
                  } else if (1 === tmp7) {
                    c3 = 0;
                    closure_128_0 = closure_2;
                    tmp3();
                    throw closure_128_0;
                  } else if (arg0 === 1) {
                    c5 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c3 = 0;
                    c5 = 3;
                    const obj = { value, done: true };
                    return obj;
                  } else {
                    c3 = 0;
                    c5 = 3;
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                } catch (tmp15) {
                  closure_2 = tmp15;
                  if (tmp4 === c3) {
                    c5 = tmp2;
                    throw tmp15;
                  } else {
                    c4 = tmp;
                  }
                }
              }
            })();
          },
          stop(arg0) {
            if (null != c0) {
              let mediaEngine = ref.getMediaEngine();
              mediaEngine.removeListener(guildId(5474).MediaEngineEvent.VoiceActivity, c0);
              c0 = null;
            }
            closure_0 = guildId(13233).generateBase64EncodedWaveform(arg0);
            const obj2 = guildId(13233);
            return new Promise((waveform) => {
              const timeout = setTimeout(() => waveform({ uri: "", durationSecs: 0, waveform }), 5000);
              mediaEngine = mediaEngine.getMediaEngine();
              const result = mediaEngine.stopLocalAudioRecording((uri, arg1) => {
                clearTimeout(closure_1);
                waveform({ uri, durationSecs: arg1 / 1000, waveform });
              });
            });
          },
        },
        obj2,
      );
    }),
    1,
  )[0];
  let items1 = [first];
  const effect1 = noop.useEffect(() => () => first.cancel(), items1);
  let items2 = [first];
  const effect2 = noop.useEffect(() => {
    closure_0 = sharedValue.addEventListener("change", (event) => {
      let tmp = "inactive" !== event;
      if (tmp) {
        tmp = "background" !== event;
      }
      if (!tmp) {
        tmp = "recording" !== first.status;
      }
      if (!tmp) {
        first.cancel();
      }
    });
    return () => closure_0.remove();
  }, items2);
  let items3 = [first];
  const callback = noop.useCallback((isInDeleteZone) => {
    first.isInDeleteZone = isInDeleteZone;
    closure_5(isInDeleteZone);
    if ("recording" === first.status) {
      VoiceMessageUtils.triggerHaptic();
    }
  }, items3);
  let items4 = [first];
  const callback1 = noop.useCallback(() => {
    first.isInDeleteZone = false;
    closure_5(false);
    first.start();
  }, items4);
  const release = first.release;
  let result = 0.5 * analyticsSource(1500)().width;
  c13 = result;
  let items5 = [result, sharedValue1, callback1, callback, release];
  const memo = noop.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    items = [closure_15, sharedValue1, _mod1712.scheduleOnRN, callback1];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp4, tmp5, tmp6, tmp7] = items;
    class SoundboardRecordSoundActionSheetTsx1 {
      constructor(arg0) {
        if (arg0.numberOfTouches <= 1) {
          tmp = closure_0;
          flag = false;
          result = closure_0.set(false);
          tmp3 = closure_1;
          tmp4 = closure_2;
          tmp5 = closure_1(closure_2);
        }
        return;
      }
    }
    const items1 = [tmp5, tmp6, tmp7];
    SoundboardRecordSoundActionSheetTsx1.__closure = items1;
    SoundboardRecordSoundActionSheetTsx1.__workletHash = 6975061145497;
    SoundboardRecordSoundActionSheetTsx1.__initData = tmp4;
    const minDistanceResult = Gesture.Pan().minDistance(0);
    const items2 = [closure_16, c13, sharedValue1, _mod1712.scheduleOnRN, callback];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp8, tmp9, tmp10, tmp11, tmp12] = items2;
    class SoundboardRecordSoundActionSheetTsx2 {
      constructor(arg0) {
        tmp = arg0.absoluteX < closure_0;
        obj = closure_1;
        if (tmp !== closure_1.get()) {
          result = obj.set(tmp);
          tmp3 = closure_2;
          tmp4 = closure_3;
          tmp5 = closure_2(closure_3, tmp);
        }
        return;
      }
    }
    const items3 = [tmp9, tmp10, tmp11, tmp12];
    SoundboardRecordSoundActionSheetTsx2.__closure = items3;
    SoundboardRecordSoundActionSheetTsx2.__workletHash = 14014614172470;
    SoundboardRecordSoundActionSheetTsx2.__initData = tmp8;
    const onTouchesDownResult = Gesture.Pan().minDistance(0).onTouchesDown(SoundboardRecordSoundActionSheetTsx1);
    const items4 = [closure_17, _mod1712.scheduleOnRN, release];
    c0 = undefined;
    c1 = undefined;
    [tmp13, tmp14, tmp15] = items4;
    class SoundboardRecordSoundActionSheetTsx3 {
      constructor() {
        tmp = closure_0(closure_1);
        return;
      }
    }
    const items5 = [tmp14, tmp15];
    SoundboardRecordSoundActionSheetTsx3.__closure = items5;
    SoundboardRecordSoundActionSheetTsx3.__workletHash = 15070113102171;
    SoundboardRecordSoundActionSheetTsx3.__initData = tmp13;
    return Gesture.Pan()
      .minDistance(0)
      .onTouchesDown(SoundboardRecordSoundActionSheetTsx1)
      .onUpdate(SoundboardRecordSoundActionSheetTsx2)
      .onFinalize(SoundboardRecordSoundActionSheetTsx3);
  }, items5);
  const intl = guildId(1113).intl;
  let t = guildId(1113).t;
  const stringResult = intl.string("idle" !== tmp5 ? t.hHBkuG : t["/VJ/Sp"]);
  let obj2 = guildId(1659);
  let first1 = tmp23;
  ({ accessibilityActions, onAccessibilityAction } = analyticsSource(9237)(() => {
    if ("idle" === first.status) {
      first.start();
    } else {
      first.finish();
    }
  }, stringResult));
  if ("recording" === tmp5) {
    first1 = tmp8[0];
  }
  let obj3 = { header: null, children: null };
  let obj4 = { title: null };
  const intl2 = tmp9(1113).intl;
  obj4.title = intl2.string(guildId(1113).t["/VJ/Sp"]);
  obj3.header = release(guildId(7651).BottomSheetTitleHeader, obj4);
  let tmp26Result = null;
  if ("idle" !== tmp5) {
    tmp26Result = tmp26(tmp2(13668), { wakeLockKey: "SoundboardRecordSoundActionSheet" });
  }
  const items6 = [tmp26Result];
  let obj5 = { style: tmp.body, children: null };
  let obj6 = { style: tmp.row, children: null };
  const obj7 = { style: tmp.pill, children: null };
  if ("idle" !== tmp5) {
    const obj8 = { isRecording: tmp23, initialAnimation: sharedValue, recording: null, leftAccessory: null };
    const obj9 = {
      waveform: tmp6[0],
      durationMillis: tmp7[0],
      maxDurationMillis: 1000 * tmp9(20650).MAX_RECORDING_SECONDS,
    };
    obj8.recording = obj9;
    const obj10 = { style: tmp.trashButton, children: null };
    const obj11 = {
      icon: tmp2(5979),
      variant: null,
      size: "sm",
      maxFontSizeMultiplier: 2,
      accessibilityLabel: null,
      onPress: null,
    };
    let str = "tertiary";
    if (first1) {
      str = "destructive";
    }
    obj11.variant = str;
    const intl4 = tmp9(1113).intl;
    obj11.accessibilityLabel = intl4.string(tmp9(1113).t.sYNW2u);
    obj11.onPress = function onPress() {
      return first.cancel();
    };
    obj10.children = tmp26(tmp9(8100).IconButton, obj11);
    obj8.leftAccessory = tmp26(tmp28, obj10);
    let tmp26Result2 = tmp26(tmp2(13670), obj8);
    const tmp2Result = tmp2(13670);
  } else {
    const obj12 = { style: tmp.idlePill, children: null };
    const obj13 = { variant: "body-md/medium", color: "text-muted", children: null };
    const intl3 = tmp9(1113).intl;
    const obj14 = { maxSeconds: tmp9(20650).MAX_RECORDING_SECONDS };
    obj13.children = intl3.formatToPlainString(tmp9(1113).t.TYmU48, obj14);
    obj12.children = tmp26(tmp9(5762).Text, obj13);
    tmp26Result2 = tmp26(tmp28, obj12);
  }
  obj7.children = tmp26Result2;
  const items7 = [release(sharedValue1, obj7)];
  const obj15 = { gesture: memo, children: null };
  const obj16 = { style: tmp.recordButton, children: null };
  const obj17 = {
    icon: analyticsSource(12648),
    variant: null,
    size: "lg",
    accessibilityLabel: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    onPress: null,
  };
  let str2 = "primary";
  if (first1) {
    str2 = "secondary";
  }
  obj17.variant = str2;
  obj17.accessibilityLabel = stringResult;
  obj17.accessibilityActions = accessibilityActions;
  obj17.onAccessibilityAction = onAccessibilityAction;
  obj17.onPress = function onPress() {};
  obj16.children = release(guildId(8100).IconButton, obj17);
  obj15.children = release(sharedValue1, obj16);
  items7[1] = release(guildId(7023).GestureDetector, obj15);
  obj6.children = items7;
  const items8 = [c13(sharedValue1, obj6)];
  let str3 = "text-muted";
  if (first1) {
    str3 = "text-feedback-critical";
  }
  const obj18 = { variant: "body-sm/medium", color: str3, maxFontSizeMultiplier: 2, style: tmp.hint, children: null };
  const intl5 = tmp9(1113).intl;
  const t2 = tmp9(1113).t;
  obj18.children = intl5.string(first1 ? t2.KQzTQ4 : t2.XwItTs);
  items8[1] = release(guildId(5762).Text, obj18);
  obj5.children = items8;
  items6[1] = c13(sharedValue1, obj5);
  obj3.children = items6;
  return c13(guildId(7708).ActionSheet, obj3);
}
