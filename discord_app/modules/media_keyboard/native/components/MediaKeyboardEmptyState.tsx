// discord_app/modules/media_keyboard/native/components/MediaKeyboardEmptyState.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import BottomSheetModal from "../../../../../_runtime/07159_BottomSheetModal.js";
import SettingsIcon from "../../../../design/components/Icon/native/redesign/generated/SettingsIcon.tsx";
import CameraIcon from "../../../../design/components/Icon/native/redesign/generated/CameraIcon.tsx";
import _modDef11939 from "../../../../../_runtime/metro/11939__.js";
import _modDef11940 from "../../../../../_runtime/metro/11940__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
class MediaKeyboardEmptyState {
  constructor(arg0) {
    closure_0 = undefined;
    ({ actionIcon, actionLabel, actionPress, imageSource, label } = global);
    tmp = closure_7();
    tmp2 = closure_0;
    tmp3 = closure_2;
    obj = closure_0(closure_2[6]);
    bottomSheetInternal = obj.useBottomSheetInternal();
    ({ animatedContainerHeight, animatedPosition } = bottomSheetInternal);
    obj2 = closure_0(closure_2[7]);
    sharedValue = obj2.useSharedValue(0);
    closure_0 = sharedValue;
    obj3 = closure_0(closure_2[7]);
    items = [, , , ,];
    items[0] = closure_8;
    items[1] = animatedContainerHeight;
    items[2] = animatedPosition;
    items[3] = sharedValue;
    items[4] = 240;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    [tmp6, tmp7, tmp8, tmp9, tmp10] = items;
    class MediaKeyboardEmptyStateTsx1 {
      constructor() {
        value = closure_0.get();
        diff = value - closure_1.get();
        value1 = closure_2.get();
        display = "none";
        if (value1 > 0) {
          tmp4 = closure_3;
          display = "none";
          if (diff >= value1 + closure_3) {
            display = "flex";
          }
        }
        return { display };
      }
    }
    items1 = [, , ,];
    items1[0] = tmp7;
    items1[1] = tmp8;
    items1[2] = tmp9;
    items1[3] = tmp10;
    MediaKeyboardEmptyStateTsx1.__closure = items1;
    MediaKeyboardEmptyStateTsx1.__workletHash = 354344232588;
    MediaKeyboardEmptyStateTsx1.__initData = tmp6;
    obj1 = { style: null, children: null };
    items2 = [,];
    ({ container: arr3[0], stack: arr3[1] } = tmp);
    obj1.style = items2;
    animatedStyle = obj3.useAnimatedStyle(MediaKeyboardEmptyStateTsx1);
    obj8 = { style: animatedStyle, children: jsx(closure_1(tmp3[8]), { source: imageSource }) };
    items3 = [,];
    items3[0] = jsx(closure_1(tmp3[7]).View, obj8);
    obj9 = {
      style: tmp.stack,
      onLayout(nativeEvent) {
        return _undefined.set(nativeEvent.nativeEvent.layout.height);
      },
      children: null,
    };
    obj10 = { variant: "body-sm/semibold", color: "text-muted", style: tmp.label, children: label };
    items4 = [,];
    items4[0] = jsx(tmp2(tmp3[9]).Text, obj10);
    items4[1] = jsx(tmp2(tmp3[10]).Button, { icon: actionIcon, size: "sm", text: actionLabel, onPress: actionPress });
    obj9.children = items4;
    items3[1] = jsxs(View, obj9);
    obj1.children = items3;
    return jsxs(View, obj1);
  }
}
const View = fn(17).View;
const NativePermissionStatus = fn(6745).NativePermissionStatus;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5396);
let obj2 = {
  container: { marginHorizontal: nativeDefault.space.PX_8, marginVertical: nativeDefault.space.PX_24 },
  stack: null,
  label: null,
};
let obj3 = { marginHorizontal: nativeDefault.space.PX_8, marginVertical: nativeDefault.space.PX_24 };
obj2.stack = { gap: nativeDefault.space.PX_16, alignItems: "center" };
obj2.label = { textAlign: "center" };
const metroImportDefault = createStyles.createStyles(obj2);
let closure_8 = {
  code: "(function MediaKeyboardEmptyStateTsx1(){let[animatedContainerHeight,animatedPosition,contentHeight,FIXED_HEIGHT_WITH_ILLUSTRATION]=this.__closure;const sheetHeight=animatedContainerHeight.get()-animatedPosition.get();const height=contentHeight.get();return{display:height>0&&sheetHeight>=height+FIXED_HEIGHT_WITH_ILLUSTRATION?'flex':'none'};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/media_keyboard/native/components/MediaKeyboardEmptyState.tsx");

export default MediaKeyboardEmptyState;
export function getMediaEmptyStateComponentOrNull(photosEmpty) {
  ({ photoPermissionStatus, showCameraButton } = photosEmpty);
  if (showCameraButton === undefined) {
    showCameraButton = true;
  }
  if (photoPermissionStatus !== NativePermissionStatus.DENIED) {
    if (photoPermissionStatus !== NativePermissionStatus.RESTRICTED) {
      if (photosEmpty.photosEmpty) {
        if (photoPermissionStatus === NativePermissionStatus.LIMITED) {
          const obj2 = {
            actionIcon: hasOwnProperty(SettingsIcon.SettingsIcon, { color: "white", size: "sm" }),
            actionLabel: null,
            actionPress: null,
            imageSource: null,
            label: null,
          };
          const intl3 = util.intl;
          obj2.actionLabel = intl3.string(util.t.JuXTi6);
          obj2.actionPress = tmp2;
          obj2.imageSource = _modDef11939;
          const intl4 = util.intl;
          obj2.label = intl4.string(util.t["5g7NcN"]);
          return hasOwnProperty(MediaKeyboardEmptyState, obj2);
        } else if (showCameraButton) {
          const obj = {
            actionIcon: hasOwnProperty(CameraIcon.CameraIcon, { color: "white", size: "sm" }),
            actionLabel: null,
            actionPress: null,
            imageSource: null,
            label: null,
          };
          const intl = util.intl;
          obj.actionLabel = intl.string(util.t.tpoWUd);
          obj.actionPress = tmp;
          obj.imageSource = _modDef11940;
          const intl2 = util.intl;
          obj.label = intl2.string(util.t.YOvRBZ);
          return hasOwnProperty(MediaKeyboardEmptyState, obj);
        }
      }
    }
  }
  const obj3 = {
    actionIcon: hasOwnProperty(SettingsIcon.SettingsIcon, { color: "white", size: "sm" }),
    actionLabel: null,
    actionPress: null,
    imageSource: null,
    label: null,
  };
  const intl5 = util.intl;
  obj3.actionLabel = intl5.string(util.t["457oeG"]);
  obj3.actionPress = photosEmpty.onPressPrivacySettings;
  obj3.imageSource = _modDef11939;
  const intl6 = util.intl;
  obj3.label = intl6.string(util.t["8p9jGu"]);
  return hasOwnProperty(MediaKeyboardEmptyState, obj3);
}
