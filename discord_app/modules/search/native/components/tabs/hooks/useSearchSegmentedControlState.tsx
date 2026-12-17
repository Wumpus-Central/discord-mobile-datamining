// discord_app/modules/search/native/components/tabs/hooks/useSearchSegmentedControlState.tsx
import _mod1661 from "../../../../../../../_runtime/metro/01661__.js";
import _mod1714 from "../../../../../../../_runtime/metro/01714__.js";
import SegmentedControlState from "../../../../../../design/components/SegmentedControl/native/SegmentedControlState.native.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

require = fn;
let closure_3 = {
  code: "(function useSearchSegmentedControlStateTsx1(){let[visibleTabsStateful]=this.__closure;return visibleTabsStateful;})",
};
let closure_4 = {
  code: "(function useSearchSegmentedControlStateTsx2(){let[visibleTabs,activeIndex]=this.__closure;return visibleTabs.get()[activeIndex.get()];})",
};
let closure_5 = {
  code: "(function useSearchSegmentedControlStateTsx3(){let[visibleTabs]=this.__closure;return visibleTabs.get();})",
};
let closure_6 = {
  code: "(function useSearchSegmentedControlStateTsx4(visibleTabs){let[isFirstTabResetPending,lastSelectedTab,scheduleOnRN,setActiveIndex]=this.__closure;if(visibleTabs.length===0)return;const isResetPending=isFirstTabResetPending.get();isFirstTabResetPending.set(false);const lastSelectedTabIndex=isResetPending?0:visibleTabs.indexOf(lastSelectedTab.get());const targetIndex=Math.max(0,lastSelectedTabIndex);const maxIndex=Math.max(0,visibleTabs.length-1);const nextActiveIndex=Math.min(targetIndex,maxIndex);scheduleOnRN(setActiveIndex,nextActiveIndex,false);})",
};
let closure_7 = {
  code: "(function useSearchSegmentedControlStateTsx5(){let[selectedTab]=this.__closure;return selectedTab.get();})",
};
let closure_8 = {
  code: "(function useSearchSegmentedControlStateTsx6(selectedTab){let[lastSelectedTab,scheduleOnRN,onSelectedTabChange]=this.__closure;if(selectedTab==null)return;lastSelectedTab.set(selectedTab);scheduleOnRN(onSelectedTabChange,selectedTab);})",
};
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/search/native/components/tabs/hooks/useSearchSegmentedControlState.tsx",
);

