// discord_app/modules/user_profile/native/UserProfileAnimatedFloatingUpsell.tsx
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1659 from "../../../../_runtime/metro/01659__.js";
import spring_spring from "../../../design/animation/reanimated/spring/spring.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const _modDef1659 = _mod1659;

require = fn;
const jsx = fn(21).jsx;
let closure_4 = { mass: 1, damping: 25, stiffness: 400, overshootClamping: false };
const createStyles = fn(5238);
let closure_5 = createStyles.createStyles((bottom) => {
  const obj = { container: { position: "absolute", bottom, start: 0, end: 0 } };
  return obj;
});
let closure_6 = {
  code: "(function UserProfileAnimatedFloatingUpsellTsx1(){let[isVisible,withSpring,FLOATING_UPSELL_SPRING,DISMISSED_TRANSLATE_Y,DISMISSED_SCALE]=this.__closure;const visible=isVisible.get();return{opacity:withSpring(visible?1:0,FLOATING_UPSELL_SPRING),transform:[{translateY:withSpring(visible?0:DISMISSED_TRANSLATE_Y,FLOATING_UPSELL_SPRING)},{scale:withSpring(visible?1:DISMISSED_SCALE,FLOATING_UPSELL_SPRING)}]};})",
};
let closure_7 = {
  code: "(function UserProfileAnimatedFloatingUpsellTsx2(){let[isVisible]=this.__closure;const visible=isVisible.get();return{pointerEvents:visible?'box-none':'none',accessibilityElementsHidden:!visible,importantForAccessibility:visible?'auto':'no-hide-descendants'};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileAnimatedFloatingUpsell.tsx");

export default function UserProfileAnimatedFloatingUpsell(children) {
  const isVisible = children.isVisible;
  const tmp3 = closure_5(useSafeAreaInsetsDefault().bottom);
  items = [closure_6, isVisible, spring_spring.withSpring, closure_4, 60, 0.9];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10] = items;
  class UserProfileAnimatedFloatingUpsellTsx1 {
    constructor() {
      value = closure_0.get();
      tmp2 = closure_1;
      num = 0;
      if (value) {
        num = 1;
      }
      obj = { opacity: tmp2(num, closure_2), transform: null };
      tmp3 = closure_2;
      num2 = 0;
      if (!value) {
        num2 = closure_3;
      }
      obj1 = { translateY: tmp2(num2, tmp3) };
      items = [,];
      items[0] = obj1;
      num3 = 1;
      if (!value) {
        num3 = closure_4;
      }
      obj4 = { scale: tmp2(num3, tmp3) };
      items[1] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items1 = [tmp6, tmp7, tmp8, tmp9, tmp10];
  UserProfileAnimatedFloatingUpsellTsx1.__closure = items1;
  UserProfileAnimatedFloatingUpsellTsx1.__workletHash = 8540666465118;
  UserProfileAnimatedFloatingUpsellTsx1.__initData = tmp5;
  const animatedStyle = _mod1659.useAnimatedStyle(UserProfileAnimatedFloatingUpsellTsx1);
  const items2 = [closure_7, isVisible];
  c0 = undefined;
  [tmp12, tmp13] = items2;
  class UserProfileAnimatedFloatingUpsellTsx2 {
    constructor() {
      value = closure_0.get();
      str = "none";
      if (value) {
        str = "box-none";
      }
      obj = { pointerEvents: str, accessibilityElementsHidden: !value, importantForAccessibility: null };
      str2 = "no-hide-descendants";
      if (value) {
        str2 = "auto";
      }
      obj.importantForAccessibility = str2;
      return obj;
    }
  }
  const items3 = [tmp13];
  UserProfileAnimatedFloatingUpsellTsx2.__closure = items3;
  UserProfileAnimatedFloatingUpsellTsx2.__workletHash = 13053509545668;
  UserProfileAnimatedFloatingUpsellTsx2.__initData = tmp12;
  const animatedProps = _mod1659.useAnimatedProps(UserProfileAnimatedFloatingUpsellTsx2);
  let obj2 = { animatedProps, style: null, children: children.children };
  const items4 = [tmp3.container, animatedStyle];
  obj2.style = items4;
  return jsx(_modDef1659.View, { animatedProps, style: null, children: children.children });
}
