// discord_app/modules/conjure/suggested_actions/native/BotSuggestedActionsBar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const _modDef1662 = _mod1662;

require = fn;
function AnimatedCheckmark(reducedMotion) {
  reducedMotion = reducedMotion.reducedMotion;
  _require = reducedMotion;
  importDefault = undefined;
  let sharedValue1;
  let sharedValue2;
  const tmp = closure_9();
  if ("secondary" === reducedMotion.variant) {
    let ICON_OVERLAY_LIGHT = require("native").colors.ICON_STRONG;
    let tmp5 = importDefault;
  } else {
    ICON_OVERLAY_LIGHT = require("native").colors.ICON_OVERLAY_LIGHT;
    tmp5 = importDefault;
  }
  const token = require("useToken").useToken(ICON_OVERLAY_LIGHT);
  let obj = require("useToken");
  let num = 0;
  if (reducedMotion) {
    num = v16;
  }
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(num);
  importDefault = sharedValue;
  const tmp2Result = require("../../../../../_runtime/metro/01662__.js");
  let num2 = 0.65;
  if (reducedMotion) {
    num2 = 1;
  }
  sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(num2);
  const tmp2Result5 = require("../../../../../_runtime/metro/01662__.js");
  let num3 = 0.3;
  if (reducedMotion) {
    num3 = 1;
  }
  sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(num3);
  items = [reducedMotion, sharedValue, sharedValue1, sharedValue2];
  const effect = sharedValue2.useEffect(() => {
    if (c0) {
      const result = set(c8);
      const result1 = sharedValue1.set(1);
      const result2 = sharedValue2.set(1);
    } else {
      const result3 = set(0);
      const result4 = sharedValue1.set(0.65);
      const result5 = sharedValue2.set(0.3);
      const obj3 = { duration: 260, easing: null };
      const Easing = _mod1662.Easing;
      obj3.easing = Easing.out(_mod1662.Easing.cubic);
      const result6 = _undefined2.set(timing_timing.withTiming(c8, obj3));
      const obj5 = { duration: 140, easing: null };
      const Easing2 = _mod1662.Easing;
      obj5.easing = Easing2.out(_mod1662.Easing.quad);
      const result7 = sharedValue2.set(timing_timing.withTiming(1, obj5));
      const obj6 = _mod1662;
      const obj8 = { duration: 180, easing: null };
      const Easing3 = _mod1662.Easing;
      obj8.easing = Easing3.out(_mod1662.Easing.cubic);
      const withTimingResult = timing_timing.withTiming(1.12, obj8);
      const obj10 = { duration: 120, easing: null };
      const Easing4 = _mod1662.Easing;
      obj10.easing = Easing4.out(_mod1662.Easing.quad);
      const result8 = sharedValue1.set(obj6.withSequence(withTimingResult, timing_timing.withTiming(1, obj10)));
    }
  }, items);
  const tmp2Result6 = require("../../../../../_runtime/metro/01662__.js");
  const items1 = [closure_10, sharedValue2, sharedValue1];
  _require = undefined;
  importDefault = undefined;
  [tmp12, tmp13, tmp14] = items1;
  class BotSuggestedActionsBarTsx1 {
    constructor() {
      obj = { opacity: closure_0.get(), transform: null };
      obj1 = { scale: closure_1.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp13, tmp14];
  BotSuggestedActionsBarTsx1.__closure = items2;
  BotSuggestedActionsBarTsx1.__workletHash = 10776405046889;
  BotSuggestedActionsBarTsx1.__initData = tmp12;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    BotSuggestedActionsBarTsx1,
  );
  const tmp2Result7 = require("../../../../../_runtime/metro/01662__.js");
  const items3 = [closure_11, sharedValue];
  _require = undefined;
  [tmp16, tmp17] = items3;
  class BotSuggestedActionsBarTsx2 {
    constructor() {
      obj = { width: closure_0.get() };
      return obj;
    }
  }
  const items4 = [tmp17];
  BotSuggestedActionsBarTsx2.__closure = items4;
  BotSuggestedActionsBarTsx2.__workletHash = 4024297683864;
  BotSuggestedActionsBarTsx2.__initData = tmp16;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    BotSuggestedActionsBarTsx2,
  );
  let obj2 = { style: null, children: null };
  const items5 = [tmp.checkFrame, animatedStyle];
  obj2.style = items5;
  let obj3 = { style: null, children: null };
  const items6 = [tmp.checkClip, animatedStyle1];
  obj3.style = items6;
  const size = { width: v16, height: v16, viewBox: "0 0 16 16", children: null };
  const tmp2Result8 = require("../../../../../_runtime/metro/01662__.js");
  size.children = jsx(require("inlineStyles").Path, {
    d: "M3.5 8.5L6.5 11.5L12.5 4.5",
    fill: "none",
    stroke: token,
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  });
  obj3.children = jsx(tmp5(sharedValue1[9]), { width: v16, height: v16, viewBox: "0 0 16 16", children: null });
  obj2.children = jsx(tmp5(sharedValue1[7]).View, { style: null, children: null });
  return jsx(tmp5(sharedValue1[7]).View, { style: null, children: null });
}
function SuggestedActionChip(isChecked) {
  ({ button, index } = isChecked);
  _require = index;
  isChecked = isChecked.isChecked;
  importDefault = isChecked;
  const reducedMotion = isChecked.reducedMotion;
  dependencyMap = reducedMotion;
  ({ onTap: c3, onExecute: c4, onCollapseComplete } = isChecked);
  let sharedValue1;
  let sharedValue2;
  let sharedValue3;
  let tmp = sharedValue1();
  const componentState = require("ComponentStateContext").useComponentState(button);
  const executeStateUpdate = componentState.executeStateUpdate;
  const id = button.id;
  let obj = require("ComponentStateContext");
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  let obj2 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  let obj3 = require("../../../../../_runtime/metro/01662__.js");
  let num = 0;
  if (reducedMotion) {
    num = 1;
  }
  sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(num);
  let obj4 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue3 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  items = [reducedMotion, index, sharedValue2];
  const effect = noop.useEffect(() => {
    if (c2) {
      const result = set(1);
    } else {
      const _Math = Math;
      const result1 = 45 * Math.min(c0, 4);
      const obj = _mod1662;
      const obj3 = { duration: 260, easing: null };
      const Easing = _mod1662.Easing;
      obj3.easing = Easing.out(_mod1662.Easing.cubic);
      const result2 = set(obj.withDelay(result1, timing_timing.withTiming(1, obj3)));
    }
  }, items);
  let items1 = [isChecked, sharedValue3, sharedValue1, sharedValue];
  const items2 = [isChecked, reducedMotion, id, sharedValue3, sharedValue1, sharedValue, onCollapseComplete];
  const callback = noop.useCallback((nativeEvent) => {
    const width = nativeEvent.nativeEvent.layout.width;
    let tmp = !c1;
    if (!c1) {
      tmp = width > 0;
    }
    if (tmp) {
      tmp = 0 === sharedValue1.get();
    }
    if (tmp) {
      tmp = 0 === sharedValue3.get();
    }
    if (tmp) {
      const result = sharedValue.set(width);
    }
  }, items1);
  const effect1 = noop.useEffect(() => {
    if (c1) {
      let tmp4 = 0 === sharedValue1.get();
      if (tmp4) {
        tmp4 = sharedValue.get() > 0;
      }
      if (tmp4) {
        let result = sharedValue1.set(sharedValue.get());
      }
      let num3 = 440;
      if (c2) {
        num3 = 200;
      }
      const timeout = setTimeout(() => {
        if (!dependencyMap) {
          if (0 !== sharedValue.get()) {
            const obj = c0(5952);
            const obj2 = { duration: 260, easing: null };
            const Easing = c0(1662).Easing;
            obj2.easing = Easing.out(c0(1662).Easing.cubic);
            items = [closure_2_13, c0(1662).runOnJS, onCollapseComplete, id];
            c0 = undefined;
            c1 = undefined;
            dependencyMap = undefined;
            [tmp2, tmp3, tmp4, tmp5] = items;
            class BotSuggestedActionsBarTsx3 {
              constructor(arg0) {
                if (arg0) {
                  tmp = closure_0;
                  tmp2 = closure_1;
                  tmp3 = closure_2;
                  tmp4 = closure_0(closure_1)(closure_2);
                }
                return;
              }
            }
            const items1 = [tmp3, tmp4, tmp5];
            BotSuggestedActionsBarTsx3.__closure = items1;
            BotSuggestedActionsBarTsx3.__workletHash = 7793139603358;
            BotSuggestedActionsBarTsx3.__initData = tmp2;
            const result = sharedValue3.set(
              obj.withTiming(1, obj2, "respect-motion-settings", BotSuggestedActionsBarTsx3),
            );
          }
        }
        onCollapseComplete(id);
      }, num3);
      return () => {
        clearTimeout(closure_0);
        _mod1662.cancelAnimation(sharedValue3);
      };
    } else {
      const result1 = sharedValue1.set(0);
      const result2 = sharedValue3.set(0);
    }
  }, items2);
  const tmp2Result = require("../../../../../_runtime/metro/01662__.js");
  const items3 = [closure_14, sharedValue2, sharedValue3, sharedValue1, sharedValue, 8];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items3;
  class BotSuggestedActionsBarTsx4 {
    constructor() {
      value = closure_0.get();
      value1 = closure_1.get();
      value2 = closure_2.get();
      value3 = closure_3.get();
      if (0 !== value1) {
        if (0 !== value3) {
          obj = { width: null, marginEnd: null, opacity: null, transform: null };
          num = 1;
          obj.width = value3 * (1 - value1);
          tmp5 = closure_4;
          obj.marginEnd = closure_4 * (1 - value1);
          obj.opacity = 1 - value1;
          obj1 = { scale: null };
          num2 = 0.08;
          obj1.scale = 1 - 0.08 * value1;
          items = [];
          items[0] = obj1;
          obj.transform = items;
          return obj;
        }
      }
      if (value2 > 0) {
        obj8 = { width: null };
        obj8.width = value2;
        obj9 = obj8;
      } else {
        obj9 = {};
      }
      obj10 = {};
      merged = Object.assign(obj9);
      obj10.marginEnd = closure_4;
      obj10.opacity = value;
      obj11 = { translateY: 8 * (1 - value) };
      items1 = [,];
      items1[0] = obj11;
      obj12 = { scale: 0.94 + 0.06 * value };
      items1[1] = obj12;
      obj10.transform = items1;
      return;
    }
  }
  const items4 = [tmp13, tmp14, tmp15, tmp16, tmp17];
  BotSuggestedActionsBarTsx4.__closure = items4;
  BotSuggestedActionsBarTsx4.__workletHash = 15596972816662;
  BotSuggestedActionsBarTsx4.__initData = tmp12;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    BotSuggestedActionsBarTsx4,
  );
  const tmp2Result4 = require("../../../../../_runtime/metro/01662__.js");
  let result = require("conjureSuggestedActions").mapButtonStyleToManaVariant(button.style);
  const tmp2Result5 = require("conjureSuggestedActions");
  let result1 = require("conjureSuggestedActions").formatSuggestedButtonLabel(button);
  let tmp21 = !isChecked;
  if (!isChecked) {
    tmp21 = true === button.disabled || componentState.isDisabled;
    const tmp22 = true === button.disabled || componentState.isDisabled;
  }
  let obj5 = { style: null, onLayout: callback, children: null };
  const items5 = [tmp.chipSlot, animatedStyle];
  obj5.style = items5;
  let obj6 = {
    size: "sm",
    variant: result,
    text: null,
    icon: null,
    iconOpticalOffsetMargin: null,
    grow: null,
    accessibilityLabel: null,
    accessibilityState: null,
    disabled: null,
    onPress: null,
  };
  let str = "";
  if (!isChecked) {
    str = result1;
  }
  obj6.text = str;
  let tmp23Result;
  if (isChecked) {
    let obj7 = { variant: result, reducedMotion };
    tmp23Result = tmp23(AnimatedCheckmark, obj7);
  }
  obj6.icon = tmp23Result;
  let num2 = 0;
  if (isChecked) {
    num2 = 2;
  }
  obj6.iconOpticalOffsetMargin = num2;
  obj6.grow = isChecked;
  obj6.accessibilityLabel = result1;
  let obj8;
  if (isChecked) {
    obj8 = { checked: true };
  }
  obj6.accessibilityState = obj8;
  obj6.disabled = tmp21;
  obj6.onPress = function onPress() {
    if (!c1) {
      if (sharedValue.get() > 0) {
        const result = sharedValue1.set(sharedValue.get());
      }
      _undefined4(id);
      marginEnd(() => executeStateUpdate());
    }
  };
  obj5.children = id(require("components/Button/Button").Button, obj6);
  return id(_modDef1662.View, obj5);
}
get_ActivityIndicator = fn(17);
({ ScrollView: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsx = fn(21).jsx;
let c8 = 16;
const createStyles = fn(5398);
let closure_9 = createStyles.createStyles(() => {
  const obj = {
    wrapper: { flexDirection: "row", alignItems: "center", paddingBottom: nativeDefault.space.PX_8 },
    scroller: { flex: 1 },
    contentContainer: { flexDirection: "row", alignItems: "center" },
    chipSlot: { overflow: "hidden" },
    checkFrame: null,
    checkClip: { height: v16, overflow: "hidden" },
  };
  const size = { width: v16, height: v16, alignItems: "flex-start", justifyContent: "center" };
  obj.checkFrame = size;
  return obj;
});
let closure_10 = {
  code: "(function BotSuggestedActionsBarTsx1(){let[opacity,scale]=this.__closure;return{opacity:opacity.get(),transform:[{scale:scale.get()}]};})",
};
let closure_11 = {
  code: "(function BotSuggestedActionsBarTsx2(){let[revealWidth]=this.__closure;return{width:revealWidth.get()};})",
};
let closure_13 = {
  code: "(function BotSuggestedActionsBarTsx3(finished){let[runOnJS,onCollapseComplete,buttonId]=this.__closure;if(finished)runOnJS(onCollapseComplete)(buttonId);})",
};
let closure_14 = {
  code: "(function BotSuggestedActionsBarTsx4(){let[enterProgress,collapseProgress,lockedWidth,measuredWidth,CHIP_SPACING]=this.__closure;const enter=enterProgress.get();const p=collapseProgress.get();const locked=lockedWidth.get();const width=measuredWidth.get();if(p===0||width===0){return{...(locked>0?{width:locked}:{}),marginEnd:CHIP_SPACING,opacity:enter,transform:[{translateY:8*(1-enter)},{scale:0.94+0.06*enter}]};}return{width:width*(1-p),marginEnd:CHIP_SPACING*(1-p),opacity:1-p,transform:[{scale:1-0.08*p}]};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/suggested_actions/native/BotSuggestedActionsBar.tsx");

export default function BotSuggestedActionsBar(suppressed) {
  let flag = suppressed.suppressed;
  if (flag === undefined) {
    flag = false;
  }
  let latestBotSuggestedActions;
  const tmp = closure_9();
  latestBotSuggestedActions = latestBotSuggestedActions(14048).useLatestBotSuggestedActions(suppressed.channel, {
    suppressed: flag,
  });
  let obj = latestBotSuggestedActions(14048);
  items = [AccessibilityStore];
  importDefault = latestBotSuggestedActions(504).useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let tmp5 = null;
  if (null != latestBotSuggestedActions) {
    const obj3 = { message: latestBotSuggestedActions.message, children: null };
    const obj4 = { style: tmp.wrapper, accessibilityLabel: null, children: null };
    const intl = tmp2(1114).intl;
    obj4.accessibilityLabel = intl.string(_modDef4499.pnnndv);
    const obj8 = {
      horizontal: true,
      style: null,
      showsHorizontalScrollIndicator: false,
      keyboardShouldPersistTaps: "handled",
      contentContainerStyle: null,
      children: null,
    };
    ({ scroller: obj5.style, contentContainer: obj5.contentContainerStyle } = tmp);
    const buttons = latestBotSuggestedActions.buttons;
    obj8.children = buttons.map((button, index) => {
      const obj = {
        button,
        index,
        isChecked: null,
        reducedMotion,
        onTap: latestBotSuggestedActions.onTap,
        onExecute(fn) {
          return latestBotSuggestedActions(dependencyMap[11]).queueSuggestedActionExecution(message.message, fn);
        },
        onCollapseComplete: latestBotSuggestedActions.onCollapseComplete,
      };
      const checkedIds = latestBotSuggestedActions.checkedIds;
      obj.isChecked = checkedIds.has(button.id);
      return (
        <SuggestedActionChip
          key={"" + latestBotSuggestedActions.message.id + ":" + button.id}
          button={button}
          index={index}
          isChecked={null}
          reducedMotion={reducedMotion}
          onTap={latestBotSuggestedActions.onTap}
          onExecute={function onExecute(fn) {
            return latestBotSuggestedActions(dependencyMap[11]).queueSuggestedActionExecution(message.message, fn);
          }}
          onCollapseComplete={latestBotSuggestedActions.onCollapseComplete}
        />
      );
    });
    obj4.children = (
      <closure_4
        horizontal
        style={null}
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={null}
      >
        {null}
      </closure_4>
    );
    obj3.children = (
      <closure_5 style={tmp.wrapper} accessibilityLabel={null}>
        {null}
      </closure_5>
    );
    tmp5 = jsx(tmp2(8863).ComponentStateContextProvider, {
      message: latestBotSuggestedActions.message,
      children: null,
    });
  }
  return tmp5;
}
