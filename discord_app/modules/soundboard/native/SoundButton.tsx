// discord_app/modules/soundboard/native/SoundButton.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../_runtime/metro/01662__.js";
import spring_spring from "../../../design/animation/reanimated/spring/spring.tsx";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import EmojiDefault from "../../emojis/native/Emoji.tsx";
import getSoundboardEmojiUrlDefault from "utils/getSoundboardEmojiUrl.tsx";
import openSoundboardSoundPreviewActionSheetDefault from "utils/openSoundboardSoundPreviewActionSheet.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const module_1662_mod = _mod1662;

require = fn;
function useAnimation(arg0) {
  ({ scaleFactors, sharedValues } = arg0);
  ({ playingAnimationDelay, pressedRotationDegrees } = arg0);
  ({ playing, pressed } = sharedValues);
  ({ playing: playing2, pressed: pressed2 } = scaleFactors);
  items = [
    closure_15,
    pressed,
    playing,
    _mod1662.withDelay,
    playingAnimationDelay,
    spring_spring.withSpring,
    _mod1662.interpolate,
    playing2,
    closure_12,
    pressed2,
    pressedRotationDegrees,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  [tmp, tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
  class SoundButtonTsx1 {
    constructor() {
      obj = closure_0;
      obj2 = closure_1;
      value = closure_0.get();
      num = closure_3;
      tmp2 = closure_1.get() > 0;
      tmp3 = closure_2;
      if (closure_3 == null) {
        num = 0;
      }
      tmp4 = closure_5;
      items = [1];
      items[1] = closure_6;
      tmp3Result = tmp3(num, closure_4(closure_5(obj2.get(), [0, 1], items), closure_7));
      items1 = [1];
      items1[1] = closure_8;
      tmp6 = closure_4(closure_5(obj.get(), [0, 1], items1), closure_7);
      tmp7 = tmp6;
      if (0 === value) {
        tmp7 = tmp6;
        if (tmp2) {
          tmp7 = tmp3Result;
        }
      }
      items2 = [,];
      items2[0] = { scale: tmp7 };
      num2 = closure_9;
      value1 = obj.get();
      if (closure_9 == null) {
        num2 = 0;
      }
      obj1 = { transform: null };
      obj5 = { rotate: null };
      items3 = [0];
      items3[1] = num2;
      obj5.rotate = "" + tmp4(value1, [0, 1], items3) + "deg";
      items2[1] = obj5;
      obj1.transform = items2;
      return obj1;
    }
  }
  let items1 = [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11];
  SoundButtonTsx1.__closure = items1;
  SoundButtonTsx1.__workletHash = 11812333324229;
  SoundButtonTsx1.__initData = tmp;
  return _mod1662.useAnimatedStyle(SoundButtonTsx1);
}
function SoundButtonEmoji(arg0) {
  ({ sound, sharedValues } = arg0);
  const tmp = closure_13();
  const obj = { style: null, children: null };
  items = [tmp.emojiWrapper, useAnimation({ sharedValues, scaleFactors: { pressed: 0.8, playing: 1.2 } })];
  obj.style = items;
  const obj2 = {
    style: useAnimation({
      sharedValues,
      scaleFactors: { pressed: 0.7200000000000001, playing: 1.08 },
      playingAnimationDelay: 100,
      pressedRotationDegrees: -15,
    }),
    children: null,
  };
  const obj3 = { fastImageStyle: tmp.emoji, textEmojiStyle: tmp.emoji, src: null, name: null };
  const tmp2 = useAnimation({ sharedValues, scaleFactors: { pressed: 0.8, playing: 1.2 } });
  obj3.src = getSoundboardEmojiUrlDefault(sound, 24);
  let str = sound.emojiName;
  if (str == null) {
    str = "";
  }
  obj3.name = str;
  obj2.children = timestampProducer(EmojiDefault, obj3);
  obj.children = timestampProducer(closure_8, obj2);
  return timestampProducer(closure_8, obj);
}
function NewSoundSheen(startTime) {
  startTime = startTime.startTime;
  _require = startTime;
  let token;
  let str;
  const tmp = closure_13();
  const sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(0);
  let obj = require("../../../../_runtime/metro/01662__.js");
  items = [
    closure_18,
    require("../../../../_runtime/metro/01662__.js").interpolate,
    sharedValue,
    startTime.buttonWidth,
  ];
  _require = undefined;
  importDefault = undefined;
  token = undefined;
  [tmp5, tmp6, tmp7, tmp8] = items;
  class SoundButtonTsx2 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateX: null };
      items = [,];
      items[0] = -closure_2;
      items[1] = closure_2;
      obj1.translateX = closure_0(closure_1.get(), [0, 1], items);
      items1 = [];
      items1[0] = obj1;
      obj.transform = items1;
      return obj;
    }
  }
  let items1 = [tmp6, tmp7, tmp8];
  SoundButtonTsx2.__closure = items1;
  SoundButtonTsx2.__workletHash = 13807280765854;
  SoundButtonTsx2.__initData = tmp5;
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(SoundButtonTsx2);
  let obj2 = require("../../../../_runtime/metro/01662__.js");
  token = require("useToken").useToken(require("native").colors.BACKGROUND_MOD_STRONG);
  const tmp10 = importDefault;
  const tmp2Result = require("useToken");
  str = require("utils/ColorUtils").hex2rgb(token, 0);
  if (str == null) {
    str = "transparent";
  }
  const items2 = [str, token];
  const items3 = [startTime, sharedValue];
  const memo = str.useMemo(() => {
    items = [str, token, str];
    return items;
  }, items2);
  const effect = str.useEffect(() => {
    const bound = Math.max(0, Date.now() - c0);
    let num = 0;
    if (bound >= 100) {
      const _Math = Math;
      num = Math.ceil(bound / duration);
    }
    const diff = 2 - num;
    if (diff > 0) {
      let num2 = 0;
      if (0 !== num) {
        num2 = num * duration - bound;
      }
      const obj = _mod1662;
      const obj2 = _mod1662;
      const obj3 = _mod1662;
      const withTimingResult = timing_timing.withTiming(0, { duration: 0 });
      const obj6 = { duration, easing: null };
      const Easing = _mod1662.Easing;
      obj6.easing = Easing.inOut(_mod1662.Easing.ease);
      const result = _undefined2.set(
        obj.withDelay(
          num2,
          obj2.withRepeat(obj3.withSequence(withTimingResult, timing_timing.withTiming(1, obj6)), diff),
        ),
      );
      return () => c0(token[4]).cancelAnimation(_undefined2);
    }
  }, items3);
  let obj3 = { style: tmp.newSheenClip, pointerEvents: "none", children: null };
  let obj4 = {
    style: null,
    children: closure_6(tmp10(token[15]), {
      style: closure_4.absoluteFill,
      colors: memo,
      locations,
      useAngle: true,
      angle: 110,
      angleCenter,
    }),
  };
  const items4 = [closure_4.absoluteFill, animatedStyle];
  obj4.style = items4;
  obj3.children = closure_6(closure_8, obj4);
  return closure_6(View, obj3);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: closure_4, View } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
