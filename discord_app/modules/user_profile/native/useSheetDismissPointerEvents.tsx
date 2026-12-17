// discord_app/modules/user_profile/native/useSheetDismissPointerEvents.tsx
import _mod1661 from "../../../../_runtime/metro/01661__.js";
import BottomSheetModal from "../../../../_runtime/07081_BottomSheetModal.js";
import LegacyBaseButton from "../../../../_runtime/07109_LegacyBaseButton.js";
import size from "../../../../_runtime/metro/00002__.js";

let closure_2 = {
  code: "(function useSheetDismissPointerEventsTsx1(){let[contentGestureState,workletStateActive,handleGestureState]=this.__closure;var _contentGestureState,_handleGestureState;const isDragging=((_contentGestureState=contentGestureState)===null||_contentGestureState===void 0?void 0:_contentGestureState.get())===workletStateActive||((_handleGestureState=handleGestureState)===null||_handleGestureState===void 0?void 0:_handleGestureState.get())===workletStateActive;return{pointerEvents:isDragging?'none':'box-none'};})",
};
const result = size.fileFinishedImporting("modules/user_profile/native/useSheetDismissPointerEvents.tsx");

export default function useSheetDismissPointerEvents() {
  const bottomSheetInternal = BottomSheetModal.useBottomSheetInternal(true);
  let prop;
  if (bottomSheetInternal != null) {
    prop = bottomSheetInternal.animatedContentGestureState;
  }
  let prop1;
  if (bottomSheetInternal != null) {
    prop1 = bottomSheetInternal.animatedHandleGestureState;
  }
  items = [_undefined2, prop, LegacyBaseButton.State.ACTIVE, prop1];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp6, tmp7, tmp8, tmp9] = items;
  function useSheetDismissPointerEventsTsx1() {
    value = undefined;
    if (_undefined != null) {
      value = _undefined.get();
    }
    if (value === c1) {
      let pointerEvents = "none";
    } else {
      let value2;
      if (_undefined2 != null) {
        value2 = _undefined2.get();
      }
      pointerEvents = "box-none";
    }
    return { pointerEvents };
  }
  const items1 = [tmp7, tmp8, tmp9];
  useSheetDismissPointerEventsTsx1.__closure = items1;
  useSheetDismissPointerEventsTsx1.__workletHash = 5436989139417;
  useSheetDismissPointerEventsTsx1.__initData = tmp6;
  return _mod1661.useAnimatedStyle(useSheetDismissPointerEventsTsx1);
}
