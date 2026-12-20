// discord_app/design/components/Button/native/BaseTextButton.native.tsx
import _modDef38 from "../../../../../_runtime/metro/00038__.js";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1661 from "../../../../../_runtime/metro/01661__.js";
import HapticUtils from "../../../../modules/haptics/HapticUtils.native.tsx";
import Text_Text from "../../Text/native/Text.tsx";
import spring_spring from "../../../animation/reanimated/spring/spring.tsx";
import IconDefault from "../../../void/Icon/native/Icon.tsx";
import springPresets from "../../../animation/reanimated/spring/springPresets.tsx";
import ButtonConstants from "ButtonConstants.native.tsx";
import ButtonHooks from "ButtonHooks.native.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const module_1661 = _mod1661;

require = fn;
function CollapsingText(children) {
  const collapseText = children.collapseText;
  const tmp2 = closure_10();
  const sharedValue = _mod1661.useSharedValue(0);
  items = [closure_14, sharedValue];
  c0 = undefined;
  [tmp6, tmp7] = items;
  class BaseTextButtonNativeTsx1 {
    constructor(arg0) {
      obj = closure_0;
      if (0 === closure_0.get()) {
        result = obj.set(children.nativeEvent.layout.width);
      }
      return;
    }
  }
  const items1 = [tmp7];
  BaseTextButtonNativeTsx1.__closure = items1;
  BaseTextButtonNativeTsx1.__workletHash = 14918614361674;
  BaseTextButtonNativeTsx1.__initData = tmp6;
  const items2 = [sharedValue];
  const callback = noop.useCallback(BaseTextButtonNativeTsx1, items2);
  const items3 = [closure_16, sharedValue, spring_spring.withSpring, collapseText, springPresets.SUBTLE_SPRING];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items3;
  class BaseTextButtonNativeTsx2 {
    constructor() {
      obj = closure_0;
      if (0 === closure_0.get()) {
        obj1 = {};
      } else {
        tmp = closure_1;
        obj2 = closure_2;
        num = 1;
        num2 = 0;
        if (1 !== closure_2.get()) {
          num2 = obj.get();
        }
        obj1 = { width: null, opacity: null };
        str = "animate-always";
        tmp2 = closure_3;
        obj1.width = tmp(num2, closure_3, "animate-always");
        if (num === obj2.get()) {
          num = 0;
        }
        obj1.opacity = tmp(num, tmp2, "animate-always");
      }
      return obj1;
    }
  }
  const items4 = [tmp10, tmp11, tmp12, tmp13];
  BaseTextButtonNativeTsx2.__closure = items4;
  BaseTextButtonNativeTsx2.__workletHash = 16734752266738;
  BaseTextButtonNativeTsx2.__initData = tmp9;
  const animatedStyle = _mod1661.useAnimatedStyle(BaseTextButtonNativeTsx2);
  const tmp3Result = _mod1661;
  const items5 = [closure_17, collapseText, closure_10().textCollapsed, sharedValue];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp15, tmp16, tmp17, tmp18] = items5;
  class BaseTextButtonNativeTsx3 {
    constructor() {
      if (0 === closure_0.get()) {
        obj = {};
      } else {
        obj = {};
        tmp = closure_1;
        tmp2 = obj;
        merged = Object.assign(closure_1);
        tmp4 = closure_2;
        obj.width = closure_2.get();
      }
      return obj;
    }
  }
  const items6 = [tmp16, tmp17, tmp18];
  BaseTextButtonNativeTsx3.__closure = items6;
  BaseTextButtonNativeTsx3.__workletHash = 8150809859497;
  BaseTextButtonNativeTsx3.__initData = tmp15;
  const animatedStyle1 = _mod1661.useAnimatedStyle(BaseTextButtonNativeTsx3);
  const obj2 = {
    style: null,
    onLayout: callback,
    children: metroImportDefault(module_1661.View, { style: animatedStyle1, children: children.children }),
  };
  const items7 = [tmp2.container, animatedStyle];
  obj2.style = items7;
  return metroImportDefault(module_1661.View, obj2);
}
function BaseTextButtonIcon(arg0) {
  ({ icon, size, iconPosition, iconOpticalOffsetMargin, style } = arg0);
  const iconSizeStyles = ButtonHooks.useIconSizeStyles(size);
  const obj2 = { source: icon, style: null };
  items = [style, iconSizeStyles, closure_18(iconPosition, iconOpticalOffsetMargin).offset];
  obj2.style = items;
  return metroImportDefault(Icon, obj2);
}
class BaseTextButton {
  constructor(arg0) {
    merged = Object.assign(global, Object.assign({ ref: 0 }));
    DEFAULT_BUTTON_SIZE = undefined;
    closure_1 = undefined;
    onPressIn = undefined;
    onPressOut = undefined;
    onLayout = undefined;
    closure_5 = undefined;
    enabled = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    androidLineHeight = undefined;
    color = undefined;
    ({ text, textElement, size, style, pillStyle } = merged);
    if (undefined === size) {
      tmp2 = DEFAULT_BUTTON_SIZE;
      tmp3 = onPressIn;
      size = DEFAULT_BUTTON_SIZE(onPressIn[10]).DEFAULT_BUTTON_SIZE;
    }
    DEFAULT_BUTTON_SIZE = size;
    ({ icon, iconPosition } = merged);
    str = "start";
    if (undefined !== iconPosition) {
      str = iconPosition;
    }
    iconOpticalOffsetMargin = merged.iconOpticalOffsetMargin;
    num = 0;
    if (undefined !== iconOpticalOffsetMargin) {
      num = iconOpticalOffsetMargin;
    }
    grow = merged.grow;
    grow2 = undefined !== grow && grow;
    shrink = merged.shrink;
    shrink2 = undefined !== shrink && shrink;
    ({ collapseText, accessibilityRole } = merged);
    str2 = "button";
    if (undefined !== accessibilityRole) {
      str2 = accessibilityRole;
    }
    ({ accessibilityLabel, maxFontSizeMultiplier } = merged);
    if (undefined === maxFontSizeMultiplier) {
      tmp4 = DEFAULT_BUTTON_SIZE;
      tmp5 = onPressIn;
      maxFontSizeMultiplier = DEFAULT_BUTTON_SIZE(onPressIn[10]).BUTTON_DEFAULT_MAX_FONT_SIZE_MULTIPLIER;
    }
    closure_1 = maxFontSizeMultiplier;
    shiny = merged.shiny;
    tmp6 = undefined !== shiny && shiny;
    onPressIn = merged.onPressIn;
    onPressOut = merged.onPressOut;
    onLayout = merged.onLayout;
    if (null != merged.textVariant) {
      textVariant = merged.textVariant;
    } else {
      tmp7 = DEFAULT_BUTTON_SIZE;
      tmp8 = onPressIn;
      obj = DEFAULT_BUTTON_SIZE(onPressIn[10]);
      textVariant = obj.getButtonDefaultTextVariant(size);
    }
    tmp9 = DEFAULT_BUTTON_SIZE;
    tmp10 = onPressIn;
    tmp11 = DEFAULT_BUTTON_SIZE(onPressIn[13]).TextStyleSheet[textVariant];
    closure_5 = tmp11;
    tmp12 = closure_9(size, tmp11.fontSize);
    obj2 = onLayout;
    enabled = onLayout.useContext(DEFAULT_BUTTON_SIZE(onPressIn[14]).AccessibilityPreferencesContext).reducedMotion
      .enabled;
    str3 = merged.variant;
    if (str3 == null) {
      str3 = "primary";
    }
    if ("tertiary" === str3) {
      str3 = "secondary";
    }
    tmp9Result = tmp9(tmp10[6]);
    sharedValue = tmp9Result.useSharedValue(0);
    startsWithResult = str3.startsWith("expressive");
    closure_7 = startsWithResult;
    ref = obj2.useRef(null);
    closure_8 = ref;
    closure_9 = obj2.useRef({ width: 0, height: 0 });
    tmp16 = onPressOut(obj2.useState({ pressed: false, posx: 0, posy: 0 }), 2);
    closure_10 = tmp16[1];
    items = [,];
    items[0] = onLayout;
    items[1] = startsWithResult;
    items1 = [, ,];
    items1[0] = startsWithResult;
    items1[1] = onPressIn;
    items1[2] = enabled;
    callback = obj2.useCallback((nativeEvent) => {
      if (onLayout != null) {
        tmp(nativeEvent);
      }
      if (c7) {
        size = { width: null, height: null };
        ({ width: obj.width, height: obj.height } = nativeEvent.nativeEvent.layout);
        closure_9.current = size;
      }
    }, items);
    items2 = [,];
    items2[0] = startsWithResult;
    items2[1] = onPressOut;
    callback1 = obj2.useCallback((nativeEvent) => {
      if (onPressIn != null) {
        tmp(nativeEvent);
      }
      if (c7) {
        if (enabled) {
          const current2 = ref.current;
          if (current2 != tmp2) {
            current2.play();
          }
        } else {
          nativeEvent = nativeEvent.nativeEvent;
          const current = ref.current;
          const obj = {
            pressed: true,
            posx: nativeEvent.locationX - current.width / 2,
            posy: nativeEvent.locationY - current.height / 2,
          };
          closure_10(obj);
        }
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_HEAVY);
      }
    }, items1);
    callback2 = obj2.useCallback((arg0) => {
      if (onPressOut != null) {
        tmp(arg0);
      }
      if (c7) {
        closure_10((arg0) => {
          const obj = {};
          const merged = Object.assign(arg0);
          obj.pressed = false;
          return obj;
        });
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
      }
    }, items2);
    tmp9Result1 = tmp9(tmp10[12]);
    buttonTextColorStyles = tmp9Result1.useButtonTextColorStyles(str3);
    if (null == icon) {
      obj1 = {};
    } else {
      obj1 = "start" === str ? tmp12.iconLeft : tmp12.iconRight;
    }
    if (null == icon) {
      tmp22 = closure_7;
      tmp23 = BaseTextButtonIcon;
      obj15 = { icon: null, size: null, style: null, iconOpticalOffsetMargin: null, iconPosition: null };
      obj15.icon = icon;
      obj15.size = size;
      items3 = [,];
      items3[0] = tmp12.icon;
      obj16 = { tintColor: null };
      obj16.tintColor = buttonTextColorStyles.color;
      items3[1] = obj16;
      obj15.style = items3;
      obj15.iconOpticalOffsetMargin = num;
      obj15.iconPosition = str;
      tmp21 = closure_7(BaseTextButtonIcon, obj15);
    } else {
      tmp21 = icon;
    }
    tmp9Result2 = tmp9(tmp10[11]);
    androidLineHeight = null;
    if (tmp9Result2.isAndroid()) {
      androidLineHeight = tmp12.androidLineHeight;
    }
    color = buttonTextColorStyles.color;
    items4 = [, , , ,];
    items4[0] = size;
    items4[1] = maxFontSizeMultiplier;
    items4[2] = tmp11;
    items4[3] = androidLineHeight;
    items4[4] = color;
    memo = obj2.useMemo(() => {
      const obj = { size, maxFontSizeMultiplier, style: null };
      items = [closure_5, androidLineHeight, { color }];
      obj.style = items;
      return obj;
    }, items4);
    if (textElement == null) {
      items5 = [,];
      items5[0] = tmp12.buttonText;
      items5[1] = obj1;
      tmp26 = closure_7;
      tmp27 = closure_5;
      obj17 = { maxFontSizeMultiplier: null, numberOfLines: 1, style: null, "aria-hidden": "t", children: false };
      obj17.maxFontSizeMultiplier = memo.maxFontSizeMultiplier;
      items6 = [,];
      items6[0] = memo.style;
      items6[1] = items5;
      obj17.style = items6;
      obj17.children = text;
      textElement = closure_7(closure_5, obj17);
    }
    tmp28 = closure_7;
    obj18 = { ref: global.ref };
    merged1 = Object.assign(merged);
    obj18.onPressIn = callback1;
    obj18.onPressOut = callback2;
    obj18.onLayout = callback;
    if (grow2) {
      grow2 = tmp12.grow;
    }
    items7 = [, , ,];
    items7[0] = grow2;
    if (shrink2) {
      shrink2 = tmp12.shrink;
    }
    items7[1] = shrink2;
    items7[2] = style;
    expressiveButtonContainer = startsWithResult;
    if (startsWithResult) {
      expressiveButtonContainer = tmp12.expressiveButtonContainer;
    }
    items7[3] = expressiveButtonContainer;
    obj18.style = items7;
    str4 = "box-only";
    if (!startsWithResult) {
      str4 = merged.pointerEvents;
    }
    obj18.pointerEvents = str4;
    obj18.pressed = sharedValue;
    obj18.accessibilityRole = str2;
    if (accessibilityLabel == null) {
      tmp9Result3 = tmp9(tmp10[17]);
      accessibilityLabel = tmp9Result3.getNodeText(text);
    }
    obj18.accessibilityLabel = accessibilityLabel;
    obj18.hitSlop = closure_19[size];
    obj19 = {
      variant: str3,
      size,
      loading: merged.loading,
      pressed: sharedValue,
      style: pillStyle,
      shiny: tmp6,
      expressiveRiveRef: null,
      expressivePressState: null,
      children: null,
    };
    tmp30 = undefined;
    if (startsWithResult) {
      tmp30 = ref;
    }
    obj19.expressiveRiveRef = tmp30;
    first = undefined;
    if (startsWithResult) {
      first = tmp16[0];
    }
    obj19.expressivePressState = first;
    obj20 = { value: memo, children: null };
    tmp33 = null != icon;
    tmp32 = closure_8;
    if (tmp33) {
      tmp33 = "start" === str;
    }
    if (tmp33) {
      tmp33 = tmp21;
    }
    items8 = [, ,];
    items8[0] = tmp33;
    tmp28Result = textElement;
    if (undefined !== collapseText) {
      tmp35 = CollapsingText;
      obj21 = { collapseText: null, children: null };
      obj21.collapseText = collapseText;
      obj21.children = textElement;
      tmp28Result = tmp28(CollapsingText, obj21);
    }
    items8[1] = tmp28Result;
    tmp36 = null != icon;
    if (tmp36) {
      str5 = "end";
      tmp36 = "end" === str;
    }
    if (tmp36) {
      tmp36 = tmp21;
    }
    items8[2] = tmp36;
    obj20.children = items8;
    obj19.children = tmp32(closure_13.Provider, obj20);
    obj18.children = tmp28(tmp9(tmp10[18]).ButtonPill, obj19);
    return tmp28(tmp9(tmp10[16]).BaseButton, obj18);
  }
}
get_ActivityIndicator = fn(17);
({ Text: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
let createStyles = fn(5299);
const React6 = createStyles.createStyles((arg0, sm) => {
  const obj = {
    grow: { flexGrow: 1, alignSelf: "stretch" },
    shrink: { flexShrink: 1 },
    buttonText: { flexShrink: 1, flexGrow: 0 },
    androidLineHeight: null,
    icon: null,
    iconLeft: null,
    iconRight: null,
    expressiveButtonContainer: null,
  };
  if (typeof getTextPlatformLineHeight === "function") {
    if (null != sm) {
      const obj2 = { sm, md: sm + 0.5, lg: sm + 1.9 };
      const tmp3 = obj2[arg0];
    }
    let tmp7;
    if (obj3.isAndroid()) {
      tmp7 = tmp3;
    }
    const obj4 = { lineHeight: tmp7 };
    obj.androidLineHeight = obj4;
    obj.icon = { flexShrink: 0, flexGrow: 0 };
    obj.iconLeft = { paddingLeft: 4 };
    obj.iconRight = { paddingRight: 4 };
    obj.expressiveButtonContainer = { position: "relative" };
    return obj;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
});
createStyles = fn(5299);
let closure_10 = createStyles.createStyles({
  container: { flexDirection: "row", alignItems: "center", position: "relative" },
  textCollapsed: { position: "absolute", left: 0 },
});
createStyles = fn(5299);
let obj = {
  entityWrapper: {
    borderWidth: 1,
    borderRadius: nativeDefault.radii.round,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    overflow: "hidden",
  },
};
let closure_11 = createStyles.createStyles(obj);
const Icon = module_1661.createAnimatedComponent(IconDefault);
const state = noop.createContext(null);
let closure_14 = {
  code: "(function BaseTextButtonNativeTsx1({nativeEvent:nativeEvent}){let[containerWidth]=this.__closure;if(containerWidth.get()!==0)return;const{width:width}=nativeEvent.layout;containerWidth.set(width);})",
};
let closure_16 = {
  code: "(function BaseTextButtonNativeTsx2(){let[containerWidth,withSpring,collapsed,SUBTLE_SPRING]=this.__closure;if(containerWidth.get()===0)return{};return{width:withSpring(collapsed.get()===1?0:containerWidth.get(),SUBTLE_SPRING,'animate-always'),opacity:withSpring(collapsed.get()===1?0:1,SUBTLE_SPRING,'animate-always')};})",
};
let closure_17 = {
  code: "(function BaseTextButtonNativeTsx3(){let[collapsed,textCollapsed,containerWidth]=this.__closure;if(collapsed.get()===0)return{};return{...textCollapsed,width:containerWidth.get()};})",
};
createStyles = fn(5299);
let closure_18 = createStyles.createStyles((arg0, marginLeft) => {
  if (0 === marginLeft) {
    const obj2 = { offset: {} };
    return obj2;
  } else if ("start" === arg0) {
    const obj3 = { offset: null };
    const obj4 = { marginLeft };
    obj3.offset = obj4;
    return obj3;
  } else if ("end" === arg0) {
    const obj5 = { offset: null };
    obj6 = { marginRight: marginLeft };
    obj5.offset = obj6;
    return obj5;
  } else {
    const obj = { offset: {} };
    return obj;
  }
});
let obj6 = { sm: null, md: null, lg: null };
const LARGE_BUTTON_HEIGHT = fn(5846).LARGE_BUTTON_HEIGHT;
const bound = Math.max((fn(5846).MINIMUM_HIT_AREA - fn(5846).SMALL_BUTTON_HEIGHT) / 2, 0);
const rect = { top: bound, left: "t", right: "AnalyticEvents", bottom: bound };
obj6.sm = rect;
const LARGE_BUTTON_HEIGHT2 = fn(5846).LARGE_BUTTON_HEIGHT;
const bound1 = Math.max((fn(5846).MINIMUM_HIT_AREA - fn(5846).MEDIUM_BUTTON_HEIGHT) / 2, 0);
const rect1 = { top: bound1, left: "t", right: "AnalyticEvents", bottom: bound1 };
obj6.md = rect1;
const bound2 = Math.max((fn(5846).MINIMUM_HIT_AREA - fn(5846).LARGE_BUTTON_HEIGHT) / 2, 0);
const rect2 = { top: bound2, left: "t", right: "AnalyticEvents", bottom: bound2 };
obj6.lg = rect2;
function getTextPlatformLineHeight(arg0, arg1) {}
BaseTextButton.Icon = function TextButtonIcon(source) {
  let str = source.variant;
  if (str === undefined) {
    str = "icon";
  }
  let flag = source.disableColor;
  if (flag === undefined) {
    flag = true;
  }
  const context = noop.useContext(closure_13);
  let size;
  if (context != null) {
    size = context.size;
  }
  if (size == null) {
    size = ButtonConstants.DEFAULT_BUTTON_SIZE;
  }
  const tmp5 = closure_11();
  const tmp7 = metroImportDefault(Icon, {
    source: source.source,
    disableColor: flag,
    style: ButtonHooks.useIconSizeStyles(size),
  });
  let tmp6Result = tmp7;
  if ("entity" === str) {
    const obj3 = { style: tmp5.entityWrapper, children: tmp7 };
    tmp6Result = metroImportDefault(timestampProducer, obj3);
  }
  return tmp6Result;
};
BaseTextButton.TextIcon = function TextButtonGlyph(glyph) {
  glyph = glyph.glyph;
  const context = noop.useContext(closure_13);
  _modDef38(null != context, "Button.TextIcon must be placed inside a Button");
  if (obj.isAndroid()) {
    const obj2 = { maxFontSizeMultiplier: 2, variant: "body-sm/normal", "aria-hidden": true, children: glyph };
    let tmp5Result = metroImportDefault(Text_Text.Text, obj2);
  } else {
    const obj3 = {
      maxFontSizeMultiplier: context.maxFontSizeMultiplier,
      numberOfLines: 1,
      style: null,
      "aria-hidden": true,
      children: null,
    };
    items = [context.style, undefined];
    obj3.style = items;
    obj3.children = glyph;
    tmp5Result = metroImportDefault(hasOwnProperty, obj3);
  }
  return tmp5Result;
};
let size = fn(2);
let result = size.fileFinishedImporting("design/components/Button/native/BaseTextButton.native.tsx");

export { BaseTextButton };
