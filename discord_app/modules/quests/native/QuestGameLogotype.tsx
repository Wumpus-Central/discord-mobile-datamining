// discord_app/modules/quests/native/QuestGameLogotype.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1662 from "../../../../_runtime/metro/01662__.js";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, Image: closure_6 } = get_ActivityIndicator);
const jsx = fn(21).jsx;
let obj = {};
const merged = Object.assign(fn(5942).springSlow);
obj.overshootClamping = true;
const createStyles = fn(5398);
const obj2 = { logo: { marginBottom: nativeDefault.space.PX_4 } };
let closure_9 = createStyles.createStyles(obj2);
let closure_10 = {
  code: "(function QuestGameLogotypeTsx1(){let[withSpring,logoDimensionStyles,SPRING_CONFIG]=this.__closure;return{opacity:withSpring(logoDimensionStyles==null?0:1,SPRING_CONFIG,'animate-always')};})",
};
let obj4 = { marginBottom: nativeDefault.space.PX_4 };
let size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestGameLogotype.tsx");

export default noop.memo(function QuestGameLogotype(assetUrl) {
  assetUrl = assetUrl.assetUrl;
  _require = assetUrl;
  let num = assetUrl.width;
  if (num === undefined) {
    num = 120;
  }
  const height = assetUrl.height;
  const maxWidth = assetUrl.maxWidth;
  const maxHeight = assetUrl.maxHeight;
  const onError = assetUrl.onError;
  let tmp = closure_9();
  obj = require("../../../../discord_common/js/packages/flash-list/index.js");
  items = [assetUrl];
  const tmp4 = maxWidth(obj.useRecyclingState(null, items), 2);
  const first = tmp4[0];
  let size = tmp6;
  const items1 = [first, num, height, maxWidth, maxHeight];
  const memo = maxHeight.useMemo(() => {
    size = first;
    if (null != first) {
      const result = size.width / size.height;
      if (null != height) {
        const size1 = { height, width: height * result };
        let size2 = size1;
      } else {
        size2 = { height: width / result, width };
      }
      if (null != maxWidth) {
        const _Math = Math;
        size2.width = Math.min(tmp4, size2.width);
        size2.height = size2.width / result;
      }
      if (null != maxHeight) {
        const _Math2 = Math;
        size2.height = Math.min(tmp6, size2.height);
        size2.width = size2.height * result;
      }
      return size2;
    }
  }, items1);
  const items2 = [assetUrl, tmp4[1]];
  const effect = maxHeight.useEffect(() => {
    c0 = false;
    size = size.getSize(c0, (width, height) => {
      let tmp = !c0;
      if (!c0) {
        tmp = width > 0;
      }
      if (tmp) {
        tmp = height > 0;
      }
      if (tmp) {
        size = { width, height };
        closure_6(size, true);
      }
    });
    return () => {
      c0 = true;
    };
  }, items2);
  const items3 = [closure_10, require("spring/spring").withSpring, memo, obj];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp9, tmp10, tmp11, tmp12] = items3;
  class QuestGameLogotypeTsx1 {
    constructor() {
      num = 1;
      tmp = closure_0;
      if (null == closure_1) {
        num = 0;
      }
      obj = { opacity: tmp(num, closure_2, "animate-always") };
      return obj;
    }
  }
  const items4 = [tmp10, tmp11, tmp12];
  QuestGameLogotypeTsx1.__closure = items4;
  QuestGameLogotypeTsx1.__workletHash = 2309549072991;
  QuestGameLogotypeTsx1.__initData = tmp9;
  const items5 = [assetUrl];
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestGameLogotypeTsx1);
  const memo1 = maxHeight.useMemo(() => _undefined.endsWith(".svg"), items5);
  const obj4 = { style: null, children: null };
  const items6 = [animatedStyle, assetUrl.style];
  obj4.style = items6;
  if (memo1) {
    const obj5 = { style: null, children: null };
    const items7 = [memo, tmp.logo];
    obj5.style = items7;
    size = { height: "100%", width: "100%", uri: assetUrl, onError };
    obj5.children = jsx(require("inlineStyles").SvgUri, { height: "100%", width: "100%", uri: assetUrl, onError });
    let tmp15Result = <first style={null}>{null}</first>;
  } else {
    const obj6 = { source: null, style: null, onError: null };
    const obj7 = { uri: assetUrl };
    obj6.source = obj7;
    const items8 = [memo, tmp.logo];
    obj6.style = items8;
    obj6.onError = onError;
    tmp15Result = jsx(FastImageDefault, { source: null, style: null, onError: null });
  }
  obj4.children = tmp15Result;
  return jsx(_modDef1662.View, { style: null, children: null });
});