export function useSearchSegmentedControlState(visibleTabs) {
  visibleTabs = visibleTabs.visibleTabs;
  ({ items, onSelectedTabChange, width } = visibleTabs);
  const sharedValue = _mod1661.useSharedValue(visibleTabs[0]);
  const sharedValue1 = _mod1661.useSharedValue(false);
  const items1 = [selectedTab, visibleTabs];
  [tmp5, tmp6] = items1;
  function useSearchSegmentedControlStateTsx1() {
    return c0;
  }
  const items2 = [tmp6];
  useSearchSegmentedControlStateTsx1.__closure = items2;
  useSearchSegmentedControlStateTsx1.__workletHash = 15809985377575;
  useSearchSegmentedControlStateTsx1.__initData = tmp5;
  const derivedValue = _mod1661.useDerivedValue(useSearchSegmentedControlStateTsx1);
  const items3 = [sharedValue1];
  const callback = noop.useCallback((arg0) => {
    if (0 !== arg0) {
      const result = _undefined.set(false);
    }
  }, items3);
  const segmentedControlState = SegmentedControlState.useSegmentedControlState({
    items,
    defaultIndex: 0,
    pageWidth: width,
    onSetActiveIndex: callback,
    onPageChange: callback,
  });
  const setActiveIndex = segmentedControlState.setActiveIndex;
  const tmpResult = SegmentedControlState;
  const items4 = [closure_4, derivedValue, segmentedControlState.activeIndex];
  [tmp10, tmp11, tmp12] = items4;
  function useSearchSegmentedControlStateTsx2() {
    value = _undefined.get();
    return value[segmentedControlState.get(segmentedControlState)];
  }
  const items5 = [tmp11, tmp12];
  useSearchSegmentedControlStateTsx2.__closure = items5;
  useSearchSegmentedControlStateTsx2.__workletHash = 486888790446;
  useSearchSegmentedControlStateTsx2.__initData = tmp10;
  const derivedValue1 = _mod1661.useDerivedValue(useSearchSegmentedControlStateTsx2);
  const tmpResult4 = _mod1661;
  const items6 = [closure_5, derivedValue];
  [tmp14, tmp15] = items6;
  function useSearchSegmentedControlStateTsx3() {
    return _undefined.get();
  }
  const items7 = [tmp15];
  useSearchSegmentedControlStateTsx3.__closure = items7;
  useSearchSegmentedControlStateTsx3.__workletHash = 2804619280412;
  useSearchSegmentedControlStateTsx3.__initData = tmp14;
  const items8 = [closure_6, sharedValue1, sharedValue, _mod1714.scheduleOnRN, setActiveIndex];
  c3 = undefined;
  [tmp16, tmp17, tmp18, tmp19, tmp20] = items8;
  function useSearchSegmentedControlStateTsx4(arr) {
    if (0 !== arr.length) {
      value = _undefined.get();
      const result = _undefined.set(false);
      let num = 0;
      if (!value) {
        num = arr.indexOf(segmentedControlState.get());
      }
      const _Math = Math;
      const _Math2 = Math;
      const bound = Math.max(0, num);
      const _Math3 = Math;
      _undefined2(c3, Math.min(bound, Math.max(0, arr.length - 1)), false);
    }
  }
  const items9 = [tmp17, tmp18, tmp19, tmp20];
  useSearchSegmentedControlStateTsx4.__closure = items9;
  useSearchSegmentedControlStateTsx4.__workletHash = 4206409164151;
  useSearchSegmentedControlStateTsx4.__initData = tmp16;
  const animatedReaction = _mod1661.useAnimatedReaction(
    useSearchSegmentedControlStateTsx3,
    useSearchSegmentedControlStateTsx4,
  );
  const tmpResult5 = _mod1661;
  const items10 = [closure_7, derivedValue1];
  [tmp22, tmp23] = items10;
  function useSearchSegmentedControlStateTsx5() {
    return _undefined.get();
  }
  const items11 = [tmp23];
  useSearchSegmentedControlStateTsx5.__closure = items11;
  useSearchSegmentedControlStateTsx5.__workletHash = 4304064409818;
  useSearchSegmentedControlStateTsx5.__initData = tmp22;
  const items12 = [closure_8, sharedValue, _mod1714.scheduleOnRN, onSelectedTabChange];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp24, tmp25, tmp26, tmp27] = items12;
  function useSearchSegmentedControlStateTsx6(arg0) {
    if (null != arg0) {
      const result = _undefined.set(arg0);
      segmentedControlState(c2, arg0);
    }
  }
  const items13 = [tmp25, tmp26, tmp27];
  useSearchSegmentedControlStateTsx6.__closure = items13;
  useSearchSegmentedControlStateTsx6.__workletHash = 3261294603829;
  useSearchSegmentedControlStateTsx6.__initData = tmp24;
  const animatedReaction1 = _mod1661.useAnimatedReaction(
    useSearchSegmentedControlStateTsx5,
    useSearchSegmentedControlStateTsx6,
  );
  const items14 = [sharedValue1, setActiveIndex];
  const callback1 = noop.useCallback(() => {
    const result = _undefined.set(true);
    _undefined2(0, false, true);
  }, items14);
  const items15 = [segmentedControlState, derivedValue1, callback1];
  return noop.useMemo(() => ({ segmentedControlState, selectedTab, resetSelectedTab: callback1 }), items15);
}
