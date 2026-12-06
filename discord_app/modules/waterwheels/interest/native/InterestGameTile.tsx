// discord_app/modules/waterwheels/interest/native/InterestGameTile.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _mod1658 from "../../../../../_runtime/metro/01658__.js";
import _modDef2682 from "../../Waterwheels.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import GameCoverDefault from "../../native/GameCover.tsx";
import InterestTileEdgeDefault from "InterestTileEdge.tsx";
import InterestGridReveal from "InterestGridReveal.tsx";
import useInterestTileSelection from "useInterestTileSelection.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const _modDef1658 = _mod1658;
const useInterestTileSelectionDefault = useInterestTileSelection;

require = fn;
get_ActivityIndicator = fn(17);
({ PixelRatio: closure_4, Pressable: hasOwnProperty, StyleSheet: closure_6 } = get_ActivityIndicator);
const InterestGamePickerConstants = fn(18420);
({ MAX_SELECTIONS: metroImportDefault, TILE_ASPECT_RATIO: closure_8 } = InterestGamePickerConstants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5186);
let closure_11 = createStyles.createStyles((borderRadius) => {
  const obj = {
    wrapper: { borderRadius },
    fill: timestampProducer.absoluteFillObject,
    ring: null,
    interior: null,
    art: null,
  };
  const obj2 = {};
  const merged = Object.assign(timestampProducer.absoluteFillObject);
  obj2.borderRadius = borderRadius;
  obj2.backgroundColor = nativeDefault.colors.BACKGROUND_BRAND;
  obj.ring = obj2;
  obj.interior = { position: "absolute", inset: 0, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const obj3 = { position: "absolute", inset: 0, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.art = {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  return obj;
});
let closure_12 = {
  code: "(function InterestGameTileTsx1(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion]=this.__closure;return{transform:[{scale:interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion).scale}]};})",
};
let closure_13 = {
  code: "(function InterestGameTileTsx2(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion]=this.__closure;return{opacity:interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion).stroke>0?1:0};})",
};
let closure_14 = {
  code: "(function InterestGameTileTsx3(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion,radius]=this.__closure;const{stroke:stroke}=interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion);return{inset:stroke,borderRadius:Math.max(0,radius-stroke)};})",
};
let closure_15 = {
  code: "(function InterestGameTileTsx4(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion,radius]=this.__closure;const{artInset:artInset}=interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion);return{inset:artInset,borderRadius:Math.max(0,radius-artInset)};})",
};
let closure_16 = {
  code: "(function InterestGameTileTsx5(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion]=this.__closure;return{opacity:interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion).edgeOpacity};})",
};
let closure_17 = {
  code: "(function InterestGameTileTsx6(){let[unavailable,UNAVAILABLE_OPACITY,reduceMotion,withTiming,timingFast]=this.__closure;const opacity=unavailable?UNAVAILABLE_OPACITY:1;return{opacity:reduceMotion?opacity:withTiming(opacity,timingFast)};})",
};
let size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGameTile.tsx");

export default noop.memo(function InterestGameTile(game) {
  game = game.game;
  ({ width, selected, unavailable, reduceMotion, radius, onPress: c1 } = game);
  ({ performanceTracker, gridPosition } = game);
  const tmp = closure_11(radius);
  value = React4.get();
  const context = noop.useContext(InterestGridReveal.InterestGridReadyContext);
  items = [game.id, context];
  const callback = noop.useCallback(() => _undefined3(_undefined.id), items);
  ({
    depth,
    visualSelected,
    press: c3,
    pressIn,
    pressOut,
  } = useInterestTileSelectionDefault({ selected, unavailable, reduceMotion }));
  const tmp8 = useInterestTileSelectionDefault({ selected, unavailable, reduceMotion });
  const items1 = [closure_12, useInterestTileSelection.interestTileFrame, depth, visualSelected, value, reduceMotion];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items1;
  class InterestGameTileTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { scale: null };
      value = closure_1.get();
      obj1.scale = closure_0(value, closure_2.get(), closure_3, closure_4).scale;
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp10, tmp11, tmp12, tmp13, tmp14];
  InterestGameTileTsx1.__closure = items2;
  InterestGameTileTsx1.__workletHash = 12822162241357;
  InterestGameTileTsx1.__initData = tmp9;
  const animatedStyle = _mod1658.useAnimatedStyle(InterestGameTileTsx1);
  const items3 = [closure_13, useInterestTileSelection.interestTileFrame, depth, visualSelected, value, reduceMotion];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items3;
  class InterestGameTileTsx2 {
    constructor() {
      value = closure_1.get();
      opacity = 0;
      if (closure_0(value, closure_2.get(), closure_3, closure_4).stroke > 0) {
        opacity = 1;
      }
      return { opacity };
    }
  }
  const items4 = [tmp17, tmp18, tmp19, tmp20, tmp21];
  InterestGameTileTsx2.__closure = items4;
  InterestGameTileTsx2.__workletHash = 1500579784991;
  InterestGameTileTsx2.__initData = tmp16;
  const animatedStyle1 = _mod1658.useAnimatedStyle(InterestGameTileTsx2);
  const tmp3Result = _mod1658;
  const items5 = [
    closure_14,
    useInterestTileSelection.interestTileFrame,
    depth,
    visualSelected,
    value,
    reduceMotion,
    radius,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items5;
  class InterestGameTileTsx3 {
    constructor() {
      value = closure_1.get();
      stroke = closure_0(value, closure_2.get(), closure_3, closure_4).stroke;
      obj = { inset: stroke, borderRadius: Math.max(0, closure_5 - stroke) };
      return obj;
    }
  }
  const items6 = [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29];
  InterestGameTileTsx3.__closure = items6;
  InterestGameTileTsx3.__workletHash = 2707512303097;
  InterestGameTileTsx3.__initData = tmp23;
  const animatedStyle2 = _mod1658.useAnimatedStyle(InterestGameTileTsx3);
  const tmp3Result5 = _mod1658;
  const items7 = [
    closure_15,
    useInterestTileSelection.interestTileFrame,
    depth,
    visualSelected,
    value,
    reduceMotion,
    radius,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37] = items7;
  class InterestGameTileTsx4 {
    constructor() {
      value = closure_1.get();
      artInset = closure_0(value, closure_2.get(), closure_3, closure_4).artInset;
      obj = { inset: artInset, borderRadius: Math.max(0, closure_5 - artInset) };
      return obj;
    }
  }
  const items8 = [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37];
  InterestGameTileTsx4.__closure = items8;
  InterestGameTileTsx4.__workletHash = 1513943919966;
  InterestGameTileTsx4.__initData = tmp31;
  const animatedStyle3 = _mod1658.useAnimatedStyle(InterestGameTileTsx4);
  const tmp3Result6 = _mod1658;
  const items9 = [closure_16, useInterestTileSelection.interestTileFrame, depth, visualSelected, value, reduceMotion];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44] = items9;
  class InterestGameTileTsx5 {
    constructor() {
      obj = { opacity: null };
      value = closure_1.get();
      obj.opacity = closure_0(value, closure_2.get(), closure_3, closure_4).edgeOpacity;
      return obj;
    }
  }
  const items10 = [tmp40, tmp41, tmp42, tmp43, tmp44];
  InterestGameTileTsx5.__closure = items10;
  InterestGameTileTsx5.__workletHash = 8773197165564;
  InterestGameTileTsx5.__initData = tmp39;
  const animatedStyle4 = _mod1658.useAnimatedStyle(InterestGameTileTsx5);
  const tmp3Result7 = _mod1658;
  const items11 = [closure_17, unavailable, 0.4, reduceMotion, timing_timing.withTiming, timingPresets.timingFast];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp46, tmp47, tmp48, tmp49, tmp50, tmp51] = items11;
  class InterestGameTileTsx6 {
    constructor() {
      num = 1;
      if (closure_0) {
        num = closure_1;
      }
      opacity = num;
      if (!closure_2) {
        tmp2 = closure_3;
        tmp3 = closure_4;
        opacity = closure_3(num, closure_4);
      }
      return { opacity };
    }
  }
  const items12 = [tmp47, tmp48, tmp49, tmp50, tmp51];
  InterestGameTileTsx6.__closure = items12;
  InterestGameTileTsx6.__workletHash = 3380651172288;
  InterestGameTileTsx6.__initData = tmp46;
  const obj3 = {
    accessibilityLabel: game.name,
    accessibilityRole: "button",
    accessibilityState: { disabled: unavailable, selected },
    accessibilityHint: null,
    onPress: null,
    onPressIn: null,
    onPressOut: null,
    style: null,
    children: null,
  };
  let formatToPlainStringResult;
  const animatedStyle5 = _mod1658.useAnimatedStyle(InterestGameTileTsx6);
  if (unavailable) {
    const intl = util.intl;
    const obj4 = { count: max, max };
    formatToPlainStringResult = intl.formatToPlainString(_modDef2682.v9v0uY, obj4);
  }
  obj3.accessibilityHint = formatToPlainStringResult;
  obj3.onPress = function onPress() {
    _undefined4();
    _undefined2(_undefined.id);
  };
  obj3.onPressIn = pressIn;
  obj3.onPressOut = pressOut;
  const items13 = [tmp.wrapper];
  const size = { width, height: React4.roundToNearestPixel(width / React5) };
  items13[1] = size;
  obj3.style = items13;
  const obj5 = { style: null, children: null };
  const items14 = [tmp.fill, animatedStyle];
  obj5.style = items14;
  const obj6 = { pointerEvents: "none", style: null };
  const items15 = [tmp.ring, animatedStyle1];
  obj6.style = items15;
  const items16 = [React6(_modDef1658.View, obj6), ,];
  const obj7 = { pointerEvents: "none", style: null };
  const items17 = [tmp.interior, animatedStyle2];
  obj7.style = items17;
  items16[1] = React6(_modDef1658.View, obj7);
  const obj8 = { style: null, children: null };
  const items18 = [tmp.art, animatedStyle3];
  obj8.style = items18;
  const obj9 = {
    style: null,
    children: React6(GameCoverDefault, { game, width, performanceTracker, gridPosition, onReady: callback }),
  };
  const items19 = [tmp.fill, animatedStyle5];
  obj9.style = items19;
  const items20 = [React6(_modDef1658.View, obj9), React6(InterestTileEdgeDefault, { radius, style: animatedStyle4 })];
  obj8.children = items20;
  items16[2] = refs(_modDef1658.View, obj8);
  obj5.children = items16;
  obj3.children = refs(_modDef1658.View, obj5);
  return React6(hasOwnProperty, obj3);
});
