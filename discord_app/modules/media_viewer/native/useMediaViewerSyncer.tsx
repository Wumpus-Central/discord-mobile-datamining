// discord_app/modules/media_viewer/native/useMediaViewerSyncer.tsx
import _mod1659 from "../../../../_runtime/metro/01659__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const Constants = fn(8947);
({
  THUMBNAIL_HEIGHT: closure_4,
  THUMBNAIL_MAX_WIDTH: hasOwnProperty,
  THUMBNAIL_MIN_WIDTH: closure_6,
  THUMBNAIL_WIDTH_MARGIN: metroImportDefault,
} = Constants);
let closure_8 = {
  code: "(function useMediaViewerSyncerTsx1(){let[thumbnailsScrolling,SCROLLING_DRAG,swipeSource]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()|SCROLLING_DRAG);swipeSource.set('thumbnails');})",
};
let closure_9 = {
  code: "(function useMediaViewerSyncerTsx2(){let[thumbnailsScrolling,SCROLLING_DRAG]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()&~SCROLLING_DRAG);})",
};
let closure_10 = {
  code: "(function useMediaViewerSyncerTsx3(event){let[THUMBNAIL_WIDTH_MARGIN,swipeSource,maxIndex,thumbnailsIndex,thumbnailsAnimateTo,selectedIndex,viewerScrolling,thumbnailsScrolling,scheduleOnRN,onSelectedIndexChange]=this.__closure;const thumbnails=event.contentOffset.x/THUMBNAIL_WIDTH_MARGIN;if(swipeSource.get()==='thumbnails'||Math.abs(Math.round(thumbnails)-thumbnails)<0.01){const index=Math.max(0,Math.min(Math.round(thumbnails),maxIndex));thumbnailsIndex.set(index);}if(thumbnailsAnimateTo.get()>=0){if(thumbnailsIndex.get()===thumbnailsAnimateTo.get()){thumbnailsAnimateTo.set(-1);selectedIndex.set(thumbnailsIndex.get());}return;}const wasTouched=viewerScrolling.get()!==0||thumbnailsScrolling.get()!==0;if(swipeSource.get()==='thumbnails'&&wasTouched&&thumbnailsIndex.get()!==selectedIndex.get()){selectedIndex.set(thumbnailsIndex.get());scheduleOnRN(onSelectedIndexChange);}})",
};
let closure_11 = {
  code: "(function useMediaViewerSyncerTsx4(){let[thumbnailsScrolling,SCROLLING_MOMENTUM,swipeSource]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()|SCROLLING_MOMENTUM);swipeSource.set('thumbnails');})",
};
let closure_12 = {
  code: "(function useMediaViewerSyncerTsx5(){let[thumbnailsScrolling,SCROLLING_MOMENTUM]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()&~SCROLLING_MOMENTUM);})",
};
let closure_13 = {
  code: "(function useMediaViewerSyncerTsx6(){let[thumbnailsAnimateTo,scrollTo,ref,THUMBNAIL_WIDTH_MARGIN]=this.__closure;const target=thumbnailsAnimateTo.get();if(target>=0)scrollTo(ref,target*THUMBNAIL_WIDTH_MARGIN,0,true);})",
};
let closure_14 = {
  code: "(function useMediaViewerSyncerTsx7(){let[viewerScrolling,thumbnailsIndex,viewerPos,scrollTo,ref,THUMBNAIL_WIDTH_MARGIN]=this.__closure;if(viewerScrolling.get()===0||thumbnailsIndex.get()===viewerPos.get())return;scrollTo(ref,viewerPos.get()*THUMBNAIL_WIDTH_MARGIN,0,false);})",
};
let closure_15 = {
  code: "(function useMediaViewerSyncerTsx8(){let[thumbnailsScrolling,interpolate,viewerPos,interpolateInput,interpolateOutput,viewerScrolling,withSpring,Reanimated3DefaultSpringConfig]=this.__closure;const margin=thumbnailsScrolling.get()>0?0:-interpolate(viewerPos.get(),interpolateInput,interpolateOutput,'clamp');return{marginEnd:viewerScrolling.get()>0?margin:withSpring(margin,{...Reanimated3DefaultSpringConfig,overshootClamping:true})};})",
};
let closure_16 = { code: "(function useMediaViewerSyncerTsx9(){let[zoomed]=this.__closure;return!zoomed.get();})" };
let closure_17 = {
  code: "(function useMediaViewerSyncerTsx10(){let[thumbnailsScrolling,THUMBNAIL_MIN_WIDTH,interpolate,viewerPos,index,sourceWidth]=this.__closure;return thumbnailsScrolling.get()>0?THUMBNAIL_MIN_WIDTH:interpolate(viewerPos.get(),[index-1,index,index+1],[THUMBNAIL_MIN_WIDTH,sourceWidth,THUMBNAIL_MIN_WIDTH],'clamp');})",
};
let closure_18 = {
  code: "(function useMediaViewerSyncerTsx11(){let[viewerScrolling,width,withSpring,Reanimated3DefaultSpringConfig,THUMBNAIL_HEIGHT,interpolate,viewerPos,index]=this.__closure;return{width:viewerScrolling.get()>0?width.get():withSpring(width.get(),{...Reanimated3DefaultSpringConfig,overshootClamping:true}),height:THUMBNAIL_HEIGHT,opacity:interpolate(viewerPos.get(),[index-1,index,index+1],[0.4,1,0.4],'clamp')};})",
};
let closure_19 = {
  code: "(function useMediaViewerSyncerTsx12(){let[selectedIndex]=this.__closure;return selectedIndex.get();})",
};
let closure_20 = {
  code: "(function useMediaViewerSyncerTsx13(index){let[pagerIndex]=this.__closure;return pagerIndex.set(index);})",
};
let closure_21 = {
  code: "(function useMediaViewerSyncerTsx14(){let[thumbnailsAnimateTo]=this.__closure;return thumbnailsAnimateTo.get();})",
};
let closure_22 = {
  code: "(function useMediaViewerSyncerTsx15(target,previous){let[pagerIndex]=this.__closure;if(previous!==null&&target!==-1)pagerIndex.set(target);})",
};
let closure_23 = {
  code: "(function useMediaViewerSyncerTsx16(){let[viewerScrolling,SCROLLING_DRAG,swipeSource,thumbnailsAnimateTo]=this.__closure;viewerScrolling.set(viewerScrolling.get()|SCROLLING_DRAG);swipeSource.set('viewer');thumbnailsAnimateTo.set(-1);})",
};
let closure_24 = {
  code: "(function useMediaViewerSyncerTsx17(){let[viewerScrolling,SCROLLING_DRAG]=this.__closure;viewerScrolling.set(viewerScrolling.get()&~SCROLLING_DRAG);})",
};
let closure_25 = {
  code: "(function useMediaViewerSyncerTsx18(offsetX){let[viewerPos,screenWidth,swipeSource,resolveSelectedIndex,maxIndex,pagerIndex,selectedIndex,scheduleOnRN,onSelectedIndexChange]=this.__closure;viewerPos.set(offsetX/screenWidth);if(swipeSource.get()!=='viewer')return;const nearest=resolveSelectedIndex({offsetX:offsetX,pageSize:screenWidth,maxIndex:maxIndex});if(nearest==null)return;pagerIndex.set(nearest);if(selectedIndex.get()===nearest)return;selectedIndex.set(nearest);scheduleOnRN(onSelectedIndexChange);})",
};
let closure_26 = {
  code: "(function useMediaViewerSyncerTsx19(){let[viewerScrolling,SCROLLING_MOMENTUM,swipeSource]=this.__closure;viewerScrolling.set(viewerScrolling.get()|SCROLLING_MOMENTUM);swipeSource.set('viewer');})",
};
let closure_27 = {
  code: "(function useMediaViewerSyncerTsx20(){let[viewerScrolling,SCROLLING_MOMENTUM]=this.__closure;viewerScrolling.set(viewerScrolling.get()&~SCROLLING_MOMENTUM);})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/useMediaViewerSyncer.tsx");

