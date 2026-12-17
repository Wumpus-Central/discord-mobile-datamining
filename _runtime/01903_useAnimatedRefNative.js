// _runtime/01903_useAnimatedRefNative.js
import _mod1712 from "metro/01712__.js";
import _mod1714 from "metro/01714__.js";
import _slicedToArray from "metro/00032__.js";

require = fn;
const useState = fn(19).useState;
let closure_4 = {
  code: "(function pnpm_useAnimatedRefNativeTs1(){let[sharedWrapper,currentWrapper]=this.__closure;sharedWrapper.value=currentWrapper;})",
};

export function useAnimatedRef() {
  const first = _slicedToArray(
    useState(() => first(1714).createShareable(first(1714).UIRuntimeId, null)),
    1,
  )[0];
  const animatedRefBase = first(1904).useAnimatedRefBase((__internalInstanceHandle) => {
    const shadowNodeWrapperFromRef = _mod1712.getShadowNodeWrapperFromRef(__internalInstanceHandle);
    items = [closure_4, first, shadowNodeWrapperFromRef];
    c0 = undefined;
    c1 = undefined;
    [tmp2, tmp3, tmp4] = items;
    function pnpm_useAnimatedRefNativeTs1() {
      c0.value = value;
    }
    const items1 = [tmp3, tmp4];
    pnpm_useAnimatedRefNativeTs1.__closure = items1;
    pnpm_useAnimatedRefNativeTs1.__workletHash = 6854777085934;
    pnpm_useAnimatedRefNativeTs1.__initData = tmp2;
    _mod1714.scheduleOnUI(pnpm_useAnimatedRefNativeTs1);
    return shadowNodeWrapperFromRef;
  });
  const serializableMappingCache = first(1714).serializableMappingCache;
  if (!serializableMappingCache.get(animatedRefBase)) {
    const serializable = tmp2(1714).createSerializable(first);
    const serializableMappingCache2 = tmp2(1714).serializableMappingCache;
    const result = serializableMappingCache2.set(animatedRefBase, serializable);
    const tmp2Result = tmp2(1714);
  }
  return animatedRefBase;
}
