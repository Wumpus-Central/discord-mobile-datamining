// discord_app/modules/media_keyboard/native/components/MediaKeyboardFloatingSend.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef1661 from "../../../../../_runtime/metro/01661__.js";
import LinearGradientDefault from "../../../../../_runtime/05854_LinearGradient.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UploadAttachmentStore from "../../../../stores/UploadAttachmentStore.tsx";

const require = globalThis.__r;

const require = fn;
const StyleSheet = fn(17).StyleSheet;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5299);
let obj = { sendContainer: null, gradient: null };
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.top = undefined;
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj.sendContainer = obj3;
let obj4 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj4.color = nativeDefault.colors.BACKGROUND_SURFACE_HIGH;
obj.gradient = obj4;
let closure_8 = createStyles.createStyles(obj);
let closure_9 = {
  code: "(function MediaKeyboardFloatingSendTsx1(){let[animatedIndex,INDEX_HEADER_CHANGE_THRESHOLD,hasUploads]=this.__closure;const isSheetOpen=animatedIndex.get()>INDEX_HEADER_CHANGE_THRESHOLD;return isSheetOpen&&hasUploads;})",
};
let closure_10 = {
  code: "(function MediaKeyboardFloatingSendTsx2(visible){let[isSendVisibleSharedValue]=this.__closure;isSendVisibleSharedValue.set(visible);})",
};
let closure_11 = {
  code: "(function MediaKeyboardFloatingSendTsx3(){let[insetFab,workletTokensSpacePx64,workletTokensSpacePx32,withSpring,sendVisibleSharedValue,Reanimated3DefaultSpringConfig]=this.__closure;return{height:insetFab+workletTokensSpacePx64+workletTokensSpacePx32,opacity:withSpring(sendVisibleSharedValue.get()?1:0,Reanimated3DefaultSpringConfig)};})",
};
let closure_12 = {
  code: "(function MediaKeyboardFloatingSendTsx4(){let[sendVisibleSharedValue]=this.__closure;return{pointerEvents:sendVisibleSharedValue.get()?'box-none':'none'};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_keyboard/native/components/MediaKeyboardFloatingSend.tsx");

