// discord_app/modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import UserUtils from "../../../../utils/UserUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import useConjureOtherActiveUsers from "../useConjureOtherActiveUsers.tsx";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import ConjurePreviewActivityProfileCardDefault from "../../presence/native/ConjurePreviewActivityProfileCard.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import ConjurePreviewPresenceStore from "../../presence/ConjurePreviewPresenceStore.tsx";

const _modDef1662 = _mod1662;

require = fn;
class ConjureBouncingAvatarPile {
  constructor(arg0) {
    ({ users, guildId, size } = global);
    if (size === undefined) {
      size = "md";
    }
    md = size;
    flag = global.animate;
    if (flag === undefined) {
      flag = true;
    }
    num = global.maxAvatars;
    if (num === undefined) {
      num = 3;
    }
    flag2 = global.accessible;
    if (flag2 === undefined) {
      flag2 = true;
    }
    ({ activityByUserId, onPressUser } = global);
    closure_4 = undefined;
    closure_5 = undefined;
    tmp = closure_16();
    tmp2 = guildId;
    tmp3 = activityByUserId;
    obj = guildId(activityByUserId[8]);
    items = [];
    items[0] = closure_5;
    stateFromStores = obj.useStateFromStores(items, () => flag.useReducedMotion);
    obj2 = guildId(activityByUserId[5]);
    sharedValue = obj2.useSharedValue(0);
    closure_4 = sharedValue;
    if (flag) {
      flag = users.length > 0;
    }
    if (flag) {
      flag = !stateFromStores;
    }
    closure_5 = flag;
    items1 = [,];
    items1[0] = sharedValue;
    items1[1] = flag;
    effect = onPressUser.useEffect(() => {
      if (flag) {
        const obj2 = _mod1662;
        const obj3 = _mod1662;
        const obj5 = { duration, easing: _mod1662.Easing.linear };
        const result = sharedValue.set(
          obj2.withDelay(600, obj3.withRepeat(timing_timing.withTiming(duration, obj5), -1, false)),
        );
        const fn = () => guildId(dependencyMap[5]).cancelAnimation(sharedValue);
      } else {
        _mod1662.cancelAnimation(sharedValue);
        const result1 = sharedValue.set(0);
      }
      return fn;
    }, items1);
    if (0 === users.length) {
      tmp19 = null;
      return null;
    } else {
      tmp20 = globalThis;
      _Math = Math;
      num2 = 1;
      bound = Math.max(1, num);
      substr = users;
      if (users.length > bound) {
        substr = users.slice(0, bound - 1);
      }
      diff = users.length - substr.length;
      tmp8 = null;
      tmp9 = null != onPressUser;
      tmp10 = jsxs;
      tmp11 = closure_4;
      obj1 = {
        style: null,
        accessible: null,
        accessibilityElementsHidden: null,
        importantForAccessibility: null,
        "aria-label": null,
        children: null,
      };
      obj1.style = tmp.facepile;
      tmp12 = !tmp9;
      tmp13 = tmp12;
      if (!tmp9) {
        tmp13 = flag2;
      }
      obj1.accessible = tmp13;
      if (!tmp9) {
        tmp12 = !flag2;
      }
      obj1.accessibilityElementsHidden = tmp12;
      if (tmp9) {
        str = "auto";
      } else {
        str = "no-hide-descendants";
      }
      obj1.importantForAccessibility = str;
      tmp14 = undefined;
      if (!tmp9) {
        if (flag2) {
          tmp2Result = tmp2(tmp3[10]);
          result = tmp2Result.formatConjureActiveUsersLabel(users);
          tmp14 = result;
        }
      }
      obj1["aria-label"] = tmp14;
      items2 = [,];
      items2[0] = substr.map((id, index) => {
        guildId = id;
        value = undefined;
        if (closure_2 != null) {
          value = closure_2.get(id.id);
        }
        size = value;
        const obj2 = {
          user: id,
          guildId,
          size,
          index,
          cycleMs: sharedValue,
          hasPresence: null != value,
          onPress: null,
        };
        let fn;
        if (null != onPressUser) {
          fn = () => onPressUser(closure_0, value);
        }
        obj2.onPress = fn;
        return closure_1_7(BouncingAvatar, obj2, id.id);
      });
      tmp22Result = null;
      if (diff > 0) {
        items3 = [,];
        items3[0] = tmp.more;
        str2 = "sm";
        moreSm = "sm" === size;
        tmp22 = jsx;
        if (moreSm) {
          moreSm = tmp.moreSm;
        }
        obj8 = { style: null, accessible: null, accessibilityLabel: null, children: null };
        items3[1] = moreSm;
        obj8.style = items3;
        obj8.accessible = tmp9;
        tmp17 = undefined;
        if (tmp9) {
          tmp2Result1 = tmp2(tmp3[10]);
          result1 = tmp2Result1.formatConjureActiveUsersLabel(users.slice(substr.length));
          tmp17 = result1;
        }
        obj8.accessibilityLabel = tmp17;
        obj9 = {
          lineClamp: 1,
          maxFontSizeMultiplier: 2,
          variant: "body-xs/semibold",
          color: "text-default",
          children: null,
        };
        items4 = ["+"];
        items4[1] = diff;
        obj9.children = items4;
        obj8.children = tmp10(tmp2(tmp3[11]).Text, obj9);
        tmp22Result = tmp22(tmp11, obj8);
      }
      items2[1] = tmp22Result;
      obj1.children = items2;
      return tmp10(tmp11, obj1);
    }
  }
}
function BouncingAvatar(arg0) {
  ({ user, index, hasPresence, onPress } = arg0);
  ({ guildId, size, cycleMs } = arg0);
  let num = 6;
  if (index % 2 === 0) {
    num = -6;
  }
  const tmp = closure_16();
  const tmp3 = "sm" === size ? closure_12 : closure_11;
  items = [
    closure_18,
    cycleMs,
    index,
    110,
    c9,
    _mod1662.interpolate,
    closure_10,
    tmp3,
    CLAMP,
    closure_13,
    closure_14,
    num,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items;
  class ConjureActiveUsersFacepileTsx1 {
    constructor() {
      result = (closure_0.get() - closure_1 * closure_2 + closure_3) % closure_3;
      obj = { transform: null };
      obj1 = { translateY: closure_4(result, closure_5, closure_6, closure_7) };
      items = [, , ,];
      items[0] = obj1;
      obj6 = { scaleX: closure_4(result, closure_5, closure_8, closure_7) };
      items[1] = obj6;
      obj7 = { scaleY: closure_4(result, closure_5, closure_9, closure_7) };
      items[2] = obj7;
      obj8 = { rotate: null };
      items1 = [0, 0];
      items1[2] = closure_10;
      items1[3] = -0.35 * closure_10;
      items1[4] = -0.45 * closure_10;
      items1[5] = 0;
      obj8.rotate = "" + closure_4(result, closure_5, items1, closure_7) + "deg";
      items[3] = obj8;
      obj.transform = items;
      return obj;
    }
  }
  let items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
  ConjureActiveUsersFacepileTsx1.__closure = items1;
  ConjureActiveUsersFacepileTsx1.__workletHash = 1737947123590;
  ConjureActiveUsersFacepileTsx1.__initData = tmp6;
  const animatedStyle = _mod1662.useAnimatedStyle(ConjureActiveUsersFacepileTsx1);
  let obj2 = { style: animatedStyle, children: null };
  const AvatarSizes = native.AvatarSizes;
  const items2 = [
    metroImportDefault(native.Avatar, {
      size: "sm" === size ? AvatarSizes.SIZE_16 : AvatarSizes.XSMALL,
      user,
      guildId,
      animate: false,
    }),
  ];
  let tmp21Result = null;
  if (hasPresence) {
    const obj4 = { style: tmp.presenceDot };
    tmp21Result = metroImportDefault(View, obj4);
  }
  items2[1] = tmp21Result;
  obj2.children = items2;
  const tmp19Result = React5(_modDef1662.View, obj2);
  if (null == onPress) {
    return tmp19Result;
  } else {
    const name = UserUtils.getName(user);
    let formatToPlainStringResult = name;
    if (hasPresence) {
      const intl = util.intl;
      let obj5 = { name };
      formatToPlainStringResult = intl.formatToPlainString(_modDef4499["N+hGq1"], obj5);
    }
    const obj6 = {
      onPress,
      accessibilityRole: "button",
      accessibilityLabel: formatToPlainStringResult,
      children: tmp19Result,
    };
    return metroImportDefault(AnimatedPressableOpacityDefault, obj6);
  }
  let obj3 = { size: "sm" === size ? AvatarSizes.SIZE_16 : AvatarSizes.XSMALL, user, guildId, animate: false };
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
let c9 = 5600;
let closure_10 = [0, 112, 308, 504, 672, 840];
let closure_11 = [0, 0.5, -6, 0.5, -2.5, 0];
let closure_12 = [0, 0.5, -4, 0.5, -1.7, 0];
let closure_13 = [1, 1.09, 0.93, 1.07, 0.97, 1];
let closure_14 = [1, 0.89, 1.09, 0.92, 1.04, 1];
const CLAMP = fn(1662).Extrapolation.CLAMP;
const createStyles = fn(5398);
let obj2 = {
  facepile: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 },
  more: null,
  moreSm: null,
  presenceDot: null,
};
let obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.more = {
  alignItems: "center",
  justifyContent: "center",
  height: nativeDefault.space.PX_24,
  minWidth: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
let obj4 = {
  alignItems: "center",
  justifyContent: "center",
  height: nativeDefault.space.PX_24,
  minWidth: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
obj2.moreSm = {
  height: nativeDefault.space.PX_16,
  minWidth: nativeDefault.space.PX_16,
  paddingHorizontal: nativeDefault.space.PX_4,
};
let size = {
  position: "absolute",
  right: nativeDefault.space.PX_0,
  bottom: nativeDefault.space.PX_0,
  width: nativeDefault.space.PX_8,
  height: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.round,
  borderWidth: 2,
  borderColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_POSITIVE,
};
obj2.presenceDot = size;
let value = createStyles.createStyles(obj2);
let closure_18 = {
  code: '(function ConjureActiveUsersFacepileTsx1(){let[cycleMs,index,STAGGER_MS,CYCLE_MS,interpolate,HOP_STOPS_MS,hopY,CLAMP,HOP_SCALE_X,HOP_SCALE_Y,tilt]=this.__closure;const localMs=(cycleMs.get()-index*STAGGER_MS+CYCLE_MS)%CYCLE_MS;const translateY=interpolate(localMs,HOP_STOPS_MS,hopY,CLAMP);const scaleX=interpolate(localMs,HOP_STOPS_MS,HOP_SCALE_X,CLAMP);const scaleY=interpolate(localMs,HOP_STOPS_MS,HOP_SCALE_Y,CLAMP);const rotate=interpolate(localMs,HOP_STOPS_MS,[0,0,tilt,tilt*-0.35,tilt*-0.45,0],CLAMP);return{transform:[{translateY:translateY},{scaleX:scaleX},{scaleY:scaleY},{rotate:rotate+"deg"}]};})',
};
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx");

export default function ConjureActiveUsersFacepile(projectId) {
  projectId = projectId.projectId;
  ({ guildId, animate } = projectId);
  if (animate === undefined) {
    animate = true;
  }
  let num = projectId.maxAvatars;
  if (num === undefined) {
    num = 3;
  }
  let stateFromStores;
  const tmp = stateFromStores(11533)(projectId, guildId);
  items = [ConjurePreviewPresenceStore];
  const items1 = [projectId];
  stateFromStores = projectId(504).useStateFromStores(
    items,
    () => ConjurePreviewPresenceStore.getRemoteEntries(projectId),
    items1,
  );
  const items2 = [stateFromStores];
  const items3 = [projectId];
  const memo = noop.useMemo(() => {
    const map = new Map();
    for (const item10011 of stateFromStores) {
      let result = map.set(item10011.userId, item10011.activity);
      continue;
    }
    return map;
  }, items2);
  let obj = projectId(504);
  return closure_7(ConjureBouncingAvatarPile, {
    users: tmp,
    guildId,
    animate,
    maxAvatars: num,
    activityByUserId: memo,
    onPressUser: noop.useCallback((id, arg1) => {
      const obj = { userId: id.id, localUser: id, renderPreviewActivity: null };
      let fn;
      if (null != arg1) {
        fn = (style, onClose) =>
          metroImportDefault(ConjurePreviewActivityProfileCardDefault, {
            projectId,
            userId: id.id,
            isSelf: false,
            style,
            onClose,
          });
      }
      obj.renderPreviewActivity = fn;
      stateFromStores(dependencyMap[12])(obj);
    }, items3),
  });
}
export { ConjureBouncingAvatarPile };
