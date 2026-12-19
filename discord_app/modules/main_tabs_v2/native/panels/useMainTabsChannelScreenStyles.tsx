// discord_app/modules/main_tabs_v2/native/panels/useMainTabsChannelScreenStyles.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1661 from "../../../../../_runtime/metro/01661__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const createStyles = fn(5299);
const obj2 = { elevation: null };
const merged = Object.assign(fn(17).StyleSheet.absoluteFillObject);
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj2.elevation = {};
let closure_3 = createStyles.createStyles(obj2);
let closure_4 = {
  code: "(function useMainTabsChannelScreenStylesTsx1(){let[freezeValue,isDragging,translateX,maxWidth,workletElevationStyleShadowOpacity,workletElevationStyleElevation,isCompletelyCovered]=this.__closure;var _freezeValue,_isCompletelyCovered;(_freezeValue=freezeValue)===null||_freezeValue===void 0||_freezeValue.get();const showBorder=isDragging.get()||translateX.get()!==0&&translateX.get()!==maxWidth;return{transform:[{translateX:translateX.get()}],shadowOpacity:showBorder?workletElevationStyleShadowOpacity:0,elevation:showBorder?workletElevationStyleElevation:0,opacity:(_isCompletelyCovered=isCompletelyCovered)!==null&&_isCompletelyCovered!==void 0&&_isCompletelyCovered.get()?0:1};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/useMainTabsChannelScreenStyles.tsx");

export function useMainTabsChannelScreenStyles(isDragging, translateX, maxWidth, arg3, parentFreezeValue) {
  const tmp = closure_3();
  ({ elevation, shadowOpacity } = tmp.elevation);
  items = [closure_4, parentFreezeValue, isDragging, translateX, maxWidth, shadowOpacity, elevation, arg3];
  c0 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9] = items;
  function useMainTabsChannelScreenStylesTsx1() {
    if (_undefined != null) {
      value = _undefined.get();
    }
    let value3 = animatedStyle.get();
    if (!value3) {
      let tmp3 = 0 !== _undefined2.get();
      if (tmp3) {
        tmp3 = _undefined2.get() !== c3;
      }
      value3 = tmp3;
    }
    const obj3 = { transform: null, shadowOpacity: null, elevation: null, opacity: null };
    items = [{ translateX: _undefined2.get() }];
    obj3.transform = items;
    let num2 = 0;
    if (value3) {
      num2 = c4;
    }
    obj3.shadowOpacity = num2;
    let num3 = 0;
    if (value3) {
      num3 = c5;
    }
    obj3.elevation = num3;
    let value4;
    if (_undefined2 != null) {
      value4 = _undefined2.get();
    }
    let num4 = 1;
    if (value4) {
      num4 = 0;
    }
    obj3.opacity = num4;
    return obj3;
  }
  const items1 = [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9];
  useMainTabsChannelScreenStylesTsx1.__closure = items1;
  useMainTabsChannelScreenStylesTsx1.__workletHash = 206352079789;
  useMainTabsChannelScreenStylesTsx1.__initData = tmp2;
  const animatedStyle = _mod1661.useAnimatedStyle(useMainTabsChannelScreenStylesTsx1);
  const items2 = [tmp, animatedStyle];
  return noop.useMemo(() => {
    items = [_undefined.elevation, animatedStyle];
    return items;
  }, items2);
}