let module_1662 = module_1662_mod;
let closure_8 = module_1662.createAnimatedComponent(View);
const locations = [0.3, 0.5, 0.7];
const angleCenter = { x: 0.5, y: 0.5 };
let c11 = 1500;
let closure_12 = { damping: 10, stiffness: 300, mass: 1 };
const createStyles = fn(5398);
let obj = {
  button: null,
  buttonPressed: null,
  buttonDisabled: null,
  buttonPlaying: null,
  playingBackground: null,
  newBackground: null,
  newSheenClip: null,
  emoji: null,
  emojiWrapper: null,
  text: null,
  textPlaying: null,
  lock: null,
};
const merged = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj.button = {
  marginTop: 4,
  height: fn(19285).SOUND_BUTTON_HEIGHT,
  backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
};
let obj2 = {
  marginTop: 4,
  height: fn(19285).SOUND_BUTTON_HEIGHT,
  backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
};
obj.buttonPressed = { backgroundColor: nativeDefault.colors.CARD_PRIMARY_PRESSED_BG };
obj.buttonDisabled = { opacity: 0.5 };
let obj4 = { backgroundColor: nativeDefault.colors.CARD_PRIMARY_PRESSED_BG };
obj.buttonPlaying = {
  borderStyle: "solid",
  borderWidth: 2,
  borderColor: nativeDefault.colors.REDESIGN_INPUT_CONTROL_SELECTED,
};
const rect = {
  position: "absolute",
  top: 0,
  bottom: 0,
  start: 0,
  end: 0,
  backgroundColor: nativeDefault.colors.CARD_SECONDARY_BG,
  borderRadius: nativeDefault.radii.lg - 2,
};
obj.playingBackground = rect;
const rect1 = {
  position: "absolute",
  top: 0,
  bottom: 0,
  start: 0,
  end: 0,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
  borderRadius: nativeDefault.radii.lg - 1,
};
obj.newBackground = rect1;
const rect2 = {
  position: "absolute",
  top: 0,
  bottom: 0,
  start: 0,
  end: 0,
  overflow: "hidden",
  borderRadius: nativeDefault.radii.lg - 1,
};
obj.newSheenClip = rect2;
const PlatformUtils = fn(1383);
let num;
if (PlatformUtils.isIOS()) {
  num = 24;
}
obj.emoji = { height: 24, width: 24, fontSize: num, lineHeight: 28 };
let size = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: 40,
  width: 40,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
  backgroundSize: 32,
  borderRadius: nativeDefault.radii.round,
  marginBottom: 8,
};
obj.emojiWrapper = size;
obj.text = { marginHorizontal: 8 };
obj.textPlaying = { marginHorizontal: 6 };
const size1 = {
  position: "absolute",
  top: nativeDefault.space.PX_12,
  end: nativeDefault.space.PX_12,
  width: 12,
  height: 12,
  tintColor: nativeDefault.colors.WHITE,
};
obj.lock = size1;
let closure_13 = createStyles.createStyles(obj);
let module_1662 = module_1662_mod;
let closure_14 = module_1662.createAnimatedComponent(fn(7031).PressableOpacity);
let closure_15 = {
  code: '(function SoundButtonTsx1(){let[workletAnimationConfigSharedValuesPressed,workletAnimationConfigSharedValuesPlaying,withDelay,workletAnimationConfigPlayingAnimationDelay,withSpring,interpolate,workletAnimationConfigScaleFactorsPlaying,SPRING_CONFIG,workletAnimationConfigScaleFactorsPressed,workletAnimationConfigPressedRotationDegrees]=this.__closure;var _workletAnimationConf,_workletAnimationConf2;const isNotPressed=workletAnimationConfigSharedValuesPressed.get()===0;const isPlaying=workletAnimationConfigSharedValuesPlaying.get()>0;const shouldDoPlayingAnimation=isNotPressed&&isPlaying;const playingAnimationScaleValue=withDelay((_workletAnimationConf=workletAnimationConfigPlayingAnimationDelay)!==null&&_workletAnimationConf!==void 0?_workletAnimationConf:0,withSpring(interpolate(workletAnimationConfigSharedValuesPlaying.get(),[0,1],[1,workletAnimationConfigScaleFactorsPlaying]),SPRING_CONFIG));const pressedAnimationScaleValue=withSpring(interpolate(workletAnimationConfigSharedValuesPressed.get(),[0,1],[1,workletAnimationConfigScaleFactorsPressed]),SPRING_CONFIG);const rotationScaleValue=interpolate(workletAnimationConfigSharedValuesPressed.get(),[0,1],[0,(_workletAnimationConf2=workletAnimationConfigPressedRotationDegrees)!==null&&_workletAnimationConf2!==void 0?_workletAnimationConf2:0]);return{transform:[{scale:shouldDoPlayingAnimation?playingAnimationScaleValue:pressedAnimationScaleValue},{rotate:rotationScaleValue+"deg"}]};})',
};
let closure_18 = {
  code: "(function SoundButtonTsx2(){let[interpolate,progress,buttonWidth]=this.__closure;return{transform:[{translateX:interpolate(progress.get(),[0,1],[-buttonWidth,buttonWidth])}]};})",
};
let obj5 = { borderStyle: "solid", borderWidth: 2, borderColor: nativeDefault.colors.REDESIGN_INPUT_CONTROL_SELECTED };
size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/SoundButton.tsx");

