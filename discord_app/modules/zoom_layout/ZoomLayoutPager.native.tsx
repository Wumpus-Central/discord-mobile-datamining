// discord_app/modules/zoom_layout/ZoomLayoutPager.native.tsx
import _modDef1661 from "../../../_runtime/metro/01661__.js";
import LegacyBaseButton from "../../../_runtime/07109_LegacyBaseButton.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
let jsx = fn(21).jsx;
let obj = {};
let merged = Object.assign(fn(5863).springStandard);
obj.stiffness = 100;
obj.overshootClamping = true;
let closure_8 = {
  code: "(function ZoomLayoutPagerNativeTsx1(){let[cancelAnimation,pagePosition,dragging,onEndDrag,onMomentumEnd,isPaging]=this.__closure;var _onMomentumEnd;cancelAnimation(pagePosition);if(dragging.get()){var _onEndDrag;dragging.set(false);(_onEndDrag=onEndDrag)===null||_onEndDrag===void 0||_onEndDrag();}(_onMomentumEnd=onMomentumEnd)===null||_onMomentumEnd===void 0||_onMomentumEnd();isPaging.set(false);})",
};
let closure_9 = {
  code: "(function ZoomLayoutPagerNativeTsx2(finished){let[onScroll,page,width,isPaging,onMomentumEnd]=this.__closure;var _onScroll,_onMomentumEnd;if(!finished)return;(_onScroll=onScroll)===null||_onScroll===void 0||_onScroll(page*width);isPaging.set(false);(_onMomentumEnd=onMomentumEnd)===null||_onMomentumEnd===void 0||_onMomentumEnd();})",
};
let closure_10 = {
  code: "(function ZoomLayoutPagerNativeTsx3(index,animated=true,velocity=0){let[stopPaging,firstPage,lastPage,currentPageShared,scheduleOnRN,updateCurrentPage,isPaging,onMomentumBegin,pagePosition,withSpring,SPRING_CONFIG,width,_worklet_7743549908746_init_data,onScroll,onMomentumEnd]=this.__closure;stopPaging();const page=Math.max(firstPage,Math.min(lastPage,index));currentPageShared.set(page);scheduleOnRN(updateCurrentPage,page);if(animated){var _onMomentumBegin;isPaging.set(true);(_onMomentumBegin=onMomentumBegin)===null||_onMomentumBegin===void 0||_onMomentumBegin();pagePosition.set(withSpring(page,{...SPRING_CONFIG,velocity:-velocity/width},'respect-motion-settings',function ZoomLayoutPagerNativeTsx2Factory([_worklet_7743549908746_init_data,onScroll,page,width,isPaging,onMomentumEnd]){const ZoomLayoutPagerNativeTsx2=function(finished){if(!finished)return;onScroll===null||onScroll===void 0||onScroll(page*width);isPaging.set(false);onMomentumEnd===null||onMomentumEnd===void 0||onMomentumEnd();};ZoomLayoutPagerNativeTsx2.__closure=[onScroll,page,width,isPaging,onMomentumEnd];ZoomLayoutPagerNativeTsx2.__workletHash=7743549908746;ZoomLayoutPagerNativeTsx2.__initData=_worklet_7743549908746_init_data;return ZoomLayoutPagerNativeTsx2;}([_worklet_7743549908746_init_data,onScroll,page,width,isPaging,onMomentumEnd])));}else{var _onScroll;pagePosition.set(page);(_onScroll=onScroll)===null||_onScroll===void 0||_onScroll(page*width);}})",
};
let closure_11 = {
  code: "(function ZoomLayoutPagerNativeTsx4(_,manager){let[gestureEnabled]=this.__closure;if(!gestureEnabled.get())manager.fail();})",
};
let closure_12 = {
  code: "(function ZoomLayoutPagerNativeTsx5(){let[stopPaging,dragStartPosition,pagePosition,dragging,isPaging,onBeginDrag]=this.__closure;var _onBeginDrag;stopPaging();dragStartPosition.set(pagePosition.get());dragging.set(true);isPaging.set(true);(_onBeginDrag=onBeginDrag)===null||_onBeginDrag===void 0||_onBeginDrag();})",
};
let closure_13 = {
  code: "(function ZoomLayoutPagerNativeTsx6(event){let[dragStartPosition,width,firstPage,lastPage,pagePosition]=this.__closure;let position=dragStartPosition.get()-event.translationX/width;if(position<firstPage)position=firstPage+(position-firstPage)*0.3;else if(position>lastPage)position=lastPage+(position-lastPage)*0.3;pagePosition.set(position);})",
};
let closure_14 = {
  code: "(function ZoomLayoutPagerNativeTsx7(event,success){let[pagePosition,dragStartPosition,pageChangeVelocityThreshold,pageChangePositionThreshold,goToPage]=this.__closure;const distance=pagePosition.get()-dragStartPosition.get();const startPage=Math.round(dragStartPosition.get());let page=Math.round(pagePosition.get());if(success&&Math.abs(event.velocityX)>pageChangeVelocityThreshold){const forward=event.velocityX<0;const reversed=forward?distance<0:distance>0;page=reversed?startPage:startPage+(forward?1:-1);}else if(success&&Math.abs(distance)>pageChangePositionThreshold){page=startPage+(distance>0?1:-1);}goToPage(page,true,success?event.velocityX:0);})",
};
let closure_15 = {
  code: "(function ZoomLayoutPagerNativeTsx8(){let[dragging,goToPage,pagePosition]=this.__closure;if(dragging.get())goToPage(Math.round(pagePosition.get()));})",
};
let closure_16 = {
  code: "(function ZoomLayoutPagerNativeTsx9(){let[pagePosition]=this.__closure;return pagePosition.get();})",
};
let closure_17 = {
  code: "(function ZoomLayoutPagerNativeTsx10(position){let[isPaging,onScroll,width]=this.__closure;var _onScroll;if(isPaging.get())(_onScroll=onScroll)===null||_onScroll===void 0||_onScroll(position*width);})",
};
let closure_18 = {
  code: "(function ZoomLayoutPagerNativeTsx11(){let[selectedPage,isPaging]=this.__closure;return{page:selectedPage.get(),paging:isPaging.get()};})",
};
let closure_19 = {
  code: "(function ZoomLayoutPagerNativeTsx12({page:page,paging:paging}){let[currentPageShared,firstPage,pageCount,goToPage]=this.__closure;if(!paging&&(page!==currentPageShared.get()||page>=firstPage+pageCount))goToPage(page,false);})",
};
let closure_20 = {
  code: '(function ZoomLayoutPagerNativeTsx13(){let[pagePosition]=this.__closure;return{transform:[{translateX:-pagePosition.get()*100+"%"}]};})',
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/zoom_layout/ZoomLayoutPager.native.tsx");

export default noop.memo(function ZoomLayoutPager(firstPage) {
  let num = firstPage.firstPage;
  if (num === undefined) {
    num = 0;
  }
  _require = num;
  const pageCount = firstPage.pageCount;
  c1 = pageCount;
  let num2 = firstPage.pageChangePositionThreshold;
  if (num2 === undefined) {
    num2 = 0.3;
  }
  dependencyMap = num2;
  let num3 = firstPage.pageChangeVelocityThreshold;
  if (num3 === undefined) {
    num3 = 500;
  }
  c3 = num3;
  let width = firstPage.width;
  noop = width;
  const height = firstPage.height;
  c5 = height;
  const selectedPage = firstPage.selectedPage;
  jsx = selectedPage;
  const isPaging = firstPage.isPaging;
  c7 = isPaging;
  let num4 = firstPage.renderAheadCount;
  if (num4 === undefined) {
    num4 = 1;
  }
  c8 = num4;
  ({ onRenderPage: c9, onPageChanged } = firstPage);
  c10 = onPageChanged;
  ({ onScroll, onBeginDrag } = firstPage);
  c11 = onBeginDrag;
  ({ onEndDrag, onMomentumBegin, onMomentumEnd, onCreateGesture } = firstPage);
  c12 = onCreateGesture;
  const gestureRef = firstPage.gestureRef;
  c13 = gestureRef;
  const gestureEnabled = firstPage.gestureEnabled;
  c14 = gestureEnabled;
  let callback1;
  let callback2;
  let memo;
  closure_25 = undefined;
  closure_26 = undefined;
  let tmp = c3(
    noop.useState(() => _undefined5.get()),
    2,
  );
  const first = tmp[0];
  closure_16 = tmp[1];
  const sharedValue = require("../../../_runtime/metro/01661__.js").useSharedValue(first);
  const obj2 = require("../../../_runtime/metro/01661__.js");
  const sharedValue1 = require("../../../_runtime/metro/01661__.js").useSharedValue(first);
  const obj3 = require("../../../_runtime/metro/01661__.js");
  const sharedValue2 = require("../../../_runtime/metro/01661__.js").useSharedValue(first);
  const obj4 = require("../../../_runtime/metro/01661__.js");
  const sharedValue3 = require("../../../_runtime/metro/01661__.js").useSharedValue(false);
  let bound = Math.max(num, num + pageCount - 1);
  items = [onPageChanged];
  const callback = noop.useCallback((arg0) => {
    closure_16(arg0);
    if (_undefined9 != null) {
      _undefined9(arg0);
    }
  }, items);
  let items1 = [
    c8,
    require("../../../_runtime/metro/01661__.js").cancelAnimation,
    sharedValue1,
    sharedValue3,
    onEndDrag,
    onMomentumEnd,
    isPaging,
  ];
  _require = undefined;
  c1 = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items1;
  class ZoomLayoutPagerNativeTsx1 {
    constructor() {
      tmp = closure_0(closure_1);
      obj = closure_2;
      if (closure_2.get()) {
        flag = false;
        result = obj.set(false);
        tmp3 = null;
        if (closure_3 != null) {
          tmp4 = closure_3();
        }
      }
      if (closure_4 != null) {
        tmp5 = closure_4();
      }
      result1 = closure_5.set(false);
      return;
    }
  }
  let items2 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
  ZoomLayoutPagerNativeTsx1.__closure = items2;
  ZoomLayoutPagerNativeTsx1.__workletHash = 6784301185556;
  ZoomLayoutPagerNativeTsx1.__initData = tmp11;
  let items3 = [sharedValue1, sharedValue3, onEndDrag, onMomentumEnd, isPaging];
  callback1 = noop.useCallback(ZoomLayoutPagerNativeTsx1, items3);
  let items4 = [
    c10,
    callback1,
    num,
    bound,
    sharedValue,
    require("../../../_runtime/metro/01714__.js").scheduleOnRN,
    callback,
    isPaging,
    onMomentumBegin,
    sharedValue1,
    require("spring/spring").withSpring,
    c7,
    width,
    c9,
    onScroll,
    onMomentumEnd,
  ];
  _require = undefined;
  c1 = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  jsx = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] =
    items4;
  class ZoomLayoutPagerNativeTsx3 {
    constructor(arg0) {
      flag = arg1;
      if (arg1 === undefined) {
        flag = true;
      }
      num = arg2;
      if (arg2 === undefined) {
        num = 0;
      }
      tmp = closure_0();
      bound = Math.max(closure_1, Math.min(closure_2, firstPage));
      result = closure_3.set(bound);
      tmp4 = closure_4(closure_5, bound);
      if (flag) {
        flag2 = true;
        tmp9 = closure_6;
        result1 = closure_6.set(true);
        tmp11 = null;
        if (closure_7 != null) {
          tmp12 = closure_7();
        }
        obj = {};
        tmp15 = closure_10;
        tmp16 = obj;
        tmp13 = closure_8;
        tmp14 = closure_9;
        merged = Object.assign(closure_10);
        tmp18 = closure_11;
        obj.velocity = -num / closure_11;
        tmp19 = closure_12;
        items = [, , , , ,];
        items[0] = closure_12;
        tmp20 = closure_13;
        items[1] = closure_13;
        items[2] = bound;
        items[3] = closure_11;
        items[4] = tmp9;
        tmp21 = closure_14;
        items[5] = closure_14;
        closure_0 = undefined;
        closure_1 = undefined;
        closure_2 = undefined;
        closure_3 = undefined;
        closure_4 = undefined;
        tmp22 = items;
        [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items;
        class ZoomLayoutPagerNativeTsx2 {
          constructor(arg0) {
            if (firstPage) {
              tmp2 = null;
              if (closure_0 != null) {
                tmp3 = closure_1;
                tmp4 = closure_2;
                tmpResult = tmp(closure_1 * closure_2);
              }
              tmp6 = closure_3;
              flag = false;
              result = closure_3.set(false);
              if (closure_4 != null) {
                tmp8Result = tmp8();
              }
            }
            return;
          }
        }
        items1 = [, , , ,];
        items1[0] = tmp24;
        items1[1] = tmp25;
        items1[2] = tmp26;
        items1[3] = tmp27;
        items1[4] = tmp28;
        ZoomLayoutPagerNativeTsx2.__closure = items1;
        num2 = 7743549908746;
        ZoomLayoutPagerNativeTsx2.__workletHash = 7743549908746;
        ZoomLayoutPagerNativeTsx2.__initData = tmp23;
        str = "respect-motion-settings";
        tmp29 = bound;
        tmp30 = obj;
        tmp31 = ZoomLayoutPagerNativeTsx2;
        result2 = closure_8.set(tmp14(bound, obj, "respect-motion-settings", ZoomLayoutPagerNativeTsx2));
      } else {
        tmp5 = closure_8;
        result3 = closure_8.set(bound);
        tmp8 = null;
        if (closure_13 != null) {
          tmp33 = closure_11;
          tmp7Result = tmp7(bound * closure_11);
        }
      }
      return;
    }
  }
  let items5 = [
    tmp20,
    tmp21,
    tmp22,
    tmp23,
    tmp24,
    tmp25,
    tmp26,
    tmp27,
    tmp28,
    tmp29,
    tmp30,
    tmp31,
    tmp32,
    tmp33,
    tmp34,
  ];
  ZoomLayoutPagerNativeTsx3.__closure = items5;
  ZoomLayoutPagerNativeTsx3.__workletHash = 14913875245269;
  ZoomLayoutPagerNativeTsx3.__initData = tmp19;
  let items6 = [
    callback1,
    num,
    bound,
    sharedValue,
    callback,
    isPaging,
    onMomentumBegin,
    sharedValue1,
    width,
    onScroll,
    onMomentumEnd,
  ];
  callback2 = obj.useCallback(ZoomLayoutPagerNativeTsx3, items6);
  let items7 = [
    gestureRef,
    gestureEnabled,
    callback1,
    sharedValue2,
    sharedValue1,
    sharedValue3,
    isPaging,
    onBeginDrag,
    num,
    bound,
    width,
    num2,
    num3,
    callback2,
  ];
  memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const withRefResult = Gesture.Pan().withRef(c13);
    const maxPointersResult = Gesture.Pan().withRef(c13).maxPointers(1);
    const activeOffsetXResult = Gesture.Pan().withRef(c13).maxPointers(1).activeOffsetX([-10, 10]);
    items = [closure_11, c14];
    c0 = undefined;
    [tmp, tmp2] = items;
    class ZoomLayoutPagerNativeTsx4 {
      constructor(arg0, arg1) {
        if (!closure_0.get()) {
          tmp = arg1;
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items1 = [tmp2];
    ZoomLayoutPagerNativeTsx4.__closure = items1;
    ZoomLayoutPagerNativeTsx4.__workletHash = 8449633442098;
    ZoomLayoutPagerNativeTsx4.__initData = tmp;
    const failOffsetYResult = Gesture.Pan().withRef(c13).maxPointers(1).activeOffsetX([-10, 10]).failOffsetY([-10, 10]);
    const items2 = [closure_12, callback1, sharedValue2, sharedValue1, sharedValue3, c7, c11];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items2;
    class ZoomLayoutPagerNativeTsx5 {
      constructor() {
        tmp = closure_0();
        result = closure_1.set(closure_2.get());
        result1 = closure_3.set(true);
        result2 = closure_4.set(true);
        if (closure_5 != null) {
          tmp5 = closure_5();
        }
        return;
      }
    }
    const items3 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12];
    ZoomLayoutPagerNativeTsx5.__closure = items3;
    ZoomLayoutPagerNativeTsx5.__workletHash = 5067106881246;
    ZoomLayoutPagerNativeTsx5.__initData = tmp6;
    const onTouchesDownResult = Gesture.Pan()
      .withRef(c13)
      .maxPointers(1)
      .activeOffsetX([-10, 10])
      .failOffsetY([-10, 10])
      .onTouchesDown(ZoomLayoutPagerNativeTsx4);
    const items4 = [closure_13, sharedValue2, c4, c0, bound, sharedValue1];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items4;
    class ZoomLayoutPagerNativeTsx6 {
      constructor(arg0) {
        diff = closure_0.get() - arg0.translationX / closure_1;
        tmp2 = closure_2;
        if (diff < closure_2) {
          num2 = 0.3;
          sum = tmp2 + 0.3 * (diff - tmp2);
        } else {
          tmp3 = closure_3;
          sum = diff;
          if (diff > closure_3) {
            num = 0.3;
            sum = tmp3 + 0.3 * (diff - tmp3);
          }
        }
        result = closure_4.set(sum);
        return;
      }
    }
    const items5 = [tmp14, tmp15, tmp16, tmp17, tmp18];
    ZoomLayoutPagerNativeTsx6.__closure = items5;
    ZoomLayoutPagerNativeTsx6.__workletHash = 7656086723157;
    ZoomLayoutPagerNativeTsx6.__initData = tmp13;
    const onStartResult = Gesture.Pan()
      .withRef(c13)
      .maxPointers(1)
      .activeOffsetX([-10, 10])
      .failOffsetY([-10, 10])
      .onTouchesDown(ZoomLayoutPagerNativeTsx4)
      .onStart(ZoomLayoutPagerNativeTsx5);
    const items6 = [closure_14, sharedValue1, sharedValue2, c3, c2, callback2];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25] = items6;
    class ZoomLayoutPagerNativeTsx7 {
      constructor(arg0, arg1) {
        value = closure_0.get();
        diff = value - closure_1.get();
        rounded = Math.round(closure_1.get());
        rounded1 = Math.round(closure_0.get());
        if (arg1) {
          _Math = Math;
          tmp5 = closure_2;
          if (Math.abs(arg0.velocityX) > closure_2) {
            num3 = 0;
            tmp8 = arg0.velocityX < 0;
            sum = rounded;
            if (!(tmp8 ? diff < 0 : diff > 0)) {
              num4 = -1;
              if (tmp8) {
                num4 = 1;
              }
              sum = rounded + num4;
            }
            rounded1 = sum;
          }
          num5 = 0;
          tmp10 = closure_4;
          if (arg1) {
            num5 = arg0.velocityX;
          }
          flag = true;
          tmp10Result = tmp10(rounded1, true, num5);
          return;
        }
        tmp6 = arg1;
        if (arg1) {
          _Math2 = Math;
          tmp7 = closure_3;
          tmp6 = Math.abs(diff) > closure_3;
        }
        if (tmp6) {
          num = -1;
          num2 = 0;
          if (diff > 0) {
            num = 1;
          }
          rounded1 = rounded + num;
        }
        return;
      }
    }
    const items7 = [tmp21, tmp22, tmp23, tmp24, tmp25];
    ZoomLayoutPagerNativeTsx7.__closure = items7;
    ZoomLayoutPagerNativeTsx7.__workletHash = 15334797036292;
    ZoomLayoutPagerNativeTsx7.__initData = tmp20;
    const onUpdateResult = Gesture.Pan()
      .withRef(c13)
      .maxPointers(1)
      .activeOffsetX([-10, 10])
      .failOffsetY([-10, 10])
      .onTouchesDown(ZoomLayoutPagerNativeTsx4)
      .onStart(ZoomLayoutPagerNativeTsx5)
      .onUpdate(ZoomLayoutPagerNativeTsx6);
    const items8 = [closure_15, sharedValue3, callback2, sharedValue1];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp26, tmp27, tmp28, tmp29] = items8;
    class ZoomLayoutPagerNativeTsx8 {
      constructor() {
        if (closure_0.get()) {
          tmp = closure_1;
          tmp2 = globalThis;
          _Math = Math;
          tmp3 = closure_2;
          tmp4 = closure_1(Math.round(closure_2.get()));
        }
        return;
      }
    }
    const items9 = [tmp27, tmp28, tmp29];
    ZoomLayoutPagerNativeTsx8.__closure = items9;
    ZoomLayoutPagerNativeTsx8.__workletHash = 7617006614372;
    ZoomLayoutPagerNativeTsx8.__initData = tmp26;
    return Gesture.Pan()
      .withRef(c13)
      .maxPointers(1)
      .activeOffsetX([-10, 10])
      .failOffsetY([-10, 10])
      .onTouchesDown(ZoomLayoutPagerNativeTsx4)
      .onStart(ZoomLayoutPagerNativeTsx5)
      .onUpdate(ZoomLayoutPagerNativeTsx6)
      .onEnd(ZoomLayoutPagerNativeTsx7)
      .onFinalize(ZoomLayoutPagerNativeTsx8);
  }, items7);
  let items8 = [onCreateGesture, memo];
  const memo1 = obj.useMemo(() => {
    let tmpResult;
    if (c12 != null) {
      tmpResult = tmp(memo);
    }
    if (tmpResult == null) {
      tmpResult = memo;
    }
    return tmpResult;
  }, items8);
  const obj5 = require("../../../_runtime/metro/01661__.js");
  let items9 = [closure_16, sharedValue1];
  _require = undefined;
  [tmp38, tmp39] = items9;
  class ZoomLayoutPagerNativeTsx9 {
    constructor() {
      return closure_0.get();
    }
  }
  const items10 = [tmp39];
  ZoomLayoutPagerNativeTsx9.__closure = items10;
  ZoomLayoutPagerNativeTsx9.__workletHash = 13462531897028;
  ZoomLayoutPagerNativeTsx9.__initData = tmp38;
  const items11 = [sharedValue, isPaging, onScroll, width];
  _require = undefined;
  c1 = undefined;
  dependencyMap = undefined;
  [tmp40, tmp41, tmp42, tmp43] = items11;
  class ZoomLayoutPagerNativeTsx10 {
    constructor(arg0) {
      if (closure_0.get()) {
        tmp2 = null;
        if (closure_1 != null) {
          tmp3 = firstPage;
          tmp4 = closure_2;
          tmpResult = tmp(firstPage * closure_2);
        }
      }
      return;
    }
  }
  const items12 = [tmp41, tmp42, tmp43];
  ZoomLayoutPagerNativeTsx10.__closure = items12;
  ZoomLayoutPagerNativeTsx10.__workletHash = 6537398792622;
  ZoomLayoutPagerNativeTsx10.__initData = tmp40;
  const animatedReaction = require("../../../_runtime/metro/01661__.js").useAnimatedReaction(
    ZoomLayoutPagerNativeTsx9,
    ZoomLayoutPagerNativeTsx10,
  );
  const tmp3Result = require("../../../_runtime/metro/01661__.js");
  const items13 = [sharedValue1, selectedPage, isPaging];
  _require = undefined;
  c1 = undefined;
  [tmp45, tmp46, tmp47] = items13;
  class ZoomLayoutPagerNativeTsx11 {
    constructor() {
      obj = { page: closure_0.get(), paging: closure_1.get() };
      return obj;
    }
  }
  const items14 = [tmp46, tmp47];
  ZoomLayoutPagerNativeTsx11.__closure = items14;
  ZoomLayoutPagerNativeTsx11.__workletHash = 12937330645255;
  ZoomLayoutPagerNativeTsx11.__initData = tmp45;
  const items15 = [sharedValue2, sharedValue, num, pageCount, callback2];
  _require = undefined;
  c1 = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp48, tmp49, tmp50, tmp51, tmp52] = items15;
  class ZoomLayoutPagerNativeTsx12 {
    constructor(arg0) {
      ({ page, paging } = firstPage);
      tmp = !paging;
      if (!paging) {
        tmp2 = closure_0;
        tmp3 = page !== closure_0.get();
        if (!tmp3) {
          tmp4 = closure_1;
          tmp5 = closure_2;
          tmp3 = page >= closure_1 + closure_2;
        }
        tmp = tmp3;
      }
      if (tmp) {
        tmp6 = closure_3;
        flag = false;
        tmp7 = closure_3(page, false);
      }
      return;
    }
  }
  const items16 = [tmp49, tmp50, tmp51, tmp52];
  ZoomLayoutPagerNativeTsx12.__closure = items16;
  ZoomLayoutPagerNativeTsx12.__workletHash = 13333240995776;
  ZoomLayoutPagerNativeTsx12.__initData = tmp48;
  const animatedReaction1 = require("../../../_runtime/metro/01661__.js").useAnimatedReaction(
    ZoomLayoutPagerNativeTsx11,
    ZoomLayoutPagerNativeTsx12,
  );
  const imperativeHandle = obj.useImperativeHandle(firstPage.ref, () => ({
    goToPage(arg0) {
      let flag = arg1;
      if (arg1 === undefined) {
        flag = true;
      }
      return c0(c2[6]).scheduleOnUI(callback2, arg0, flag);
    },
    getCurrentPage() {
      return sharedValue.get();
    },
  }));
  const items17 = [first, num4, num, pageCount];
  const memo2 = obj.useMemo(() => {
    let bound1;
    items = [];
    bound = Math.max(c0, first - c8);
    if (bound <= Math.min(c0 + c1 - 1, first + c8)) {
      do {
        let arr = items.push(bound);
        bound = bound + 1;
        let _Math = Math;
        bound1 = Math.min(c0 + c1 - 1, first + c8);
      } while (bound <= bound1);
    }
    return items;
  }, items17);
  const items18 = [width, height];
  const items19 = [width, height];
  const memo3 = obj.useMemo(() => {
    const size = { overflow: "hidden", width, height };
    return size;
  }, items18);
  closure_25 = obj.useMemo(() => {
    const size = { position: "absolute", top: 0, width, height };
    return size;
  }, items19);
  const tmp3Result3 = require("../../../_runtime/metro/01661__.js");
  const items20 = [sharedValue3, sharedValue1];
  _require = undefined;
  [tmp56, tmp57] = items20;
  class ZoomLayoutPagerNativeTsx13 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateX: `${100 * -closure_0.get()}%` };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items21 = [tmp57];
  ZoomLayoutPagerNativeTsx13.__closure = items21;
  ZoomLayoutPagerNativeTsx13.__workletHash = 935818257811;
  ZoomLayoutPagerNativeTsx13.__initData = tmp56;
  closure_26 = require("../../../_runtime/metro/01661__.js").useAnimatedStyle(ZoomLayoutPagerNativeTsx13);
  const obj6 = { gesture: memo1, children: null };
  const tmp3Result4 = require("../../../_runtime/metro/01661__.js");
  obj6.children = (
    <c5 collapsable={false} style={memo3}>
      {memo2.map((item) => {
        obj = {
          accessibilityElementsHidden: item !== first,
          importantForAccessibility: null,
          style: null,
          children: null,
        };
        let str = "no-hide-descendants";
        if (item === first) {
          str = "auto";
        }
        obj.importantForAccessibility = str;
        items = [closure_25, { left: item * c4 }, closure_26];
        obj.style = items;
        obj.children = _undefined8(item);
        return jsx(
          _modDef1661.View,
          { accessibilityElementsHidden: item !== first, importantForAccessibility: null, style: null, children: null },
          item,
        );
      })}
    </c5>
  );
  return jsx(require("LegacyBaseButton").GestureDetector, { gesture: memo1, children: null });
});
