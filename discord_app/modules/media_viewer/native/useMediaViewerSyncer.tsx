// discord_app/modules/media_viewer/native/useMediaViewerSyncer.tsx
import _mod1661 from "../../../../_runtime/metro/01661__.js";
import useStateFromSharedValueDefault from "../../reanimated/native/useStateFromSharedValue.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const Constants = fn(9047);
({
  THUMBNAIL_HEIGHT: closure_4,
  THUMBNAIL_MAX_WIDTH: hasOwnProperty,
  THUMBNAIL_MIN_WIDTH: closure_6,
  THUMBNAIL_WIDTH_MARGIN: metroImportDefault,
} = Constants);
let closure_9 = {
  code: "(function useMediaViewerSyncerTsx1(){let[thumbnailsScrolling,SCROLLING_DRAG,swipeSource]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()|SCROLLING_DRAG);swipeSource.set('thumbnails');})",
};
let closure_10 = {
  code: "(function useMediaViewerSyncerTsx2(){let[thumbnailsScrolling,SCROLLING_DRAG]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()&~SCROLLING_DRAG);})",
};
let closure_11 = {
  code: "(function useMediaViewerSyncerTsx3(event){let[start,THUMBNAIL_WIDTH_MARGIN,swipeSource,lastIndex,thumbnailsIndex,thumbnailsAnimateTo,NO_THUMBNAIL_TARGET,selectedIndex,viewerScrolling,thumbnailsScrolling,scheduleOnRN,onSelectedIndexChange]=this.__closure;const thumbnails=start+event.contentOffset.x/THUMBNAIL_WIDTH_MARGIN;if(swipeSource.get()==='thumbnails'||Math.abs(Math.round(thumbnails)-thumbnails)<0.01){const index=Math.max(start,Math.min(Math.round(thumbnails),lastIndex));thumbnailsIndex.set(index);}if(thumbnailsAnimateTo.get()!==NO_THUMBNAIL_TARGET){if(thumbnailsIndex.get()===thumbnailsAnimateTo.get()){thumbnailsAnimateTo.set(NO_THUMBNAIL_TARGET);selectedIndex.set(thumbnailsIndex.get());}return;}const wasTouched=viewerScrolling.get()!==0||thumbnailsScrolling.get()!==0;if(swipeSource.get()==='thumbnails'&&wasTouched&&thumbnailsIndex.get()!==selectedIndex.get()){selectedIndex.set(thumbnailsIndex.get());scheduleOnRN(onSelectedIndexChange);}})",
};
let closure_12 = {
  code: "(function useMediaViewerSyncerTsx4(){let[thumbnailsScrolling,SCROLLING_MOMENTUM,swipeSource]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()|SCROLLING_MOMENTUM);swipeSource.set('thumbnails');})",
};
let closure_13 = {
  code: "(function useMediaViewerSyncerTsx5(){let[thumbnailsScrolling,SCROLLING_MOMENTUM]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()&~SCROLLING_MOMENTUM);})",
};
let closure_14 = {
  code: "(function useMediaViewerSyncerTsx6(){let[thumbnailsAnimateTo,NO_THUMBNAIL_TARGET,scrollTo,ref,start,THUMBNAIL_WIDTH_MARGIN]=this.__closure;const target=thumbnailsAnimateTo.get();if(target!==NO_THUMBNAIL_TARGET)scrollTo(ref,(target-start)*THUMBNAIL_WIDTH_MARGIN,0,true);})",
};
let closure_15 = {
  code: "(function useMediaViewerSyncerTsx7(){let[viewerScrolling,thumbnailsIndex,viewerPos,scrollTo,ref,start,THUMBNAIL_WIDTH_MARGIN]=this.__closure;if(viewerScrolling.get()===0||thumbnailsIndex.get()===viewerPos.get())return;scrollTo(ref,(viewerPos.get()-start)*THUMBNAIL_WIDTH_MARGIN,0,false);})",
};
let closure_16 = {
  code: "(function useMediaViewerSyncerTsx8(){let[thumbnailsScrolling,interpolate,viewerPos,interpolateInput,interpolateOutput,viewerScrolling,withSpring,Reanimated3DefaultSpringConfig]=this.__closure;const margin=thumbnailsScrolling.get()>0?0:-interpolate(viewerPos.get(),interpolateInput,interpolateOutput,'clamp');return{marginEnd:viewerScrolling.get()>0?margin:withSpring(margin,{...Reanimated3DefaultSpringConfig,overshootClamping:true})};})",
};
let closure_17 = { code: "(function useMediaViewerSyncerTsx9(){let[zoomed]=this.__closure;return!zoomed.get();})" };
let closure_18 = {
  code: "(function useMediaViewerSyncerTsx10(){let[thumbnailsScrolling,THUMBNAIL_MIN_WIDTH,interpolate,viewerPos,index,sourceWidth]=this.__closure;return thumbnailsScrolling.get()>0?THUMBNAIL_MIN_WIDTH:interpolate(viewerPos.get(),[index-1,index,index+1],[THUMBNAIL_MIN_WIDTH,sourceWidth,THUMBNAIL_MIN_WIDTH],'clamp');})",
};
let closure_19 = {
  code: "(function useMediaViewerSyncerTsx11(){let[viewerScrolling,width,withSpring,Reanimated3DefaultSpringConfig,THUMBNAIL_HEIGHT,interpolate,viewerPos,index]=this.__closure;return{width:viewerScrolling.get()>0?width.get():withSpring(width.get(),{...Reanimated3DefaultSpringConfig,overshootClamping:true}),height:THUMBNAIL_HEIGHT,opacity:interpolate(viewerPos.get(),[index-1,index,index+1],[0.4,1,0.4],'clamp')};})",
};
let closure_20 = {
  code: "(function useMediaViewerSyncerTsx12(){let[selectedIndex]=this.__closure;return selectedIndex.get();})",
};
let closure_21 = {
  code: "(function useMediaViewerSyncerTsx13(index){let[pagerIndex]=this.__closure;return pagerIndex.set(index);})",
};
let closure_22 = {
  code: "(function useMediaViewerSyncerTsx14(){let[thumbnailsAnimateTo]=this.__closure;return thumbnailsAnimateTo.get();})",
};
let closure_23 = {
  code: "(function useMediaViewerSyncerTsx15(target,previous){let[NO_THUMBNAIL_TARGET,pagerIndex]=this.__closure;if(previous!==null&&target!==NO_THUMBNAIL_TARGET)pagerIndex.set(target);})",
};
let closure_24 = {
  code: "(function useMediaViewerSyncerTsx16(){let[viewerScrolling,SCROLLING_DRAG,swipeSource,thumbnailsAnimateTo,NO_THUMBNAIL_TARGET]=this.__closure;viewerScrolling.set(viewerScrolling.get()|SCROLLING_DRAG);swipeSource.set('viewer');thumbnailsAnimateTo.set(NO_THUMBNAIL_TARGET);})",
};
let closure_25 = {
  code: "(function useMediaViewerSyncerTsx17(){let[viewerScrolling,SCROLLING_DRAG]=this.__closure;viewerScrolling.set(viewerScrolling.get()&~SCROLLING_DRAG);})",
};
let closure_26 = {
  code: "(function useMediaViewerSyncerTsx18(offsetX){let[viewerPos,screenWidth,swipeSource,resolveSelectedIndex,minIndex,maxIndex,pagerIndex,selectedIndex,scheduleOnRN,onSelectedIndexChange]=this.__closure;viewerPos.set(offsetX/screenWidth);if(swipeSource.get()!=='viewer')return;const nearest=resolveSelectedIndex({offsetX:offsetX,pageSize:screenWidth,minIndex:minIndex,maxIndex:maxIndex});if(nearest==null)return;pagerIndex.set(nearest);if(selectedIndex.get()===nearest)return;selectedIndex.set(nearest);scheduleOnRN(onSelectedIndexChange);})",
};
let closure_27 = {
  code: "(function useMediaViewerSyncerTsx19(){let[viewerScrolling,SCROLLING_MOMENTUM,swipeSource]=this.__closure;viewerScrolling.set(viewerScrolling.get()|SCROLLING_MOMENTUM);swipeSource.set('viewer');})",
};
let closure_28 = {
  code: "(function useMediaViewerSyncerTsx20(){let[viewerScrolling,SCROLLING_MOMENTUM]=this.__closure;viewerScrolling.set(viewerScrolling.get()&~SCROLLING_MOMENTUM);})",
};
let closure_29 = {
  code: "(function useMediaViewerSyncerTsx21(){let[selectedIndex]=this.__closure;return selectedIndex.get();})",
};
let closure_30 = {
  code: "(function useMediaViewerSyncerTsx22(index){let[onStartReached,firstIndex,EDGE_REACHED_ITEMS,scheduleOnRN,thumbnailsPerMessage,onEndReached,endIndex]=this.__closure;if(onStartReached!=null&&index<firstIndex+EDGE_REACHED_ITEMS){scheduleOnRN(onStartReached);}if(thumbnailsPerMessage&&onEndReached!=null&&index>=endIndex-EDGE_REACHED_ITEMS){scheduleOnRN(onEndReached,{distanceFromEnd:0});}})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/useMediaViewerSyncer.tsx");

