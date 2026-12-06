// discord_app/modules/conjure/publish_eval/native/ConjurePublishEvalCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1658 from "../../../../../_runtime/metro/01658__.js";
import _modDef4338 from "../../intl/ConjureUntranslated.messages.js";
import useA11yRolesNative from "../../../../../discord_common/js/packages/design/hooks/useA11yRolesNative.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import StarOutlineIcon2 from "../../../../design/components/Icon/native/redesign/generated/StarOutlineIcon.tsx";
import StarIcon from "../../../../design/components/Icon/native/redesign/generated/StarIcon.tsx";
import conjurePublishEval from "../conjurePublishEval.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1658 = _mod1658;

require = fn;
function ScoreStar(score) {
  score = score.score;
  ({ value, disabled, onChange: importDefault } = score);
  const tmp = closure_8();
  const radioA11yNative = useA11yRolesNative.useRadioA11yNative({ selected: value === score, disabled });
  if (null != value && score <= value) {
    let StarOutlineIcon = StarIcon.StarIcon;
  } else {
    StarOutlineIcon = StarOutlineIcon2.StarOutlineIcon;
  }
  const obj3 = { style: tmp.star };
  const merged = Object.assign(radioA11yNative);
  const obj2 = { selected: value === score, disabled };
  obj3.accessibilityLabel = conjurePublishEval.conjurePublishEvalScoreLabel(score.dimension, score);
  obj3.disabled = disabled;
  obj3.hitSlop = nativeDefault.space.PX_4;
  obj3.onPress = function onPress() {
    return importDefault(score);
  };
  colors = nativeDefault.colors;
  obj3.children = timestampProducer(StarOutlineIcon, {
    size: "md",
    color: null != value && score <= value ? colors.ICON_BRAND : colors.ICON_MUTED,
  });
  return timestampProducer(React4, obj3);
}
function ScoreRow(dimension) {
  dimension = dimension.dimension;
  ({ value: importDefault, disabled: dependencyMap, onChange: noop } = dimension);
  const tmp = closure_8();
  const result = dimension(10749).conjurePublishEvalDimensionLabel(dimension);
  const obj2 = { style: tmp.scoreRow, children: null };
  items = [closure_6(dimension(5707).Text, { variant: "body-sm/medium", color: "text-default", children: result })];
  const obj3 = { style: tmp.stars, accessibilityRole: "radiogroup", accessibilityLabel: result, children: null };
  const prop = dimension(19238).CONJURE_PUBLISH_RATINGS;
  obj3.children = prop.map((score) =>
    timestampProducer(ScoreStar, { dimension, score, value, disabled, onChange }, score),
  );
  items[1] = closure_6(closure_5, obj3);
  obj2.children = items;
  return closure_7(closure_5, obj2);
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5186);
let obj2 = {
  card: {
    gap: nativeDefault.space.PX_12,
    padding: nativeDefault.space.PX_16,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.md,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  },
  header: null,
  dismiss: null,
  scores: null,
  scoreRow: null,
  stars: null,
  star: null,
};
let obj3 = {
  gap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_16,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj2.header = { gap: nativeDefault.space.PX_4, paddingRight: nativeDefault.space.PX_32 };
const rect = { position: "absolute", top: nativeDefault.space.PX_4, right: nativeDefault.space.PX_4 };
obj2.dismiss = rect;
let obj4 = { gap: nativeDefault.space.PX_4, paddingRight: nativeDefault.space.PX_32 };
obj2.scores = { gap: nativeDefault.space.PX_4 };
let obj5 = { gap: nativeDefault.space.PX_4 };
obj2.scoreRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.stars = { flexDirection: "row" };
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.star = { padding: nativeDefault.space.PX_6 };
let closure_8 = createStyles.createStyles(obj2);
let closure_11 = {
  code: "(function ConjurePublishEvalCardTsx1(){let[entered,ENTER_OFFSET]=this.__closure;return{opacity:entered.get(),transform:[{translateY:(1-entered.get())*ENTER_OFFSET}]};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish_eval/native/ConjurePublishEvalCard.tsx");

export default function ConjurePublishEvalCard(pending) {
  _require = undefined;
  const tmp = closure_8();
  const conjurePublishEvalForm = require("conjurePublishEval").useConjurePublishEvalForm(pending.pending);
  _require = conjurePublishEvalForm;
  let obj = require("conjurePublishEval");
  const sharedValue = require("../../../../../_runtime/metro/01658__.js").useSharedValue(0);
  items = [sharedValue];
  const effect = noop.useEffect(() => {
    const obj2 = { duration: 240, easing: null };
    const Easing = _mod1658.Easing;
    obj2.easing = Easing.out(_mod1658.Easing.ease);
    const result = _undefined2.set(timing_timing.withTiming(1, obj2));
    return () => c0(dependencyMap[11]).cancelAnimation(_undefined2);
  }, items);
  let obj2 = require("../../../../../_runtime/metro/01658__.js");
  const items1 = [closure_11, sharedValue, 10];
  _require = undefined;
  importDefault = undefined;
  [tmp7, tmp8, tmp9] = items1;
  class ConjurePublishEvalCardTsx1 {
    constructor() {
      obj = { opacity: closure_0.get(), transform: null };
      obj1 = { translateY: (1 - closure_0.get()) * closure_1 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp8, tmp9];
  ConjurePublishEvalCardTsx1.__closure = items2;
  ConjurePublishEvalCardTsx1.__workletHash = 7883000829673;
  ConjurePublishEvalCardTsx1.__initData = tmp7;
  const animatedStyle = require("../../../../../_runtime/metro/01658__.js").useAnimatedStyle(
    ConjurePublishEvalCardTsx1,
  );
  const obj4 = { style: null, children: null };
  const items3 = [tmp.card, animatedStyle];
  obj4.style = items3;
  const obj5 = { style: tmp.header, children: null };
  const obj6 = { variant: "heading-md/semibold", children: null };
  const intl = tmp2(1113).intl;
  obj6.children = intl.string(_modDef4338.GVLtfq);
  const items4 = [closure_6(require("Text/Text").Heading, obj6)];
  const obj7 = { variant: "body-sm/normal", color: "text-muted", children: null };
  const intl2 = tmp2(1113).intl;
  obj7.children = intl2.string(_modDef4338["Zj4E+A"]);
  items4[1] = closure_6(require("Text/Text").Text, obj7);
  obj5.children = items4;
  const items5 = [closure_7(closure_5, obj5), , , , ,];
  const obj8 = { style: tmp.scores, children: null };
  const dimensions = conjurePublishEvalForm.dimensions;
  const items6 = [
    dimensions.map((dimension) => {
      _undefined = dimension;
      return closure_1_6(
        ScoreRow,
        {
          dimension,
          value: _undefined.scores[dimension],
          disabled: _undefined.submitting,
          onChange(arg0) {
            return dimension.setScore(closure_0, arg0);
          },
        },
        dimension,
      );
    }),
  ];
  const obj9 = { variant: "body-xs/normal", color: "text-muted", children: null };
  const intl3 = tmp2(1113).intl;
  obj9.children = intl3.string(_modDef4338.BvaFUc);
  items6[1] = closure_6(require("Text/Text").Text, obj9);
  obj8.children = items6;
  items5[1] = closure_7(closure_5, obj8);
  const obj11 = { label: null, placeholder: null, maxLength: null, value: null, onChange: null, disabled: null };
  const intl4 = tmp2(1113).intl;
  obj11.label = intl4.string(_modDef4338.d28g0o);
  const intl5 = tmp2(1113).intl;
  obj11.placeholder = intl5.string(_modDef4338.EBB7lL);
  obj11.maxLength = require("ConjurePublishEvalTypes").CONJURE_PUBLISH_EVAL_FEEDBACK_MAX_LENGTH;
  ({ feedback: obj10.value, setFeedback: obj10.onChange, submitting: obj10.disabled } = conjurePublishEvalForm);
  items5[2] = closure_6(require("TextArea").TextArea, obj11);
  let tmp14Result = null;
  if (null != conjurePublishEvalForm.error) {
    const obj13 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: conjurePublishEvalForm.error,
    };
    tmp14Result = closure_6(tmp2(5707).Text, obj13);
  }
  items5[3] = tmp14Result;
  const obj25 = { variant: "primary", text: null, disabled: null, loading: null, onPress: null };
  const intl6 = tmp2(1113).intl;
  obj25.text = intl6.string(_modDef4338.CYQood);
  obj25.disabled = !conjurePublishEvalForm.canSubmit;
  ({ submitting: obj12.loading, submit: obj12.onPress } = conjurePublishEvalForm);
  items5[4] = closure_6(require("components/Button/Button").Button, obj25);
  const obj26 = { style: tmp.dismiss, children: null };
  const obj27 = {
    variant: "tertiary",
    size: "sm",
    icon: closure_6(require("XSmallIcon").XSmallIcon, { size: "sm" }),
    disabled: null,
    onPress: null,
    accessibilityLabel: null,
  };
  ({ submitting: obj14.disabled, dismiss: obj14.onPress } = conjurePublishEvalForm);
  const intl7 = tmp2(1113).intl;
  obj27.accessibilityLabel = intl7.string(require("util").t.WAI6xu);
  obj26.children = closure_6(require("IconButton").IconButton, obj27);
  items5[5] = closure_6(closure_5, obj26);
  obj4.children = items5;
  return closure_7(_modDef1658.View, obj4);
}