export const NEW_SOUND_SHEEN_TOTAL_MS = 3000;
export const SoundButton = noop.memo(function SoundButtonComponent(sound) {
  sound = sound.sound;
  let isPlayingSound = sound;
  const channel = sound.channel;
  let sharedValue = channel;
  let flag = sound.isSectionLocked;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = sound.isNew;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ newSheenStartTime, onPress } = sound);
  let sharedValue1 = onPress;
  const buttonWidth = isPlayingSound(sharedValue1[16]).useSoundButtonStyleConfig().buttonWidth;
  let tmp3 = null != sound.emojiId || null != sound.emojiName;
  const tmp4 = closure_13();
  const tmp5 = sharedValue(sharedValue1[17])(sound, channel.id);
  const playSoundboardSound = tmp5.playSoundboardSound;
  isPlayingSound = tmp5.isPlayingSound;
  const obj = isPlayingSound(sharedValue1[16]);
  const analyticsLocations = sharedValue(sharedValue1[18])(sharedValue(tmp2[19]).SOUNDBOARD_BUTTON).analyticsLocations;
  const tmp6 = sharedValue(sharedValue1[18]);
  const soundboardSoundLock = isPlayingSound(sharedValue1[20]).useSoundboardSoundLock(sound, channel);
  let isLocked = soundboardSoundLock.isLocked;
  const onLockedPress = soundboardSoundLock.onLockedPress;
  items = [analyticsLocations, onLockedPress, playSoundboardSound, isLocked, onPress, sound];
  sharedValue1 = undefined;
  const callback = playSoundboardSound.useCallback(() => {
    if (isLocked) {
      onLockedPress();
    } else if (null != sharedValue1) {
      tmp(isPlayingSound);
    } else {
      playSoundboardSound(analyticsLocations);
    }
  }, items);
  const tmpResult = isPlayingSound(sharedValue1[20]);
  sharedValue = isPlayingSound(sharedValue1[4]).useSharedValue(0);
  const tmpResult3 = isPlayingSound(sharedValue1[4]);
  sharedValue1 = isPlayingSound(sharedValue1[4]).useSharedValue(0);
  const items1 = [sharedValue];
  const items2 = [sharedValue];
  const callback1 = playSoundboardSound.useCallback(() => {
    const result = sharedValue.set(1);
  }, items1);
  const items3 = [isPlayingSound, sharedValue1, sharedValue];
  const callback2 = playSoundboardSound.useCallback(() => {
    const result = sharedValue.set(0);
  }, items2);
  const effect = playSoundboardSound.useEffect(() => {
    let num = 0;
    if (isPlayingSound) {
      num = 1;
    }
    const result = sharedValue1.set(num);
  }, items3);
  const obj2 = { pressed: sharedValue, playing: sharedValue1 };
  const pressed = obj2.pressed;
  const tmpResult4 = isPlayingSound(sharedValue1[4]);
  const items4 = [channel, sound, analyticsLocations];
  const tmp14 = useAnimation({ sharedValues: obj2, scaleFactors: { pressed: 0.95, playing: 1.05 } });
  const items5 = [tmp4.button, { width: buttonWidth }, , , , ,];
  let buttonPressed = null;
  const callback3 = playSoundboardSound.useCallback(() => {
    openSoundboardSoundPreviewActionSheetDefault(
      sharedValue,
      isPlayingSound,
      analyticsLocations[analyticsLocations.length - 1],
    );
  }, items4);
  if (tmp15) {
    buttonPressed = tmp4.buttonPressed;
  }
  items5[2] = buttonPressed;
  items5[3] = tmp14;
  let buttonPlaying = null;
  if (isPlayingSound) {
    buttonPlaying = tmp4.buttonPlaying;
  }
  items5[4] = buttonPlaying;
  let buttonDisabled = null;
  if (isLocked) {
    buttonDisabled = null;
    if (!flag) {
      buttonDisabled = tmp4.buttonDisabled;
    }
  }
  const obj3 = {
    style: items5,
    accessibilityRole: "button",
    accessibilityLabel: null,
    accessibilityHint: null,
    onPressIn: null,
    onPressOut: null,
    onPress: null,
    onLongPress: null,
    children: null,
  };
  items5[5] = buttonDisabled;
  items5[6] = sound.style;
  const name = sound.name;
  if (flag2) {
    const intl = tmp(tmp2[22]).intl;
    const _HermesInternal = HermesInternal;
    let combined = "" + name + ", " + intl.string(tmp(tmp2[22]).t.y2b7CA);
  } else {
    combined = name;
  }
  obj3.accessibilityLabel = combined;
  obj3.accessibilityHint = soundboardSoundLock.lockedAccessibilityHint;
  obj3.onPressIn = callback1;
  obj3.onPressOut = callback2;
  obj3.onPress = callback;
  let tmp25;
  if (null == onPress) {
    tmp25 = callback3;
  }
  obj3.onLongPress = tmp25;
  let tmp26 = isPlayingSound;
  if (isPlayingSound) {
    const obj4 = { style: tmp4.playingBackground };
    tmp26 = onLockedPress(tmp18, obj4);
  }
  const items6 = [tmp26, , , ,];
  let tmp28 = flag2;
  if (flag2) {
    tmp28 = !isPlayingSound;
  }
  if (tmp28) {
    const obj5 = { style: tmp4.newBackground };
    tmp28 = onLockedPress(tmp18, obj5);
  }
  items6[1] = tmp28;
  if (flag2) {
    flag2 = !isPlayingSound;
  }
  if (flag2) {
    flag2 = null != newSheenStartTime;
  }
  if (flag2) {
    const obj6 = { startTime: newSheenStartTime, buttonWidth };
    flag2 = onLockedPress(NewSoundSheen, obj6);
  }
  items6[2] = flag2;
  if (tmp3) {
    const obj7 = { sharedValues: obj2, sound };
    tmp3 = onLockedPress(SoundButtonEmoji, obj7);
  }
  items6[3] = tmp3;
  const items7 = [tmp4.text];
  let textPlaying = null;
  if (isPlayingSound) {
    textPlaying = tmp4.textPlaying;
  }
  items7[1] = textPlaying;
  items6[4] = onLockedPress(isPlayingSound(sharedValue1[23]).Text, {
    lineClamp: 1,
    style: items7,
    variant: "body-sm/semibold",
    children: sound.name,
  });
  obj3.children = items6;
  const children = [closure_7(closure_14, obj3)];
  if (isLocked) {
    isLocked = !flag;
  }
  if (isLocked) {
    const obj9 = { style: tmp4.lock };
    isLocked = tmp34(tmp(tmp2[24]).LockIcon, obj9);
  }
  children[1] = isLocked;
  return closure_7(isLocked, { children });
});
