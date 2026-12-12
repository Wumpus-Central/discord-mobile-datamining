// discord_app/modules/user_profile/native/UserProfileStickyTabs.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1659 from "../../../../_runtime/metro/01659__.js";
import ChatInputUtils from "../../../utils/native/ChatInputUtils.tsx";
import useMeasuredLayoutDefault from "../../screen/native/useMeasuredLayout.tsx";
import UserProfileTabPagesDefault from "UserProfileTabPages.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5244);
let obj = { stickyTabs: { zIndex: 1, paddingTop: nativeDefault.space.PX_12 } };
let closure_9 = createStyles.createStyles(obj);
let closure_10 = {
  code: "(function UserProfileStickyTabsTsx1(){let[stickyTranslateY]=this.__closure;return{transform:[{translateY:stickyTranslateY.get()}]};})",
};
let closure_11 = {
  code: "(function UserProfileStickyTabsTsx2(){let[stickyTranslateY]=this.__closure;return{opacity:stickyTranslateY.get()>0?1:0};})",
};
let closure_12 = {
  code: "(function UserProfileStickyTabsTsx3(){let[tabsState]=this.__closure;return tabsState.visiblePageRange.get();})",
};
let closure_13 = {
  code: "(function UserProfileStickyTabsTsx4(range){let[visiblePageRange]=this.__closure;var _visiblePageRange;return(_visiblePageRange=visiblePageRange)===null||_visiblePageRange===void 0?void 0:_visiblePageRange.set(range);})",
};
let obj3 = { zIndex: 1, paddingTop: nativeDefault.space.PX_12 };
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileStickyTabs.tsx");

export default noop.memo(function UserProfileStickyTabs(onPageChange) {
  onPageChange = onPageChange.onPageChange;
  _require = onPageChange;
  const stickyTranslateY = onPageChange.stickyTranslateY;
  ({
    items,
    initialIndex,
    hasCustomProfileTheme,
    scrollPosition,
    scrollViewRef,
    onStickyTabsLayout,
    style,
    visiblePageRange,
  } = onPageChange);
  const tmp = closure_9();
  const themeContext = require("native").useThemeContext();
  ({ primaryColor, secondaryColor, theme } = themeContext);
  let obj = require("native");
  const gradientFallbackBackground = require("useUserProfileColors").useUserProfileColors({
    theme,
    primaryColor,
    secondaryColor,
  }).gradientFallbackBackground;
  require("useUserProfileGradientColors");
  let tmp8 = gradientFallbackBackground;
  if (null != primaryColor) {
    tmp8 = gradientFallbackBackground;
    if (null != secondaryColor) {
      tmp8 = tmp7;
    }
  }
  const obj2 = require("useUserProfileColors");
  const items1 = [closure_10, stickyTranslateY];
  _require = undefined;
  [tmp9, tmp10] = items1;
  class UserProfileStickyTabsTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: closure_0.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items3 = [tmp10];
  UserProfileStickyTabsTsx1.__closure = items3;
  UserProfileStickyTabsTsx1.__workletHash = 5339155392821;
  UserProfileStickyTabsTsx1.__initData = tmp9;
  const animatedStyle = require("../../../../_runtime/metro/01659__.js").useAnimatedStyle(UserProfileStickyTabsTsx1);
  const tmp2Result = require("../../../../_runtime/metro/01659__.js");
  const items4 = [closure_11, stickyTranslateY];
  _require = undefined;
  [tmp12, tmp13] = items4;
  class UserProfileStickyTabsTsx2 {
    constructor() {
      opacity = 0;
      if (closure_0.get() > 0) {
        opacity = 1;
      }
      return { opacity };
    }
  }
  const items5 = [tmp13];
  UserProfileStickyTabsTsx2.__closure = items5;
  UserProfileStickyTabsTsx2.__workletHash = 9823756705292;
  UserProfileStickyTabsTsx2.__initData = tmp12;
  const animatedStyle1 = require("../../../../_runtime/metro/01659__.js").useAnimatedStyle(UserProfileStickyTabsTsx2);
  const tmp16 = useMeasuredLayoutDefault();
  const width = tmp16.width;
  let num = 0;
  ({ ref, onLayout } = tmp16);
  if (undefined !== width) {
    num = width;
  }
  const items6 = [onPageChange];
  const callback = noop.useCallback((arg0) => {
    ChatInputUtils.dismissKeyboard();
    _undefined(arg0);
  }, items6);
  const tmp2Result5 = require("../../../../_runtime/metro/01659__.js");
  const measuredTabItems = require("UserProfileTabPages").useMeasuredTabItems(items);
  ({ items: items2, pageHeights } = measuredTabItems);
  const tmp2Result6 = require("UserProfileTabPages");
  const segmentedControlState = require("SegmentedControlState").useSegmentedControlState({
    pageWidth: num,
    defaultIndex: _slicedToArray(noop.useState(initialIndex), 1)[0],
    items: items2,
    onPageChange: callback,
  });
  const tmp2Result7 = require("SegmentedControlState");
  const items7 = [closure_12, segmentedControlState];
  _require = undefined;
  [tmp20, tmp21] = items7;
  class UserProfileStickyTabsTsx3 {
    constructor() {
      visiblePageRange = closure_0.visiblePageRange;
      return visiblePageRange.get();
    }
  }
  const items8 = [tmp21];
  UserProfileStickyTabsTsx3.__closure = items8;
  UserProfileStickyTabsTsx3.__workletHash = 104409108334;
  UserProfileStickyTabsTsx3.__initData = tmp20;
  const items9 = [closure_13, visiblePageRange];
  _require = undefined;
  [tmp22, tmp23] = items9;
  class UserProfileStickyTabsTsx4 {
    constructor(arg0) {
      obj = closure_0;
      result = undefined;
      if (closure_0 != null) {
        tmp2 = onPageChange;
        result = obj.set(onPageChange);
      }
      return result;
    }
  }
  const items10 = [tmp23];
  UserProfileStickyTabsTsx4.__closure = items10;
  UserProfileStickyTabsTsx4.__workletHash = 14310930601229;
  UserProfileStickyTabsTsx4.__initData = tmp22;
  const animatedReaction = require("../../../../_runtime/metro/01659__.js").useAnimatedReaction(
    UserProfileStickyTabsTsx3,
    UserProfileStickyTabsTsx4,
  );
  const obj3 = { style, ref, onLayout, children: null };
  const obj4 = { style: null, onLayout: onStickyTabsLayout, children: null };
  const items11 = [tmp.stickyTabs, animatedStyle];
  obj4.style = items11;
  const obj5 = { pointerEvents: "none", style: null };
  const items12 = [absoluteFill.absoluteFill, { backgroundColor: tmp8 }, animatedStyle1];
  obj5.style = items12;
  const items13 = [closure_7(_modDef1659.View, obj5)];
  const obj6 = { state: segmentedControlState, variant: null };
  let str;
  if (hasCustomProfileTheme) {
    str = "overlay";
  }
  obj6.variant = str;
  items13[1] = closure_7(require("Tabs/Tabs").Tabs, obj6);
  obj4.children = items13;
  const items14 = [
    closure_8(_modDef1659.View, obj4),
    closure_7(UserProfileTabPagesDefault, { state: segmentedControlState, pageHeights, scrollPosition, scrollViewRef }),
  ];
  obj3.children = items14;
  return closure_8(closure_6, obj3);
});
