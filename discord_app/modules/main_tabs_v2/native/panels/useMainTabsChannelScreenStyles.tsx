// discord_app/modules/main_tabs_v2/native/panels/useMainTabsChannelScreenStyles.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const createStyles = fn(5398);
let obj2 = { elevation: null };
const merged = Object.assign(fn(17).StyleSheet.absoluteFillObject);
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj2.elevation = {};
let closure_3 = createStyles.createStyles(obj2);
let closure_4 = {
  code: "(function useMainTabsChannelScreenStylesTsx1(){let[freezeValue,translateX,useZoomTransition,maxWidth,isCompletelyCovered,isDragging,workletElevationStyleShadowOpacity,workletElevationStyleElevation]=this.__closure;var _freezeValue,_isCompletelyCovered2;(_freezeValue=freezeValue)===null||_freezeValue===void 0||_freezeValue.get();const currentTranslateX=translateX.get();if(useZoomTransition){var _isCompletelyCovered;if(currentTranslateX>=maxWidth){return{transform:[{translateX:maxWidth}],shadowOpacity:0,elevation:0,opacity:0};}return{transform:[{translateX:0}],shadowOpacity:0,elevation:0,opacity:(_isCompletelyCovered=isCompletelyCovered)!==null&&_isCompletelyCovered!==void 0&&_isCompletelyCovered.get()?0:1};}const showBorder=isDragging.get()||currentTranslateX!==0&&currentTranslateX!==maxWidth;return{transform:[{translateX:currentTranslateX}],shadowOpacity:showBorder?workletElevationStyleShadowOpacity:0,elevation:showBorder?workletElevationStyleElevation:0,opacity:(_isCompletelyCovered2=isCompletelyCovered)!==null&&_isCompletelyCovered2!==void 0&&_isCompletelyCovered2.get()?0:1};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/useMainTabsChannelScreenStyles.tsx");

export function useMainTabsChannelScreenStyles(isDragging, derivedValue1, maxWidth, arg3) {
  let obj = arg3;
  if (arg3 == null) {
    obj = {};
  }
  const useZoomTransition = obj.useZoomTransition;
  let tmp = undefined !== useZoomTransition;
  ({ isCompletelyCovered, freezeValue } = obj);
  if (tmp) {
    tmp = useZoomTransition;
  }
  const tmp2 = closure_3();
  ({ elevation, shadowOpacity } = tmp2.elevation);
  items = [
    _undefined2,
    freezeValue,
    derivedValue1,
    tmp,
    maxWidth,
    isCompletelyCovered,
    isDragging,
    shadowOpacity,
    elevation,
  ];
  c0 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
  function useMainTabsChannelScreenStylesTsx1() {
    if (_undefined != null) {
      value = _undefined.get();
    }
    const value5 = animatedStyle.get();
    if (c2) {
      if (value5 >= c3) {
        const obj2 = { transform: null, shadowOpacity: 0, elevation: 0, opacity: 0 };
        const obj3 = { translateX: tmp8 };
        items = [obj3];
        obj2.transform = items;
        let obj5 = obj2;
      } else {
        obj5 = { transform: null, shadowOpacity: 0, elevation: 0, opacity: null };
        const items1 = [{ translateX: 0 }];
        obj5.transform = items1;
        let value6;
        if (_undefined2 != null) {
          value6 = _undefined2.get();
        }
        let num5 = 1;
        if (value6) {
          num5 = 0;
        }
        obj5.opacity = num5;
      }
      return obj5;
    } else {
      let value7 = _undefined2.get();
      if (!value7) {
        let tmp5 = 0 !== value5;
        if (tmp5) {
          tmp5 = value5 !== c3;
        }
        value7 = tmp5;
      }
      const obj7 = { transform: null, shadowOpacity: null, elevation: null, opacity: null };
      const obj8 = { translateX: value5 };
      const items2 = [obj8];
      obj7.transform = items2;
      let num2 = 0;
      if (value7) {
        num2 = c6;
      }
      obj7.shadowOpacity = num2;
      let num3 = 0;
      if (value7) {
        num3 = c7;
      }
      obj7.elevation = num3;
      let value8;
      if (_undefined2 != null) {
        value8 = _undefined2.get();
      }
      let num4 = 1;
      if (value8) {
        num4 = 0;
      }
      obj7.opacity = num4;
      return obj7;
    }
  }
  let items1 = [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11];
  useMainTabsChannelScreenStylesTsx1.__closure = items1;
  useMainTabsChannelScreenStylesTsx1.__workletHash = 2097010684028;
  useMainTabsChannelScreenStylesTsx1.__initData = tmp3;
  const animatedStyle = _mod1662.useAnimatedStyle(useMainTabsChannelScreenStylesTsx1);
  let items2 = [tmp2, animatedStyle];
  return noop.useMemo(() => {
    items = [_undefined.elevation, animatedStyle];
    return items;
  }, items2);
}
