// === Module 19902: CustomTypingIndicatorProfileCoachmark ===

// Module 19902 (CustomTypingIndicatorProfileCoachmark)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import user from "user" /* 1403 */;
import _modDef4453 from "module_4453" /* 4453 */;
import CustomTypingIndicatorDynamicAssetDefault from "CustomTypingIndicatorDynamicAsset" /* 13125 */;
import _modDef13128 from "module_13128" /* 13128 */;
import _modDef13129 from "module_13129" /* 13129 */;
import noop from "module_19" /* 19 */;

require = fn;
function CoachmarkPreview() {
  const tmp = closure_8();
  const obj = { style: tmp.coachmarkImageContainer, children: null };
  const obj2 = { name: null, suggestion: null, emojiSize: 16, spacing: 8, emojiGap: 4, textVariant: "body-xs/medium", textColor: "text-subtle", textStyle: null, emojiSource: null };
  const intl = util.intl;
  obj2.name = intl.string(_modDef4453.B2ps3O);
  obj2.suggestion = user.TypingSuggestion.YAPPING;
  obj2.textStyle = tmp.typingText;
  items = [_modDef13128, _modDef13129, _modDef13128];
  obj2.emojiSource = items;
  obj.children = jsx(CustomTypingIndicatorDynamicAssetDefault, { name: null, suggestion: null, emojiSize: 16, spacing: 8, emojiGap: 4, textVariant: "body-xs/medium", textColor: "text-subtle", textStyle: null, emojiSource: null });
  return <View style={tmp.coachmarkImageContainer}>{null}</View>;
}
const View = fn(17).View;
const UserSettingsSections = fn(1071).UserSettingsSections;
const ContentDismissActionType = fn(5159).ContentDismissActionType;
const jsx = fn(21).jsx;
const createStyles = fn(5310);
let obj2 = { coachmarkImageContainer: { alignItems: "center", justifyContent: "center", paddingTop: nativeDefault.space.PX_10 }, typingText: { maxWidth: 100 } };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/custom_typing_indicator/native/CustomTypingIndicatorProfileCoachmark.tsx");

export default function CustomTypingIndicatorProfileCoachmark(visible) {
  visible = visible.visible;
  const markAsDismissed = visible.markAsDismissed;
  let str = visible.position;
  if (str === undefined) {
    str = "bottom";
  }
  let intl = visible(str[7]).intl;
  const stringResult = intl.string(markAsDismissed(str[8]).Eq5jIA);
  noop = stringResult;
  const intl2 = visible(str[7]).intl;
  const stringResult1 = intl2.string(markAsDismissed(str[8]).lSBp2M);
  const analyticsLocations = markAsDismissed(str[9])(markAsDismissed(str[10]).CUSTOM_TYPING_INDICATOR_PROFILE_COACHMARK).analyticsLocations;
  items = [markAsDismissed];
  const onDismiss = noop.useCallback(() => {
    markAsDismissed(ContentDismissActionType.USER_DISMISS);
  }, items);
  const items1 = [stringResult, stringResult1, visible, str, onDismiss, markAsDismissed, analyticsLocations];
  const memo = noop.useMemo(() => {
    const obj = { title, description: stringResult1, visible, position: str, offsetY: null, onDismiss: null, renderImgComponent: null, buttonLabel: null, buttonVariant: "primary", onButtonPress: null };
    let PX_12;
    if ("top" === str) {
      PX_12 = nativeDefault.space.PX_12;
    }
    obj.offsetY = PX_12;
    obj.onDismiss = onDismiss;
    obj.renderImgComponent = function renderImgComponent() {
      return closure_1_7(closure_1_9, {});
    };
    const intl = util.intl;
    obj.buttonLabel = intl.string(_modDef4453["6NP6ic"]);
    obj.onButtonPress = function onButtonPress() {
      const obj2 = { screen: analyticsLocations.TYPING_INDICATOR, params: { analyticsLocations } };
      visible(str[11]).openUserSettings(obj2, () => {
        closure_1_1(constants.TAKE_ACTION);
      });
    };
    return obj;
  }, items1);
  const tmp3 = markAsDismissed(str[9]);
  const coachmark = visible(str[12]).useCoachmark(visible.targetRef, memo);
  return null;
};