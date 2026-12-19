// discord_app/modules/main_tabs_v2/native/shared_components/GroupAvatar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import _modDef1661 from "../../../../../_runtime/metro/01661__.js";
import shared from "../../../../design/shared.tsx";
import SemanticColorContext from "../../../../design/tokens/native/SemanticColorContext.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;

require = fn;
function getTileSlot(arg0) {
  [tmp, tmp2, tmp3] = arg0;
  const diff = 29 - tmp3 / 2;
  return { translateY: tmp - diff, translateX: tmp2 - diff, scale: 1, size: tmp3 };
}
function getBaseTileColorStyles(themeContext) {
  const theme = themeContext.theme;
  const obj = {};
  const merged = Object.assign(SemanticColorContext.getSemanticColorContextFromThemeContext(themeContext));
  obj.gradient = null;
  const internal = nativeDefault.internal;
  const tmp2Result = _modDef671(
    internal.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, obj),
  );
  const internal2 = nativeDefault.internal;
  const tmp4Result = _modDef671(internal2.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_MOD_NORMAL, obj));
  const obj4 = _modDef671;
  const alphaResult = tmp4Result.alpha(1);
  const hexResult = obj4.mix(tmp2Result, tmp4Result.alpha(1), tmp4Result.alpha(), "rgb").hex();
  const obj3 = { background: null, border: null, ring: null, count: null };
  const obj5 = { backgroundColor: null };
  const internal3 = nativeDefault.internal;
  obj5.backgroundColor = internal3.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_MOD_SUBTLE, obj);
  obj3.background = obj5;
  const obj6 = { borderColor: null };
  const internal4 = nativeDefault.internal;
  obj6.borderColor = internal4.resolveSemanticColor(theme, nativeDefault.colors.BORDER_MUTED, obj);
  obj3.border = obj6;
  obj3.ring = { borderColor: hexResult };
  obj3.count = { backgroundColor: hexResult };
  return obj3;
}
function AnimatedContainer(scale) {
  scale = scale.scale;
  _require = scale;
  const translateX = scale.translateX;
  importDefault = translateX;
  const translateY = scale.translateY;
  dependencyMap = translateY;
  const animateOnMount = scale.animateOnMount;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  ({ style, children } = scale);
  const tmp = closure_13();
  items = [c5];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => _undefined5.useReducedMotion);
  let obj = require("useStateFromStores");
  let num = 1;
  if (animateOnMount) {
    num = 0;
  }
  const sharedValue = require("../../../../../_runtime/metro/01661__.js").useSharedValue(num);
  noop = sharedValue;
  const obj2 = require("../../../../../_runtime/metro/01661__.js");
  let num2 = 0;
  if (!animateOnMount) {
    num2 = translateY;
  }
  const sharedValue1 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(num2);
  c4 = sharedValue1;
  const tmp2Result = require("../../../../../_runtime/metro/01661__.js");
  let num3 = 0;
  if (!animateOnMount) {
    num3 = translateX;
  }
  const sharedValue2 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(num3);
  c5 = sharedValue2;
  const tmp2Result4 = require("../../../../../_runtime/metro/01661__.js");
  let result = scale;
  if (animateOnMount) {
    result = scale / 2;
  }
  const sharedValue3 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(result);
  items1 = [sharedValue, sharedValue3, sharedValue1, sharedValue2, scale, translateY, translateX];
  const effect = noop.useEffect(() => {
    const result = _undefined3.set(1);
    const result1 = _undefined6.set(c0);
    const result2 = _undefined4.set(c2);
    const result3 = _undefined5.set(c1);
  }, items1);
  const tmp2Result5 = require("../../../../../_runtime/metro/01661__.js");
  const items2 = [
    closure_19,
    require("timing/timing").withTiming,
    sharedValue,
    stateFromStores,
    sharedValue2,
    require("spring/spring").withSpring,
    closure_12,
    sharedValue1,
    sharedValue3,
    closure_11,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items2;
  class GroupAvatarTsx1 {
    constructor() {
      obj = { opacity: closure_0(closure_1.get()), transform: null };
      tmp = closure_2;
      if (closure_2) {
        tmp6 = closure_3;
        value = closure_3.get();
      } else {
        tmp2 = closure_4;
        tmp3 = closure_3;
        tmp4 = closure_5;
        value = closure_4(closure_3.get(), closure_5);
      }
      items = [, ,];
      items[0] = { translateX: value };
      if (tmp) {
        tmp11 = closure_6;
        value1 = closure_6.get();
      } else {
        tmp7 = closure_4;
        tmp8 = closure_6;
        tmp9 = closure_5;
        value1 = closure_4(closure_6.get(), closure_5);
      }
      items[1] = { translateY: value1 };
      if (tmp) {
        tmp16 = closure_7;
        value2 = closure_7.get();
      } else {
        tmp12 = closure_4;
        tmp13 = closure_7;
        tmp14 = closure_8;
        value2 = closure_4(closure_7.get(), closure_8);
      }
      items[2] = { scale: value2 };
      obj.transform = items;
      return obj;
    }
  }
  const items3 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
  GroupAvatarTsx1.__closure = items3;
  GroupAvatarTsx1.__workletHash = 10803845888973;
  GroupAvatarTsx1.__initData = tmp11;
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(GroupAvatarTsx1);
  const obj3 = { style: null, children };
  const items4 = [tmp.avatarContainer, style, animatedStyle];
  obj3.style = items4;
  return c6(_modDef1661.View, obj3);
}
function GroupMemberCount(backgroundStyle) {
  ({ count, size } = backgroundStyle);
  let fontScale;
  let tmp = closure_13();
  items = [size];
  const memo = noop.useMemo(() => {
    let tmp2;
    if (null != size) {
      const obj = { wrapper: null, inner: null };
      const obj2 = { width: 60, left: (c9 + tmp) / 2 - 60, alignItems: "flex-end" };
      obj.wrapper = obj2;
      size = {
        width: "auto",
        height: "auto",
        minWidth: tmp,
        minHeight: tmp,
        paddingHorizontal: 2,
        borderRadius: nativeDefault.radii.round,
      };
      obj.inner = size;
      tmp2 = obj;
    }
    return tmp2;
  }, items);
  fontScale = size(fontScale[16]).useFontScale();
  items1 = [memo, fontScale];
  const memo1 = noop.useMemo(() => {
    let tmp;
    if (null != memo) {
      let tmp3;
      if (fontScale > 2) {
        const tmp7 = Text_Text.TextStyleSheet[c10];
        const obj = { fontSize: 2 * tmp7.fontSize, lineHeight: 2 * tmp7.lineHeight };
        tmp3 = obj;
      }
      tmp = tmp3;
    }
    return tmp;
  }, items1);
  let str = "body-sm/semibold";
  if (count < 100) {
    str = "body-md/semibold";
  }
  let str2 = "+";
  let tmp7 = count;
  let str3 = "+";
  let tmp8;
  let num;
  if (null != memo) {
    const _HermesInternal = HermesInternal;
    const combined = `+` + count;
    if (count > 99) {
      str2 = ">";
      count = 99;
    }
    num = 1;
    tmp7 = count;
    str3 = str2;
    str = c10;
    tmp8 = combined;
  }
  const items2 = [tmp.avatarWrapper];
  let wrapper;
  if (memo != null) {
    wrapper = memo.wrapper;
  }
  let obj2 = { style: items2, children: null };
  items2[1] = wrapper;
  const items3 = [tmp.overflowCount, backgroundStyle.backgroundStyle];
  let inner;
  if (memo != null) {
    inner = memo.inner;
  }
  const obj3 = { style: items3, children: null };
  items3[2] = inner;
  const obj4 = {
    variant: str,
    lineClamp: num,
    accessibilityLabel: tmp8,
    allowFontScaling: null == memo1,
    style: memo1,
    children: null,
  };
  const items4 = [str3, tmp7];
  obj4.children = items4;
  obj3.children = closure_7(size(fontScale[6]).Text, obj4);
  obj2.children = closure_6(View, obj3);
  return closure_6(View, obj2);
}
function GroupMemberAvatar(guildId) {
  guildId = guildId.guildId;
  const user = guildId.user;
  let size = guildId.size;
  const tmp = closure_13();
  items = [guildId, user];
  const memo = noop.useMemo(() => {
    let avatarSource;
    if (user != null) {
      avatarSource = user.getAvatarSource(guildId, false, 32);
    }
    return avatarSource;
  }, items);
  items1 = [size];
  const memo1 = noop.useMemo(() => {
    let tmp2;
    if (null != size) {
      const sum = tmp + 4;
      const result = (c9 - sum) / 2;
      const obj = { wrapper: null, inner: null };
      size = { width: sum, height: sum, borderRadius: sum / 2, top: result, left: result };
      obj.wrapper = size;
      const size1 = { width: tmp, height: tmp, borderRadius: tmp / 2 };
      obj.inner = size1;
      tmp2 = obj;
    }
    return tmp2;
  }, items1);
  let tmp5Result = null;
  if (null != memo) {
    const items2 = [tmp.avatarWrapper, guildId.backgroundStyle];
    let wrapper;
    if (memo1 != null) {
      wrapper = memo1.wrapper;
    }
    let obj = { style: null, children: null };
    items2[2] = wrapper;
    obj.style = items2;
    const items3 = [tmp.avatar];
    let inner;
    if (memo1 != null) {
      inner = memo1.inner;
    }
    const obj2 = { style: null, source: null };
    items3[1] = inner;
    obj2.style = items3;
    obj2.source = memo;
    obj.children = closure_6(user(size[17]), obj2);
    tmp5Result = closure_6(View, obj);
    const tmp10 = user(size[17]);
  }
  return tmp5Result;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createElement = fn(19).createElement;
let c9 = 38;
let c10 = "footnote/semibold";
let closure_11 = { damping: 30, stiffness: 400 };
let closure_12 = { damping: 30, stiffness: 400 };
const createStyles = fn(5299);
let closure_13 = createStyles.createStyles(() => {
  const obj = {
    groupContainer: { position: "relative" },
    tileLayoutDirection: { direction: "ltr" },
    shadowContainer: { borderRadius: nativeDefault.radii.sm },
    shadowContainerBackground: {},
    shadowContainerBackgroundLight: { opacity: 0.4 },
    shadowContainerBackgroundDark: { opacity: 0.15 },
    gradientContainer: null,
    gradientDimOverlay: null,
    gradientImageBorder: null,
    avatarContainer: null,
    avatar: null,
    avatarWrapper: null,
    overflowCount: null,
    tileBackgroundLight: null,
    tileBorder: null,
    tileSize: null,
    avatarRing: null,
    avatarRingDark: null,
    avatarRingLight: null,
    countBackgroundDark: null,
    countBackgroundLight: null,
    countAboveAvatars: null,
  };
  const size = {
    width: nativeDefault.modules.mobile.GROUP_AVATAR_SIZE,
    height: nativeDefault.modules.mobile.GROUP_AVATAR_SIZE,
    overflow: "hidden",
    borderRadius: nativeDefault.radii.sm,
  };
  obj.gradientContainer = size;
  obj.gradientDimOverlay = { position: "absolute", left: 0, top: 0, right: 0, bottom: 0 };
  const size1 = {
    width: nativeDefault.modules.mobile.GROUP_AVATAR_SIZE,
    height: nativeDefault.modules.mobile.GROUP_AVATAR_SIZE,
    borderRadius: nativeDefault.radii.sm,
    position: "absolute",
  };
  obj.gradientImageBorder = size1;
  const size2 = {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: v38,
    height: v38,
    marginTop: -19,
    marginLeft: -19,
  };
  obj.avatarContainer = size2;
  obj.avatar = { width: 32, height: 32, position: "absolute", borderRadius: 16 };
  obj.avatarWrapper = {
    position: "absolute",
    width: v38,
    height: v38,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 19,
  };
  const size3 = {
    width: v38,
    height: v38,
    position: "absolute",
    borderRadius: 19,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
  obj.overflowCount = size3;
  const obj2 = { borderRadius: nativeDefault.radii.sm };
  obj.tileBackgroundLight = { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_52 };
  obj.tileBorder = { borderWidth: 1 };
  obj.tileSize = { width: 60, height: 60 };
  obj.avatarRing = { borderWidth: 2 };
  const obj3 = { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_52 };
  obj.avatarRingDark = { borderWidth: 2, borderColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_24 };
  const obj4 = { borderWidth: 2, borderColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_24 };
  obj.avatarRingLight = { borderWidth: 2, borderColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_72 };
  const obj5 = { borderWidth: 2, borderColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_72 };
  obj.countBackgroundDark = { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_24 };
  const obj6 = { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_24 };
  obj.countBackgroundLight = { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_72 };
  obj.countAboveAvatars = { zIndex: 1 };
  return obj;
});
let items = [
  { translateY: 0, translateX: 0, scale: 1 },
  { translateY: 0, translateX: 0, scale: 0 },
  { translateY: 0, translateX: 0, scale: 0 },
  { translateY: 0, translateX: 0, scale: 0 },
];
let items1 = [items, , ,];
let items2 = [
  { translateY: -14, translateX: -14, scale: 0.75 },
  { translateY: 12, translateX: 12, scale: 0.875 },
  { translateY: 0, translateX: 0, scale: 0 },
  { translateY: 0, translateX: 0, scale: 0 },
];
items1[1] = items2;
let items3 = [
  { translateY: -4, translateX: 16, scale: 0.75 },
  { translateY: 14, translateX: -14, scale: 0.875 },
  { translateY: -18, translateX: -12, scale: 0.625 },
  { translateY: 0, translateX: 0, scale: 0 },
];
items1[2] = items3;
let items4 = [
  { translateY: -14, translateX: -14, scale: 0.875 },
  { translateY: 14, translateX: 14, scale: 0.875 },
  { translateY: -18, translateX: 18, scale: 0.625 },
  { translateY: 18, translateX: -18, scale: 0.625 },
];
items1[3] = items4;
let items5 = [[15, 15, 28]];
let items6 = [items5, , ,];
let items7 = [
  [7, 7, 20],
  [25, 25, 26],
];
items6[1] = items7;
let items8 = [
  [5, 10, 18],
  [15, 31, 22],
  [29, 5, 24],
];
items6[2] = items8;
const items9 = [
  [5, 5, 22],
  [7, 33, 18],
  [33, 7, 18],
  [31, 31, 22],
];
items6[3] = items9;
let closure_17 = items6.map((item) => {
  let mapped = item;
  if (item.length === length.length) {
    mapped = length.map((item) => item[item]);
  }
  return mapped.map(getTileSlot);
});
let closure_19 = {
  code: "(function GroupAvatarTsx1(){let[withTiming,opacityAnimation,useReducedMotion,translateXAnimation,withSpring,SPRING_OPTIONS_POSITION,translateYAnimation,scaleAnimation,SPRING_OPTIONS_SCALE]=this.__closure;return{opacity:withTiming(opacityAnimation.get()),transform:[{translateX:useReducedMotion?translateXAnimation.get():withSpring(translateXAnimation.get(),SPRING_OPTIONS_POSITION)},{translateY:useReducedMotion?translateYAnimation.get():withSpring(translateYAnimation.get(),SPRING_OPTIONS_POSITION)},{scale:useReducedMotion?scaleAnimation.get():withSpring(scaleAnimation.get(),SPRING_OPTIONS_SCALE)}]};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/shared_components/GroupAvatar.tsx");

export default function GroupAvatar(users) {
  users = users.users;
  ({ guildId: importDefault, showBackground } = users);
  if (showBackground === undefined) {
    showBackground = false;
  }
  let ref;
  closure_8 = undefined;
  c9 = undefined;
  let animateOnMount;
  const tmp = closure_13();
  noop = tmp;
  const themeContext = users(showBackground[9]).useThemeContext();
  ({ primaryColor, theme } = themeContext);
  let obj = users(showBackground[9]);
  const tmp2 = users;
  let shadowContainerBackground = users(showBackground[9]).isThemeLight(theme)
    ? tmp.shadowContainerBackgroundLight
    : tmp.shadowContainerBackgroundDark;
  let obj2 = users(showBackground[9]);
  const tmp6Result = require("useDockBoxShadow")(tmp2(showBackground[5]).Shadow.SHADOW_HIGH);
  const boxShadow = tmp6Result;
  items = [showBackground, themeContext, tmp, tmp6Result];
  const memo = noop.useMemo(() => {
    if (showBackground) {
      let ring = closure_3;
      const theme = themeContext.theme;
      count = getBaseTileColorStyles(themeContext);
      const obj = { boxShadow };
      items = [closure_3.tileBorder, count.border];
      if (null == themeContext.primaryColor) {
        const obj2 = { background: count.background, border: items, ring: null, count: null };
        items1 = [obj, ring.avatarRing];
        ring = count.ring;
        items1[2] = ring;
        obj2.ring = items1;
        items = [obj];
        count = count.count;
        items[1] = count;
        obj2.count = items;
      } else {
        const obj3 = { background: null, border: null, ring: null, count: null };
        if (obj4.isThemeLight(theme)) {
          obj3.background = ring.tileBackgroundLight;
          obj3.border = items;
          const items2 = [obj, ring.avatarRingLight];
          obj3.ring = items2;
          const items3 = [obj, ring.countBackgroundLight];
          obj3.count = items3;
        } else {
          const obj5 = { backgroundColor: null };
          const internal = nativeDefault.internal;
          obj5.backgroundColor = internal.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_MOD_STRONG);
          obj3.background = obj5;
          obj3.border = items;
          const items4 = [obj, ring.avatarRingDark];
          obj3.ring = items4;
          const items5 = [obj, ring.countBackgroundDark];
          obj3.count = items5;
        }
        obj4 = shared;
      }
    }
  }, items);
  let background;
  if (memo != null) {
    background = memo.background;
  }
  if (background == null) {
    if (null == primaryColor) {
      shadowContainerBackground = tmp.shadowContainerBackground;
    }
    background = shadowContainerBackground;
  }
  ref = obj3.useRef(false);
  const effect = obj3.useEffect(() => {
    ref.current = true;
  }, []);
  const arr3 = showBackground ? closure_17 : items1;
  let tmp6 = require("useDockBoxShadow");
  closure_8 = users.length > 4;
  const diff = users.length - 3;
  c9 = diff;
  animateOnMount = require("useRefValue")(ref);
  items1 = [tmp.groupContainer];
  let tmp16;
  const mapped = arr3[Math.max(Math, 0, Math.min(Math, arr3.length - 1, users.length - 1))].map((size, index) => {
    if (null == users[index]) {
      return null;
    } else {
      let tmp3 = closure_8;
      if (closure_8) {
        tmp3 = index === num;
      }
      const obj = {};
      const merged = Object.assign(size);
      obj.key = tmp.id;
      obj.animateOnMount = animateOnMount;
      let countAboveAvatars;
      if (tmp3) {
        if (showBackground) {
          countAboveAvatars = closure_3.countAboveAvatars;
        }
      }
      obj.style = countAboveAvatars;
      if (tmp3) {
        const obj2 = { count, backgroundStyle: null, size: null };
        count = undefined;
        if (memo != null) {
          count = memo.count;
        }
        obj2.backgroundStyle = count;
        obj2.size = size.size;
        let tmp14Result = timestampProducer(GroupMemberCount, obj2);
      } else {
        const obj3 = { guildId, user: tmp, backgroundStyle: null, size: null };
        let ring;
        if (memo != null) {
          ring = memo.ring;
        }
        obj3.backgroundStyle = ring;
        obj3.size = size.size;
        tmp14Result = timestampProducer(GroupMemberAvatar, obj3);
      }
      return <AnimatedContainer>{tmp14Result}</AnimatedContainer>;
    }
  });
  if (showBackground) {
    let items2 = [,];
    ({ tileSize: arr6[0], tileLayoutDirection: arr6[1] } = tmp);
    tmp16 = items2;
  }
  let obj4 = { style: items1, children: null };
  items1[1] = tmp16;
  let obj5 = { style: null, children: null };
  let items3 = [tmp.shadowContainer, background];
  obj5.style = items3;
  let items4 = [tmp.gradientContainer];
  let tileSize;
  if (showBackground) {
    tileSize = tmp.tileSize;
  }
  const obj6 = { style: items4, children: null };
  items4[1] = tileSize;
  let tmp17Result = null == primaryColor;
  if (tmp17Result) {
    const obj7 = { style: tmp.gradientDimOverlay };
    tmp17Result = tmp17(tmp15, obj7);
  }
  obj6.children = tmp17Result;
  let items5 = [memo(themeContext, obj6)];
  const items6 = [tmp.gradientImageBorder];
  let tmp20;
  if (showBackground) {
    const items7 = [tmp.tileSize];
    let border;
    if (memo != null) {
      border = memo.border;
    }
    items7[1] = border;
    tmp20 = items7;
  }
  items6[1] = tmp20;
  items5[1] = memo(themeContext, { style: items6 });
  obj5.children = items5;
  const items8 = [ref(themeContext, obj5), mapped];
  obj4.children = items8;
  return ref(themeContext, obj4);
}
export function getTileCountTextStyle(arg0) {
  if (arg0 > 2) {
    const tmp4 = Text_Text.TextStyleSheet[c10];
    const obj = { fontSize: 2 * tmp4.fontSize, lineHeight: 2 * tmp4.lineHeight };
    return obj;
  }
}
export { getBaseTileColorStyles };