export default noop.memo(function MediaKeyboardFloatingSendInner(arg0) {
  ({ channelId, draftType } = arg0);
  importDefault = undefined;
  ({ animatedIndex, onSend, ref } = arg0);
  const tmp = closure_8();
  _require = tmp;
  const tmp4 = useSafeAreaInsetsDefault();
  [bottom, c1] = noop.useState(null);
  if (bottom == null) {
    bottom = tmp4.bottom;
  }
  closure_129_0 = channelId;
  closure_129_1 = draftType;
  const tmp5 = _slicedToArray(noop.useState(null), 2);
  items = [c5];
  const items1 = [channelId, draftType];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => UploadAttachmentStore.getUploadCount(c0, c1) > 0,
    items1,
  );
  let obj2 = require("initialize");
  const sharedValue = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  const obj3 = require("../../../../../_runtime/metro/01661__.js");
  const items2 = [closure_9, animatedIndex, 0.7, stateFromStores];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp9, tmp10, tmp11, tmp12] = items2;
  class MediaKeyboardFloatingSendTsx1 {
    constructor() {
      tmp = closure_0.get() > closure_1 && closure_2;
      return tmp;
    }
  }
  const items3 = [tmp10, tmp11, tmp12];
  MediaKeyboardFloatingSendTsx1.__closure = items3;
  MediaKeyboardFloatingSendTsx1.__workletHash = 14002102514905;
  MediaKeyboardFloatingSendTsx1.__initData = tmp9;
  const items4 = [closure_10, sharedValue];
  _require = undefined;
  [tmp13, tmp14] = items4;
  class MediaKeyboardFloatingSendTsx2 {
    constructor(arg0) {
      result = closure_0.set(arg0);
      return;
    }
  }
  const items5 = [tmp14];
  MediaKeyboardFloatingSendTsx2.__closure = items5;
  MediaKeyboardFloatingSendTsx2.__workletHash = 6688752148537;
  MediaKeyboardFloatingSendTsx2.__initData = tmp13;
  const animatedReaction = require("../../../../../_runtime/metro/01661__.js").useAnimatedReaction(
    MediaKeyboardFloatingSendTsx1,
    MediaKeyboardFloatingSendTsx2,
  );
  ({ PX_32, PX_64 } = nativeDefault.space);
  const obj4 = require("../../../../../_runtime/metro/01661__.js");
  const items6 = [
    closure_11,
    bottom,
    PX_64,
    PX_32,
    require("spring/spring").withSpring,
    sharedValue,
    require("springPresets").Reanimated3DefaultSpringConfig,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22] = items6;
  class MediaKeyboardFloatingSendTsx3 {
    constructor() {
      obj = { height: closure_0 + closure_1 + closure_2, opacity: null };
      tmp = closure_3;
      num = 0;
      if (closure_4.get()) {
        num = 1;
      }
      obj.opacity = tmp(num, closure_5);
      return obj;
    }
  }
  const items7 = [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22];
  MediaKeyboardFloatingSendTsx3.__closure = items7;
  MediaKeyboardFloatingSendTsx3.__workletHash = 7636872322703;
  MediaKeyboardFloatingSendTsx3.__initData = tmp16;
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    MediaKeyboardFloatingSendTsx3,
  );
  const tmp6Result = require("../../../../../_runtime/metro/01661__.js");
  const items8 = [closure_12, sharedValue];
  _require = undefined;
  [tmp24, tmp25] = items8;
  class MediaKeyboardFloatingSendTsx4 {
    constructor() {
      pointerEvents = "none";
      if (closure_0.get()) {
        pointerEvents = "box-none";
      }
      return { pointerEvents };
    }
  }
  const items9 = [tmp25];
  MediaKeyboardFloatingSendTsx4.__closure = items9;
  MediaKeyboardFloatingSendTsx4.__workletHash = 6914604421188;
  MediaKeyboardFloatingSendTsx4.__initData = tmp24;
  const items10 = [tmp.gradient.color];
  const animatedProps = require("../../../../../_runtime/metro/01661__.js").useAnimatedProps(
    MediaKeyboardFloatingSendTsx4,
  );
  const memo = obj.useMemo(() => {
    const obj = { start: { x: 0, y: 0 }, end: { x: 0, y: 1 }, colors: null };
    const obj2 = _modDef671(_undefined.gradient.color);
    items = [_modDef671(_undefined.gradient.color).alpha(0).hex()];
    const alphaResult = _modDef671(_undefined.gradient.color).alpha(0);
    items[1] = _modDef671(_undefined.gradient.color).hex();
    obj.colors = items;
    return obj;
  }, items10);
  const imperativeHandle = obj.useImperativeHandle(ref, () => ({ setInsetFab }));
  const obj5 = { style: null, animatedProps, children: null };
  const items11 = [animatedStyle, tmp.sendContainer];
  obj5.style = items11;
  const obj6 = { style: tmp.gradient };
  const tmp6Result2 = require("../../../../../_runtime/metro/01661__.js");
  const merged = Object.assign(memo);
  obj6.pointerEvents = "none";
  const items12 = [closure_6(LinearGradientDefault, obj6)];
  const obj7 = { accessibilityLabel: null, icon: null, onPress: null, positionBottom: null };
  const intl = tmp6(1114).intl;
  obj7.accessibilityLabel = intl.string(require("util").t.TXNS7S);
  obj7.icon = closure_6(require("SendMessageIcon").SendMessageIcon, {});
  obj7.onPress = onSend;
  obj7.positionBottom = bottom;
  items12[1] = closure_6(require("FloatingActionButton").FloatingActionButton, obj7);
  obj5.children = items12;
  return closure_7(_modDef1661.View, obj5);
});
