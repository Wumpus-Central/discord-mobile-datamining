// discord_app/modules/media_keyboard/native/MediaKeyboardButtonIcon.tsx
import KeyboardTypes from "../../keyboard/native/KeyboardTypes.tsx";
import _mod1661 from "../../../../_runtime/metro/01661__.js";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import useKeyboardTypeDefault from "../../keyboard/native/useKeyboardType.tsx";
import timingPresets from "../../../design/animation/reanimated/timing/timingPresets.tsx";
import PlusLargeIcon from "../../../design/components/Icon/native/redesign/generated/PlusLargeIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const _modDef1661 = _mod1661;

require = fn;
const jsx = fn(21).jsx;
let closure_4 = {
  code: "(function MediaKeyboardButtonIconTsx1(){let[keyboard,workletKeyboardTypesMedia,workletKeyboardTypesAppLauncher,withTiming,timingStandard]=this.__closure;const isActive=keyboard===workletKeyboardTypesMedia||keyboard===workletKeyboardTypesAppLauncher;return{transform:[{rotate:withTiming(isActive?'45deg':'0deg',timingStandard)}]};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/media_keyboard/native/MediaKeyboardButtonIcon.tsx");

export function MediaKeyboardButtonIcon(arg0) {
  if (arg0 == null) {
    throw new TypeError("Cannot destructure 'undefined' or 'null'.");
  } else {
    const merged = Object.assign(arg0, undefined);
    const tmp16 = useKeyboardTypeDefault();
    items = [
      closure_4,
      tmp16,
      KeyboardTypes.KeyboardTypes.MEDIA,
      KeyboardTypes.KeyboardTypes.APP_LAUNCHER,
      timing_timing.withTiming,
      timingPresets.timingStandard,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp, tmp2, tmp3, tmp4, tmp5, tmp6] = items;
    class MediaKeyboardButtonIconTsx1 {
      constructor() {
        tmp = closure_3;
        if (closure_0 === closure_1) {
          str = "45deg";
        } else {
          tmp3 = closure_2;
          str = "0deg";
        }
        obj = { transform: null };
        obj1 = { rotate: tmp(str, closure_4) };
        items = [];
        items[0] = obj1;
        obj.transform = items;
        return obj;
      }
    }
    const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6];
    MediaKeyboardButtonIconTsx1.__closure = items1;
    MediaKeyboardButtonIconTsx1.__workletHash = 17109388469096;
    MediaKeyboardButtonIconTsx1.__initData = tmp;
    const animatedStyle = _mod1661.useAnimatedStyle(MediaKeyboardButtonIconTsx1);
    let obj = { style: animatedStyle, children: null };
    const obj2 = {};
    const merged1 = Object.assign(merged);
    obj.children = jsx(PlusLargeIcon.PlusLargeIcon, {});
    return jsx(_modDef1661.View, { style: animatedStyle, children: null });
  }
}