export function useMediaViewerSyncer(sources) {
  sources = sources.sources;
  const initialIndex = sources.initialIndex;
  const onEndReached = sources.onEndReached;
  const onEndReachedThreshold = sources.onEndReachedThreshold;
  items = [initialIndex];
  const memo = onEndReachedThreshold.useMemo(() => {
    const obj = {
      selectedIndex: _mod1659.makeMutable(initialIndex),
      thumbnailsIndex: null,
      thumbnailsScrolling: null,
      thumbnailsAnimateTo: null,
      viewerPos: null,
      viewerScrolling: null,
      zoomed: null,
      swipeSource: null,
    };
    obj.thumbnailsIndex = _mod1659.makeMutable(initialIndex);
    obj.thumbnailsScrolling = _mod1659.makeMutable(0);
    obj.thumbnailsAnimateTo = _mod1659.makeMutable(-1);
    obj.viewerPos = _mod1659.makeMutable(initialIndex);
    obj.viewerScrolling = _mod1659.makeMutable(0);
    obj.zoomed = _mod1659.makeMutable(false);
    obj.swipeSource = _mod1659.makeMutable(undefined);
    return obj;
  }, items);
  let items1 = [sources, memo, onEndReached, onEndReachedThreshold];
  return onEndReachedThreshold.useMemo(() => {
    function onSelectedIndexChange() {
      if ("thumbnails" === swipeSource.get()) {
        const MediaViewerAnalytics = sources(onEndReached[2]).MediaViewerAnalytics;
        MediaViewerAnalytics.markActionPerformed(
          sources(onEndReached[2]).IncrementableMediaViewerActions.THUMBNAIL_SWIPE,
        );
      } else if ("viewer" === swipeSource.get()) {
        const MediaViewerAnalytics3 = sources(onEndReached[2]).MediaViewerAnalytics;
        MediaViewerAnalytics3.markActionPerformed(
          sources(onEndReached[2]).IncrementableMediaViewerActions.VIEWER_SWIPE,
        );
      }
      const MediaViewerAnalytics2 = sources(onEndReached[2]).MediaViewerAnalytics;
      MediaViewerAnalytics2.markActionPerformed(
        sources(onEndReached[2]).IncrementableMediaViewerActions.SELECTED_ITEM_CHANGE,
      );
    }
    function useThumbnailStyle(width, index) {
      const bound = Math.max(Math.min(width.width * (memo / width.height), closure_2_5), closure_2_6);
      items = [closure_2_17, React, closure_2_6, sources(onEndReached[3]).interpolate, closure_1_5, index, bound];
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
      const derivedValue = sources(onEndReached[3]).useDerivedValue(useMediaViewerSyncerTsx10);
      let obj = sources(onEndReached[3]);
      const items2 = [
        closure_2_18,
        closure_1_6,
        derivedValue,
        sources(onEndReached[4]).withSpring,
        sources(onEndReached[5]).Reanimated3DefaultSpringConfig,
        memo,
        sources(onEndReached[3]).interpolate,
        closure_1_5,
        index,
      ];
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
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
      return sources(onEndReached[3]).useAnimatedStyle(useMediaViewerSyncerTsx11);
    }
    const selectedIndex = memo.selectedIndex;
    ({
      thumbnailsIndex: onEndReached,
      thumbnailsScrolling: onEndReachedThreshold,
      thumbnailsAnimateTo: memo,
      viewerPos: closure_5,
      viewerScrolling: closure_6,
      zoomed,
    } = memo);
    const swipeSource = memo.swipeSource;
    return {
      index: selectedIndex,
      sources,
      zoomed,
      useThumbnailsProps() {
        const diff = _undefined.length - 1;
        const animatedRef = sources(onEndReached[3]).useAnimatedRef();
        let obj = sources(onEndReached[3]);
        const width = sources(onEndReached[6]).useMediaViewerDimensions().width;
        const rect = initialIndex(onEndReached[7])();
        const obj2 = sources(onEndReached[6]);
        items = [closure_2_8, React, 2, swipeSource];
        [tmp7, tmp8, tmp9, tmp10] = items;
        const obj4 = { onBeginDrag: null, onEndDrag: null, onScroll: null, onMomentumBegin: null, onMomentumEnd: null };
        function useMediaViewerSyncerTsx1() {
          const result = _undefined.set(_undefined.get() | c1);
          const result1 = _undefined3.set("thumbnails");
        }
        const items1 = [tmp8, tmp9, tmp10];
        useMediaViewerSyncerTsx1.__closure = items1;
        useMediaViewerSyncerTsx1.__workletHash = 3578295959116;
        useMediaViewerSyncerTsx1.__initData = tmp7;
        obj4.onBeginDrag = useMediaViewerSyncerTsx1;
        const items2 = [closure_2_9, React, 2];
        [tmp11, tmp12, tmp13] = items2;
        function useMediaViewerSyncerTsx2() {
          const result = _undefined.set(_undefined.get() & ~c1);
        }
        const items3 = [tmp12, tmp13];
        useMediaViewerSyncerTsx2.__closure = items3;
        useMediaViewerSyncerTsx2.__workletHash = 5863096789454;
        useMediaViewerSyncerTsx2.__initData = tmp11;
        obj4.onEndDrag = useMediaViewerSyncerTsx2;
        const items4 = [
          closure_2_10,
          closure_2_7,
          swipeSource,
          diff,
          dependencyMap,
          memo,
          selectedIndex,
          closure_1_6,
          React,
          sources(onEndReached[8]).scheduleOnRN,
          onSelectedIndexChange,
        ];
        c8 = undefined;
        c9 = undefined;
        [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items4;
        function useMediaViewerSyncerTsx3(contentOffset) {
          const result = contentOffset.contentOffset.x / c0;
          if ("thumbnails" === _undefined2.get()) {
            const _Math3 = Math;
            const _Math4 = Math;
            const _Math5 = Math;
            const result1 = _undefined4.set(Math.max(0, Math.min(Math.round(result), c2)));
          } else {
            const _Math = Math;
            const _Math2 = Math;
          }
          if (_undefined5.get() >= 0) {
            value = _undefined4.get();
            if (value === _undefined5.get()) {
              const result2 = _undefined5.set(-1);
              const result3 = _undefined6.set(_undefined4.get());
            }
          } else {
            let tmp8 = 0 !== _undefined7.get();
            if (!tmp8) {
              tmp8 = 0 !== _undefined8.get();
            }
            let tmp9 = "thumbnails" === _undefined2.get() && tmp8;
            if (tmp9) {
              const value2 = _undefined4.get();
              tmp9 = value2 !== _undefined6.get();
            }
            if (tmp9) {
              const result4 = _undefined6.set(_undefined4.get());
              _undefined9(c9);
            }
          }
        }
        const items5 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28];
        useMediaViewerSyncerTsx3.__closure = items5;
        useMediaViewerSyncerTsx3.__workletHash = 8441412083345;
        useMediaViewerSyncerTsx3.__initData = tmp18;
        obj4.onScroll = useMediaViewerSyncerTsx3;
        const items6 = [closure_2_11, React, 4, swipeSource];
        [tmp29, tmp30, tmp31, tmp32] = items6;
        function useMediaViewerSyncerTsx4() {
          const result = _undefined.set(_undefined.get() | c1);
          const result1 = _undefined3.set("thumbnails");
        }
        const items7 = [tmp30, tmp31, tmp32];
        useMediaViewerSyncerTsx4.__closure = items7;
        useMediaViewerSyncerTsx4.__workletHash = 5839468219817;
        useMediaViewerSyncerTsx4.__initData = tmp29;
        obj4.onMomentumBegin = useMediaViewerSyncerTsx4;
        const items8 = [closure_2_12, React, 4];
        [tmp33, tmp34, tmp35] = items8;
        function useMediaViewerSyncerTsx5() {
          const result = _undefined.set(_undefined.get() & ~c1);
        }
        const items9 = [tmp34, tmp35];
        useMediaViewerSyncerTsx5.__closure = items9;
        useMediaViewerSyncerTsx5.__workletHash = 1652224521449;
        useMediaViewerSyncerTsx5.__initData = tmp33;
        obj4.onMomentumEnd = useMediaViewerSyncerTsx5;
        const obj3 = sources(onEndReached[3]);
        const callback = onEndReachedThreshold.useCallback((arg0) => {
          if (!_undefined8.get()) {
            const result = _undefined5.set(arg0);
            const result1 = _undefined9.set("thumbnails");
          }
        }, []);
        const animatedScrollHandler = sources(onEndReached[3]).useAnimatedScrollHandler(obj4);
        const items10 = [closure_2_13, memo, sources(onEndReached[3]).scrollTo, animatedRef, closure_2_7];
        [tmp38, tmp39, tmp40, tmp41, tmp42] = items10;
        function useMediaViewerSyncerTsx6() {
          value = _undefined.get();
          if (value >= 0) {
            _undefined2(c2, value * c3, 0, true);
          }
        }
        const items11 = [tmp39, tmp40, tmp41, tmp42];
        useMediaViewerSyncerTsx6.__closure = items11;
        useMediaViewerSyncerTsx6.__workletHash = 393427562179;
        useMediaViewerSyncerTsx6.__initData = tmp38;
        const derivedValue = sources(onEndReached[3]).useDerivedValue(useMediaViewerSyncerTsx6);
        const tmp2Result = sources(onEndReached[3]);
        const items12 = [
          closure_2_14,
          closure_1_6,
          dependencyMap,
          closure_1_5,
          sources(onEndReached[3]).scrollTo,
          animatedRef,
          closure_2_7,
        ];
        [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51] = items12;
        function useMediaViewerSyncerTsx7() {
          let tmp = 0 !== _undefined.get();
          if (tmp) {
            value = _undefined2.get();
            tmp = value !== _undefined3.get();
          }
          if (tmp) {
            _undefined4(c4, _undefined3.get() * c5, 0, false);
          }
        }
        const items13 = [tmp46, tmp47, tmp48, tmp49, tmp50, tmp51];
        useMediaViewerSyncerTsx7.__closure = items13;
        useMediaViewerSyncerTsx7.__workletHash = 2484694466982;
        useMediaViewerSyncerTsx7.__initData = tmp45;
        const derivedValue1 = sources(onEndReached[3]).useDerivedValue(useMediaViewerSyncerTsx7);
        const mapped = _undefined.map((item, index) => index);
        const mapped1 = _undefined.map((item) => {
          const size = _undefined(_undefined3[9]).flattenSource(item);
          let num = 0;
          if (null != size) {
            const _Math = Math;
            const _Math2 = Math;
            num = (Math.max(Math.min(size.width * (c4 / size.height), c5), c6) - c6) / 2;
          }
          return num;
        });
        const tmp2Result4 = sources(onEndReached[3]);
        const items14 = [
          closure_2_15,
          React,
          sources(onEndReached[3]).interpolate,
          closure_1_5,
          mapped,
          mapped1,
          closure_1_6,
          sources(onEndReached[4]).withSpring,
          sources(onEndReached[5]).Reanimated3DefaultSpringConfig,
        ];
        c1 = undefined;
        c2 = undefined;
        c3 = undefined;
        c4 = undefined;
        c5 = undefined;
        c6 = undefined;
        c7 = undefined;
        [tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63] = items14;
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
        const items15 = [tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63];
        useMediaViewerSyncerTsx8.__closure = items15;
        useMediaViewerSyncerTsx8.__workletHash = 12668615773325;
        useMediaViewerSyncerTsx8.__initData = tmp55;
        const animatedStyle = sources(onEndReached[3]).useAnimatedStyle(useMediaViewerSyncerTsx8);
        const diff1 = (width - closure_2_7) / 2 - rect.left;
        const diff2 = (width - closure_2_7) / 2 - rect.right;
        const tmp2Result5 = sources(onEndReached[3]);
        const items16 = [closure_2_16, zoomed];
        c0 = undefined;
        [tmp67, tmp68] = items16;
        function useMediaViewerSyncerTsx9() {
          return !_undefined.get();
        }
        const items17 = [tmp68];
        useMediaViewerSyncerTsx9.__closure = items17;
        useMediaViewerSyncerTsx9.__workletHash = 12971898453893;
        useMediaViewerSyncerTsx9.__initData = tmp67;
        const tmp2Result6 = sources(onEndReached[3]);
        return {
          ref: animatedRef,
          bufferStyle: animatedStyle,
          headerBufferSize: diff1,
          footerBufferSize: diff2,
          scrollEnabled: sources(onEndReached[3]).useDerivedValue(useMediaViewerSyncerTsx9),
          onScroll: animatedScrollHandler,
          onSelect: callback,
          useThumbnailStyle,
          screenWidth: width,
        };
      },
      usePagerProps() {
        const width = _undefined(8948).useMediaViewerDimensions().width;
        let obj = _undefined(8948);
        sharedValue = _undefined(1659).useSharedValue(sharedValue.get());
        const obj2 = _undefined(1659);
        items = [closure_1_19, sharedValue];
        [tmp4, tmp5] = items;
        function useMediaViewerSyncerTsx12() {
          return _undefined.get();
        }
        let items1 = [tmp5];
        useMediaViewerSyncerTsx12.__closure = items1;
        useMediaViewerSyncerTsx12.__workletHash = 16320079824126;
        useMediaViewerSyncerTsx12.__initData = tmp4;
        let items2 = [closure_1_20, sharedValue];
        [tmp6, tmp7] = items2;
        function useMediaViewerSyncerTsx13(arg0) {
          return _undefined.set(arg0);
        }
        let items3 = [tmp7];
        useMediaViewerSyncerTsx13.__closure = items3;
        useMediaViewerSyncerTsx13.__workletHash = 16212024556939;
        useMediaViewerSyncerTsx13.__initData = tmp6;
        const animatedReaction = _undefined(1659).useAnimatedReaction(
          useMediaViewerSyncerTsx12,
          useMediaViewerSyncerTsx13,
        );
        const obj3 = _undefined(1659);
        let items4 = [closure_1_21, closure_4];
        [tmp9, tmp10] = items4;
        function useMediaViewerSyncerTsx14() {
          return _undefined.get();
        }
        let items5 = [tmp10];
        useMediaViewerSyncerTsx14.__closure = items5;
        useMediaViewerSyncerTsx14.__workletHash = 2804036142520;
        useMediaViewerSyncerTsx14.__initData = tmp9;
        let items6 = [closure_1_22, sharedValue];
        length = undefined;
        [tmp11, tmp12] = items6;
        function useMediaViewerSyncerTsx15(arg0, arg1) {
          let tmp = null !== arg1;
          if (tmp) {
            tmp = -1 !== arg0;
          }
          if (tmp) {
            const result = _undefined.set(arg0);
          }
        }
        let items7 = [tmp12];
        useMediaViewerSyncerTsx15.__closure = items7;
        useMediaViewerSyncerTsx15.__workletHash = 7045323632403;
        useMediaViewerSyncerTsx15.__initData = tmp11;
        const animatedReaction1 = _undefined(1659).useAnimatedReaction(
          useMediaViewerSyncerTsx14,
          useMediaViewerSyncerTsx15,
        );
        const diff = length.length - 1;
        closure_2 = diff;
        let items8 = [diff, sharedValue, width];
        const tmpResult = _undefined(1659);
        return {
          onScrollWorklets: React.useMemo(() => {
            items = [closure_3_23, closure_2_6, 2, swipeSource, memo];
            [tmp3, tmp4, tmp5, tmp6, tmp7] = items;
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
              const result2 = _undefined3.set(-1);
            }
            const items1 = [tmp4, tmp5, tmp6, tmp7];
            useMediaViewerSyncerTsx16.__closure = items1;
            useMediaViewerSyncerTsx16.__workletHash = 4195941003452;
            useMediaViewerSyncerTsx16.__initData = tmp3;
            obj.onBeginDrag = useMediaViewerSyncerTsx16;
            const items2 = [closure_3_24, closure_2_6, 2];
            c0 = undefined;
            [tmp8, tmp9, tmp10] = items2;
            function useMediaViewerSyncerTsx17() {
              const result = _undefined.set(_undefined.get() & ~c1);
            }
            const items3 = [tmp9, tmp10];
            useMediaViewerSyncerTsx17.__closure = items3;
            useMediaViewerSyncerTsx17.__workletHash = 13199463155903;
            useMediaViewerSyncerTsx17.__initData = tmp8;
            obj.onEndDrag = useMediaViewerSyncerTsx17;
            const items4 = [
              closure_3_25,
              closure_2_5,
              c0,
              swipeSource,
              sources(onEndReached[10]).resolveSelectedIndex,
              diff,
              sharedValue,
              selectedIndex,
              sources(onEndReached[8]).scheduleOnRN,
              onSelectedIndexChange,
            ];
            c3 = undefined;
            c4 = undefined;
            c5 = undefined;
            c6 = undefined;
            c7 = undefined;
            c8 = undefined;
            [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items4;
            function useMediaViewerSyncerTsx18(offsetX) {
              const result = _undefined.set(offsetX / pageSize);
              if ("viewer" === _undefined2.get()) {
                const obj = { offsetX, pageSize, maxIndex };
                const tmp5 = _undefined3(obj);
                if (null != tmp5) {
                  const result1 = _undefined4.set(tmp5);
                  if (_undefined5.get() !== tmp5) {
                    const result2 = _undefined5.set(tmp5);
                    _undefined6(c8);
                  }
                }
              }
            }
            const items5 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
            useMediaViewerSyncerTsx18.__closure = items5;
            useMediaViewerSyncerTsx18.__workletHash = 2123802283768;
            useMediaViewerSyncerTsx18.__initData = tmp11;
            obj.onScroll = useMediaViewerSyncerTsx18;
            const items6 = [closure_3_26, closure_2_6, 4, swipeSource];
            c2 = undefined;
            [tmp21, tmp22, tmp23, tmp24] = items6;
            function useMediaViewerSyncerTsx19() {
              const result = _undefined.set(_undefined.get() | c1);
              const result1 = _undefined2.set("viewer");
            }
            const items7 = [tmp22, tmp23, tmp24];
            useMediaViewerSyncerTsx19.__closure = items7;
            useMediaViewerSyncerTsx19.__workletHash = 4763744104597;
            useMediaViewerSyncerTsx19.__initData = tmp21;
            obj.onMomentumBegin = useMediaViewerSyncerTsx19;
            const items8 = [closure_3_27, closure_2_6, 4];
            c0 = undefined;
            c1 = undefined;
            [tmp25, tmp26, tmp27] = items8;
            function useMediaViewerSyncerTsx20() {
              const result = _undefined.set(_undefined.get() & ~c1);
            }
            const items9 = [tmp26, tmp27];
            useMediaViewerSyncerTsx20.__closure = items9;
            useMediaViewerSyncerTsx20.__workletHash = 14512240995099;
            useMediaViewerSyncerTsx20.__initData = tmp25;
            obj.onMomentumEnd = useMediaViewerSyncerTsx20;
            return obj;
          }, items8),
          pagerIndex: sharedValue,
        };
      },
      onEndReached,
      onEndReachedThreshold,
    };
  }, items1);
}