export function useMediaViewerSyncer(sources) {
  sources = sources.sources;
  _require = sources;
  let num = sources.firstIndex;
  if (num === undefined) {
    num = 0;
  }
  c1 = num;
  const initialIndex = sources.initialIndex;
  dependencyMap = initialIndex;
  const onEndReached = sources.onEndReached;
  noop = onEndReached;
  const onEndReachedThreshold = sources.onEndReachedThreshold;
  c4 = onEndReachedThreshold;
  ({ thumbnailsPerMessage, onStartReached } = sources);
  if (thumbnailsPerMessage === undefined) {
    thumbnailsPerMessage = false;
  }
  items = [initialIndex];
  const memo = noop.useMemo(() => {
    const obj = {
      selectedIndex: _mod1661.makeMutable(c2),
      thumbnailsIndex: null,
      thumbnailsScrolling: null,
      thumbnailsAnimateTo: null,
      viewerPos: null,
      viewerScrolling: null,
      zoomed: null,
      swipeSource: null,
    };
    obj.thumbnailsIndex = _mod1661.makeMutable(c2);
    obj.thumbnailsScrolling = _mod1661.makeMutable(0);
    obj.thumbnailsAnimateTo = _mod1661.makeMutable(NEGATIVE_INFINITY);
    obj.viewerPos = _mod1661.makeMutable(c2);
    obj.viewerScrolling = _mod1661.makeMutable(0);
    obj.zoomed = _mod1661.makeMutable(false);
    obj.swipeSource = _mod1661.makeMutable(undefined);
    return obj;
  }, items);
  let sum = num + sources.length;
  let items1 = [closure_29, memo.selectedIndex];
  _require = undefined;
  [tmp5, tmp6] = items1;
  function useMediaViewerSyncerTsx21() {
    return sources.get();
  }
  let items2 = [tmp6];
  useMediaViewerSyncerTsx21.__closure = items2;
  useMediaViewerSyncerTsx21.__workletHash = 7606430517150;
  useMediaViewerSyncerTsx21.__initData = tmp5;
  let items3 = [
    closure_30,
    onStartReached,
    num,
    5,
    require("../../../../_runtime/metro/01714__.js").scheduleOnRN,
    thumbnailsPerMessage,
    onEndReached,
    sum,
  ];
  _require = undefined;
  c1 = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items3;
  function useMediaViewerSyncerTsx22(arg0) {
    let tmp2 = null != c0;
    if (tmp2) {
      tmp2 = arg0 < c1 + c2;
    }
    if (tmp2) {
      _undefined(c0);
    }
    let tmp7 = c4;
    if (c4) {
      tmp7 = null != c5;
    }
    if (tmp7) {
      tmp7 = arg0 >= c6 - c2;
    }
    if (tmp7) {
      _undefined(c5, { distanceFromEnd: 0 });
    }
  }
  let items4 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14];
  useMediaViewerSyncerTsx22.__closure = items4;
  useMediaViewerSyncerTsx22.__workletHash = 15643273037702;
  useMediaViewerSyncerTsx22.__initData = tmp7;
  let animatedReaction = require("../../../../_runtime/metro/01661__.js").useAnimatedReaction(
    useMediaViewerSyncerTsx21,
    useMediaViewerSyncerTsx22,
  );
  let items5 = [sources, num, memo, onEndReached, onEndReachedThreshold, thumbnailsPerMessage];
  return noop.useMemo(() => {
    closure_0 = sources;
    let start = firstIndex;
    dependencyMap = c5;
    function onSelectedIndexChange() {
      if ("thumbnails" === swipeSource.get()) {
        const MediaViewerAnalytics = c0(9017).MediaViewerAnalytics;
        MediaViewerAnalytics.markActionPerformed(c0(9017).IncrementableMediaViewerActions.THUMBNAIL_SWIPE);
      } else if ("viewer" === swipeSource.get()) {
        const MediaViewerAnalytics3 = c0(9017).MediaViewerAnalytics;
        MediaViewerAnalytics3.markActionPerformed(c0(9017).IncrementableMediaViewerActions.VIEWER_SWIPE);
      }
      const MediaViewerAnalytics2 = c0(9017).MediaViewerAnalytics;
      MediaViewerAnalytics2.markActionPerformed(c0(9017).IncrementableMediaViewerActions.SELECTED_ITEM_CHANGE);
    }
    function useThumbnailStyle(width, index) {
      const bound = Math.max(Math.min(width.width * (c4 / width.height), c5), c6);
      items = [closure_2_18, closure_1_5, c6, c0(1661).interpolate, closure_1_7, index, bound];
      c0 = undefined;
      c4 = undefined;
      [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items;
      function useMediaViewerSyncerTsx10() {
        if (_undefined.get() > 0) {
          let tmp8 = c1;
        } else {
          items = [c4 - 1, c4, c4 + 1];
          const items1 = [c1, c5, c1];
          tmp8 = _undefined3(_undefined4.get(), items, items1, "clamp");
        }
        return tmp8;
      }
      let items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12];
      useMediaViewerSyncerTsx10.__closure = items1;
      useMediaViewerSyncerTsx10.__workletHash = 11768159525626;
      useMediaViewerSyncerTsx10.__initData = tmp6;
      const derivedValue = c0(1661).useDerivedValue(useMediaViewerSyncerTsx10);
      let obj = c0(1661);
      const tmp = c4;
      const items2 = [
        closure_2_19,
        closure_1_8,
        derivedValue,
        c0(5866).withSpring,
        c0(5872).Reanimated3DefaultSpringConfig,
        tmp,
        c0(1661).interpolate,
        closure_1_7,
        index,
      ];
      c0 = undefined;
      c1 = undefined;
      dependencyMap = undefined;
      c3 = undefined;
      c4 = undefined;
      c5 = undefined;
      c6 = undefined;
      c7 = undefined;
      [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22] = items2;
      function useMediaViewerSyncerTsx11() {
        if (_undefined.get() > 0) {
          value = _undefined2.get();
        } else {
          const obj = {};
          const value2 = _undefined2.get();
          const merged = Object.assign(c3);
          obj.overshootClamping = true;
          value = _undefined3(value2, obj);
        }
        const size = { width: value, height, opacity: null };
        items = [c7 - 1, c7, c7 + 1];
        size.opacity = _undefined5(_undefined6.get(), items, [0.4, 1, 0.4], "clamp");
        return size;
      }
      const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22];
      useMediaViewerSyncerTsx11.__closure = items3;
      useMediaViewerSyncerTsx11.__workletHash = 15952100298439;
      useMediaViewerSyncerTsx11.__initData = tmp14;
      return c0(1661).useAnimatedStyle(useMediaViewerSyncerTsx11);
    }
    let selectedIndex = _undefined2.selectedIndex;
    ({
      thumbnailsIndex: c4,
      thumbnailsScrolling: c5,
      thumbnailsAnimateTo: c6,
      viewerPos: closure_7,
      viewerScrolling: closure_8,
      zoomed,
    } = _undefined2);
    const swipeSource = _undefined2.swipeSource;
    let obj = {
      index: selectedIndex,
      sources,
      firstIndex,
      getSource(arg0) {
        return closure_0[arg0 - closure_1];
      },
      zoomed,
      getThumbnailRange(arg0) {
        if (closure_2) {
          const messageThumbnailRange = c0(9048).getMessageThumbnailRange(closure_0, arg0 - start);
          const obj3 = { start: messageThumbnailRange.start + start, count: messageThumbnailRange.count };
          return obj3;
        } else {
          const obj = { start, count: closure_0.length };
          return obj;
        }
      },
      useThumbnailsProps(memo) {
        start = memo.start;
        const animatedRef = c0(1661).useAnimatedRef();
        let obj = c0(1661);
        const width = c0(9049).useMediaViewerDimensions().width;
        const rect = start(1636)();
        const obj2 = c0(9049);
        items = [closure_2_9, closure_1_5, 2, swipeSource];
        [tmp6, tmp7, tmp8, tmp9] = items;
        const obj4 = { onBeginDrag: null, onEndDrag: null, onScroll: null, onMomentumBegin: null, onMomentumEnd: null };
        function useMediaViewerSyncerTsx1() {
          const result = _undefined.set(_undefined.get() | c1);
          const result1 = _undefined3.set("thumbnails");
        }
        const items1 = [tmp7, tmp8, tmp9];
        useMediaViewerSyncerTsx1.__closure = items1;
        useMediaViewerSyncerTsx1.__workletHash = 3578295959116;
        useMediaViewerSyncerTsx1.__initData = tmp6;
        obj4.onBeginDrag = useMediaViewerSyncerTsx1;
        const items2 = [closure_2_10, closure_1_5, 2];
        c0 = undefined;
        start = undefined;
        [tmp10, tmp11, tmp12] = items2;
        function useMediaViewerSyncerTsx2() {
          const result = _undefined.set(_undefined.get() & ~c1);
        }
        const items3 = [tmp11, tmp12];
        useMediaViewerSyncerTsx2.__closure = items3;
        useMediaViewerSyncerTsx2.__workletHash = 5863096789454;
        useMediaViewerSyncerTsx2.__initData = tmp10;
        obj4.onEndDrag = useMediaViewerSyncerTsx2;
        const items4 = [
          closure_2_11,
          start,
          closure_2_7,
          swipeSource,
          start + memo.count - 1,
          onEndReachedThreshold,
          _undefined2,
          NEGATIVE_INFINITY,
          selectedIndex,
          closure_1_8,
          closure_1_5,
          c0(1714).scheduleOnRN,
          onSelectedIndexChange,
        ];
        selectedIndex = undefined;
        c8 = undefined;
        c9 = undefined;
        c10 = undefined;
        c11 = undefined;
        [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30] = items4;
        function useMediaViewerSyncerTsx3(contentOffset) {
          const sum = c0 + contentOffset.contentOffset.x / c1;
          if ("thumbnails" === _undefined3.get()) {
            const _Math3 = Math;
            const _Math4 = Math;
            const _Math5 = Math;
            const result = _undefined5.set(Math.max(c0, Math.min(Math.round(sum), c3)));
          } else {
            const _Math = Math;
            const _Math2 = Math;
          }
          if (_undefined6.get() === c6) {
            let tmp11 = 0 !== _undefined9.get();
            if (!tmp11) {
              tmp11 = 0 !== _undefined10.get();
            }
            let tmp13 = "thumbnails" === _undefined3.get() && tmp11;
            if (tmp13) {
              value = _undefined5.get();
              tmp13 = value !== _undefined8.get();
            }
            if (tmp13) {
              const result1 = _undefined8.set(_undefined5.get());
              _undefined11(c11);
            }
          } else {
            const value2 = _undefined5.get();
            if (value2 === _undefined6.get()) {
              const result2 = _undefined6.set(tmp8);
              const result3 = _undefined8.set(_undefined5.get());
            }
          }
        }
        const items5 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30];
        useMediaViewerSyncerTsx3.__closure = items5;
        useMediaViewerSyncerTsx3.__workletHash = 4425279151608;
        useMediaViewerSyncerTsx3.__initData = tmp18;
        obj4.onScroll = useMediaViewerSyncerTsx3;
        const items6 = [closure_2_12, closure_1_5, 4, swipeSource];
        [tmp31, tmp32, tmp33, tmp34] = items6;
        function useMediaViewerSyncerTsx4() {
          const result = _undefined.set(_undefined.get() | c1);
          const result1 = _undefined3.set("thumbnails");
        }
        const items7 = [tmp32, tmp33, tmp34];
        useMediaViewerSyncerTsx4.__closure = items7;
        useMediaViewerSyncerTsx4.__workletHash = 5839468219817;
        useMediaViewerSyncerTsx4.__initData = tmp31;
        obj4.onMomentumBegin = useMediaViewerSyncerTsx4;
        const items8 = [closure_2_13, closure_1_5, 4];
        c0 = undefined;
        start = undefined;
        [tmp35, tmp36, tmp37] = items8;
        function useMediaViewerSyncerTsx5() {
          const result = _undefined.set(_undefined.get() & ~c1);
        }
        const items9 = [tmp36, tmp37];
        useMediaViewerSyncerTsx5.__closure = items9;
        useMediaViewerSyncerTsx5.__workletHash = 1652224521449;
        useMediaViewerSyncerTsx5.__initData = tmp35;
        obj4.onMomentumEnd = useMediaViewerSyncerTsx5;
        const obj3 = c0(1661);
        const callback = selectedIndex.useCallback((arg0) => {
          if (!_undefined10.get()) {
            const result = _undefined7.set(arg0);
            const result1 = _undefined11.set("thumbnails");
          }
        }, []);
        const animatedScrollHandler = c0(1661).useAnimatedScrollHandler(obj4);
        const items10 = [
          closure_2_14,
          _undefined2,
          NEGATIVE_INFINITY,
          c0(1661).scrollTo,
          animatedRef,
          start,
          closure_2_7,
        ];
        c0 = undefined;
        start = undefined;
        [tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46] = items10;
        function useMediaViewerSyncerTsx6() {
          value = _undefined.get();
          if (value !== c1) {
            _undefined3(c3, (value - c4) * c5, 0, true);
          }
        }
        const items11 = [tmp41, tmp42, tmp43, tmp44, tmp45, tmp46];
        useMediaViewerSyncerTsx6.__closure = items11;
        useMediaViewerSyncerTsx6.__workletHash = 1492374984925;
        useMediaViewerSyncerTsx6.__initData = tmp40;
        const derivedValue = c0(1661).useDerivedValue(useMediaViewerSyncerTsx6);
        const tmpResult = c0(1661);
        const items12 = [
          closure_2_15,
          closure_1_8,
          onEndReachedThreshold,
          closure_1_7,
          c0(1661).scrollTo,
          animatedRef,
          start,
          closure_2_7,
        ];
        c0 = undefined;
        [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56] = items12;
        function useMediaViewerSyncerTsx7() {
          let tmp = 0 !== _undefined.get();
          if (tmp) {
            value = _undefined2.get();
            tmp = value !== _undefined3.get();
          }
          if (tmp) {
            _undefined4(c4, (_undefined3.get() - c5) * c6, 0, false);
          }
        }
        const items13 = [tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56];
        useMediaViewerSyncerTsx7.__closure = items13;
        useMediaViewerSyncerTsx7.__workletHash = 13414176638214;
        useMediaViewerSyncerTsx7.__initData = tmp49;
        const derivedValue1 = c0(1661).useDerivedValue(useMediaViewerSyncerTsx7);
        const mapped = _undefined.map((item, index) => c1 + index);
        const mapped1 = _undefined.map((item) => {
          const size = _undefined(_undefined3[10]).flattenSource(item);
          let num = 0;
          if (null != size) {
            const _Math = Math;
            const _Math2 = Math;
            num = (Math.max(Math.min(size.width * (c4 / size.height), c5), c6) - c6) / 2;
          }
          return num;
        });
        const tmpResult4 = c0(1661);
        const items14 = [
          closure_2_16,
          closure_1_5,
          c0(1661).interpolate,
          closure_1_7,
          mapped,
          mapped1,
          closure_1_8,
          c0(5866).withSpring,
          c0(5872).Reanimated3DefaultSpringConfig,
        ];
        c0 = undefined;
        start = undefined;
        dependencyMap = undefined;
        selectedIndex = undefined;
        c4 = undefined;
        c5 = undefined;
        c6 = undefined;
        c7 = undefined;
        [tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68] = items14;
        function useMediaViewerSyncerTsx8() {
          let num = 0;
          if (_undefined.get() <= 0) {
            num = -_undefined2(_undefined3.get(), c3, c4, "clamp");
          }
          let marginEnd = num;
          if (_undefined6.get() <= 0) {
            const obj = {};
            const merged = Object.assign(c7);
            obj.overshootClamping = true;
            marginEnd = _undefined7(num, obj);
          }
          return { marginEnd };
        }
        const items15 = [tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68];
        useMediaViewerSyncerTsx8.__closure = items15;
        useMediaViewerSyncerTsx8.__workletHash = 12668615773325;
        useMediaViewerSyncerTsx8.__initData = tmp60;
        const animatedStyle = c0(1661).useAnimatedStyle(useMediaViewerSyncerTsx8);
        const diff = (width - closure_2_7) / 2 - rect.left;
        const diff1 = (width - closure_2_7) / 2 - rect.right;
        const tmpResult5 = c0(1661);
        const items16 = [closure_2_17, zoomed];
        c0 = undefined;
        [tmp72, tmp73] = items16;
        function useMediaViewerSyncerTsx9() {
          return !_undefined.get();
        }
        const items17 = [tmp73];
        useMediaViewerSyncerTsx9.__closure = items17;
        useMediaViewerSyncerTsx9.__workletHash = 12971898453893;
        useMediaViewerSyncerTsx9.__initData = tmp72;
        const tmpResult6 = c0(1661);
        return {
          ref: animatedRef,
          bufferStyle: animatedStyle,
          headerBufferSize: diff,
          footerBufferSize: diff1,
          scrollEnabled: c0(1661).useDerivedValue(useMediaViewerSyncerTsx9),
          onScroll: animatedScrollHandler,
          onSelect: callback,
          useThumbnailStyle,
          screenWidth: width,
        };
      },
      usePagerProps() {
        const width = _undefined(9049).useMediaViewerDimensions().width;
        let obj = _undefined(9049);
        const sharedValue = _undefined(1661).useSharedValue(selectedIndex.get());
        const obj2 = _undefined(1661);
        items = [closure_1_20, selectedIndex];
        [tmp4, tmp5] = items;
        function useMediaViewerSyncerTsx12() {
          return _undefined.get();
        }
        let items1 = [tmp5];
        useMediaViewerSyncerTsx12.__closure = items1;
        useMediaViewerSyncerTsx12.__workletHash = 16320079824126;
        useMediaViewerSyncerTsx12.__initData = tmp4;
        let items2 = [closure_1_21, sharedValue];
        [tmp6, tmp7] = items2;
        function useMediaViewerSyncerTsx13(arg0) {
          return _undefined.set(arg0);
        }
        let items3 = [tmp7];
        useMediaViewerSyncerTsx13.__closure = items3;
        useMediaViewerSyncerTsx13.__workletHash = 16212024556939;
        useMediaViewerSyncerTsx13.__initData = tmp6;
        const animatedReaction = _undefined(1661).useAnimatedReaction(
          useMediaViewerSyncerTsx12,
          useMediaViewerSyncerTsx13,
        );
        const obj3 = _undefined(1661);
        let items4 = [closure_1_22, closure_6];
        [tmp9, tmp10] = items4;
        function useMediaViewerSyncerTsx14() {
          return _undefined.get();
        }
        let items5 = [tmp10];
        useMediaViewerSyncerTsx14.__closure = items5;
        useMediaViewerSyncerTsx14.__workletHash = 2804036142520;
        useMediaViewerSyncerTsx14.__initData = tmp9;
        let items6 = [closure_1_23, closure_1_8, sharedValue];
        c0 = undefined;
        c1 = undefined;
        [tmp11, tmp12, tmp13] = items6;
        function useMediaViewerSyncerTsx15(arg0, arg1) {
          let tmp = null !== arg1;
          if (tmp) {
            tmp = arg0 !== c0;
          }
          if (tmp) {
            const result = _undefined2.set(arg0);
          }
        }
        let items7 = [tmp12, tmp13];
        useMediaViewerSyncerTsx15.__closure = items7;
        useMediaViewerSyncerTsx15.__workletHash = 14966359291331;
        useMediaViewerSyncerTsx15.__initData = tmp11;
        const animatedReaction1 = _undefined(1661).useAnimatedReaction(
          useMediaViewerSyncerTsx14,
          useMediaViewerSyncerTsx15,
        );
        dependencyMap = c1;
        const diff = c1 + c0.length - 1;
        selectedIndex = diff;
        let items8 = [c1, diff, sharedValue, width];
        const tmpResult = _undefined(1661);
        return {
          onScrollWorklets: selectedIndex.useMemo(() => {
            items = [closure_3_24, closure_2_8, 2, swipeSource, closure_2_6, NEGATIVE_INFINITY];
            [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8] = items;
            let obj = {
              onBeginDrag: null,
              onEndDrag: null,
              onScroll: null,
              onMomentumBegin: null,
              onMomentumEnd: null,
            };
            function useMediaViewerSyncerTsx16() {
              const result = _undefined.set(_undefined.get() | c1);
              const result1 = _undefined2.set("viewer");
              const result2 = _undefined3.set(c4);
            }
            const items1 = [tmp4, tmp5, tmp6, tmp7, tmp8];
            useMediaViewerSyncerTsx16.__closure = items1;
            useMediaViewerSyncerTsx16.__workletHash = 13698803219084;
            useMediaViewerSyncerTsx16.__initData = tmp3;
            obj.onBeginDrag = useMediaViewerSyncerTsx16;
            const items2 = [closure_3_25, closure_2_8, 2];
            _undefined = undefined;
            c1 = undefined;
            [tmp9, tmp10, tmp11] = items2;
            function useMediaViewerSyncerTsx17() {
              const result = _undefined.set(_undefined.get() & ~c1);
            }
            const items3 = [tmp10, tmp11];
            useMediaViewerSyncerTsx17.__closure = items3;
            useMediaViewerSyncerTsx17.__workletHash = 13199463155903;
            useMediaViewerSyncerTsx17.__initData = tmp9;
            obj.onEndDrag = useMediaViewerSyncerTsx17;
            const items4 = [
              closure_3_26,
              closure_2_7,
              _undefined,
              swipeSource,
              _undefined(9050).resolveSelectedIndex,
              _undefined2,
              diff,
              c1,
              selectedIndex,
              _undefined(1714).scheduleOnRN,
              onSelectedIndexChange,
            ];
            c3 = undefined;
            c4 = undefined;
            c5 = undefined;
            c6 = undefined;
            c7 = undefined;
            c8 = undefined;
            c9 = undefined;
            [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22] = items4;
            function useMediaViewerSyncerTsx18(offsetX) {
              const result = _undefined.set(offsetX / pageSize);
              if ("viewer" === _undefined2.get()) {
                const obj = { offsetX, pageSize, minIndex, maxIndex };
                const tmp6 = _undefined3(obj);
                if (null != tmp6) {
                  const result1 = _undefined4.set(tmp6);
                  if (_undefined5.get() !== tmp6) {
                    const result2 = _undefined5.set(tmp6);
                    _undefined6(c9);
                  }
                }
              }
            }
            const items5 = [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22];
            useMediaViewerSyncerTsx18.__closure = items5;
            useMediaViewerSyncerTsx18.__workletHash = 10134125964854;
            useMediaViewerSyncerTsx18.__initData = tmp12;
            obj.onScroll = useMediaViewerSyncerTsx18;
            const items6 = [closure_3_27, closure_2_8, 4, swipeSource];
            dependencyMap = undefined;
            [tmp23, tmp24, tmp25, tmp26] = items6;
            function useMediaViewerSyncerTsx19() {
              const result = _undefined.set(_undefined.get() | c1);
              const result1 = _undefined2.set("viewer");
            }
            const items7 = [tmp24, tmp25, tmp26];
            useMediaViewerSyncerTsx19.__closure = items7;
            useMediaViewerSyncerTsx19.__workletHash = 4763744104597;
            useMediaViewerSyncerTsx19.__initData = tmp23;
            obj.onMomentumBegin = useMediaViewerSyncerTsx19;
            const items8 = [closure_3_28, closure_2_8, 4];
            _undefined = undefined;
            c1 = undefined;
            [tmp27, tmp28, tmp29] = items8;
            function useMediaViewerSyncerTsx20() {
              const result = _undefined.set(_undefined.get() & ~c1);
            }
            const items9 = [tmp28, tmp29];
            useMediaViewerSyncerTsx20.__closure = items9;
            useMediaViewerSyncerTsx20.__workletHash = 14512240995099;
            useMediaViewerSyncerTsx20.__initData = tmp27;
            obj.onMomentumEnd = useMediaViewerSyncerTsx20;
            return obj;
          }, items8),
          pagerIndex: sharedValue,
        };
      },
      onEndReached: null,
      onEndReachedThreshold: null,
    };
    let tmp2;
    if (!c5) {
      tmp2 = c3;
    }
    obj.onEndReached = tmp2;
    obj.onEndReachedThreshold = onEndReachedThreshold;
    return obj;
  }, items5);
}
export function useHasThumbnails(syncer) {
  return syncer.getThumbnailRange(useStateFromSharedValueDefault(syncer.index)).count > 1;
}
