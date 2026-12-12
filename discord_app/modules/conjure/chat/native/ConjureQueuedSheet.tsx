// discord_app/modules/conjure/chat/native/ConjureQueuedSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import conjureQueuedMessage from "../conjureQueuedMessage.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function ConjureQueuedRow(arg0) {
  ({ content, onAction } = arg0);
  c0 = undefined;
  c1 = undefined;
  ({ divided, steerable } = arg0);
  const tmp = closure_11();
  [tmp3, c0] = noop.useState(false);
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  [tmp5, c1] = noop.useState(false);
  const item = tmp.item;
  const callback = noop.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.lines.length > 3), []);
  if (divided) {
    items = [item, tmp.divider];
    let tmp7 = items;
  } else {
    tmp7 = item;
  }
  let tmp9Result = null;
  if (null != onAction) {
    let stringResult = content;
    if ("" === content) {
      const intl = util.intl;
      stringResult = intl.string(_modDef4381["07XimM"]);
    }
    const obj = { message: stringResult, steerable, onAction };
    tmp9Result = React5(ConjureQueuedRowActions, obj);
  }
  if ("" === content) {
    const obj2 = { style: tmp7, children: null };
    const obj3 = { variant: "body-sm/normal", color: "text-muted", children: null };
    const intl3 = util.intl;
    obj3.children = intl3.string(_modDef4381["07XimM"]);
    const items1 = [React5(Text_Text.Text, obj3), tmp9Result];
    obj2.children = items1;
    let obj4 = obj2;
  } else {
    obj4 = { style: tmp7, children: null };
    const obj5 = { style: tmp.content, children: null };
    const obj6 = {
      variant: "body-sm/normal",
      color: "text-default",
      style: tmp.measure,
      onTextLayout: callback,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: content,
    };
    const items2 = [React5(Text_Text.Text, obj6)];
    const obj7 = { variant: "body-sm/normal", color: "text-default", lineClamp: 3, children: content };
    items2[1] = React5(Text_Text.Text, obj7);
    obj5.children = items2;
    const items3 = [React6(timestampProducer, obj5), ,];
    if (!tmp5) {
      items3[1] = null;
      items3[2] = tmp9Result;
      obj4.children = items3;
    } else {
      const intl2 = util.intl;
      const obj8 = { variant: "tertiary", size: "sm", text: null, onPress: null };
      obj8.text = intl2.string(tmp3 ? obj8.nEMoeN : obj8["W+la29"]);
      obj8.onPress = function onPress() {
        return _undefined((arg0) => !arg0);
      };
      React5(components_Button_Button.Button, obj8);
      const tmp19 = tmp3 ? obj8.nEMoeN : obj8["W+la29"];
    }
  }
  return React6(timestampProducer, obj4);
}
function ConjureQueuedRowActions(steerable) {
  ({ message, onAction: require } = steerable);
  const intl = util.intl;
  const stringResult = intl.string(_modDef4381.CXtLD2);
  const intl2 = util.intl;
  const stringResult1 = intl2.string(_modDef4381.urZwpN);
  const obj = { style: closure_11().actions, children: null };
  let tmp9 = null;
  if (steerable.steerable) {
    const obj2 = { variant: "secondary", size: "sm", text: stringResult, accessibilityLabel: null, onPress: null };
    const intl3 = util.intl;
    const obj3 = { action: stringResult, message };
    obj2.accessibilityLabel = intl3.formatToPlainString(_modDef4381["/te74h"], obj3);
    obj2.onPress = function onPress() {
      return require("steer");
    };
    tmp9 = React5(components_Button_Button.Button, obj2);
  }
  items = [tmp9];
  const obj4 = { variant: "tertiary", size: "sm", text: stringResult1, accessibilityLabel: null, onPress: null };
  const intl4 = util.intl;
  obj4.accessibilityLabel = intl4.formatToPlainString(_modDef4381["/te74h"], { action: stringResult1, message });
  obj4.onPress = function onPress() {
    return require("cancel");
  };
  items[1] = React5(components_Button_Button.Button, obj4);
  obj.children = items;
  return React6(timestampProducer, obj);
}
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const ConjureQueuedSheet = "ConjureQueuedSheet";
const createStyles = fn(5244);
let obj2 = {
  scroller: { maxHeight: 360 },
  item: { alignItems: "flex-start", gap: nativeDefault.space.PX_4, paddingVertical: nativeDefault.space.PX_8 },
  divider: null,
  content: null,
  actions: null,
  measure: null,
};
let obj3 = { alignItems: "flex-start", gap: nativeDefault.space.PX_4, paddingVertical: nativeDefault.space.PX_8 };
obj2.divider = { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.content = { alignSelf: "stretch" };
let obj4 = { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.actions = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
obj2.measure = { position: "absolute", left: 0, right: 0, opacity: 0 };
let closure_11 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureQueuedSheet.tsx");

export default function ConjureQueuedSheet(projectId) {
  projectId = projectId.projectId;
  const tmp = closure_11();
  const conjureQueuedMessages = projectId(19264).useConjureQueuedMessages(projectId);
  let obj = projectId(19264);
  items = [UserStore];
  importDefault = projectId(504).useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const obj2 = projectId(504);
  dependencyMap = projectId(19264).useConjureQueuedSteerable(projectId);
  closure_3 = tmp4;
  const items1 = [0 === conjureQueuedMessages.length];
  const effect = noop.useEffect(() => {
    if (closure_3) {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjureQueuedSheet);
    }
  }, items1);
  let tmp6 = null;
  if (0 !== conjureQueuedMessages.length) {
    const obj4 = { header: null, children: null };
    const obj5 = { title: null };
    const intl = tmp2(1113).intl;
    obj5.title = intl.string(_modDef4381.hzgPbZ);
    obj4.header = closure_8(tmp2(7652).BottomSheetTitleHeader, obj5);
    const obj6 = {
      style: tmp.scroller,
      nestedScrollEnabled: true,
      children: conjureQueuedMessages.map((content, index) => {
        const obj = {
          content: content.content,
          divided: index > 0,
          steerable,
          onAction: conjureQueuedMessage.queuedMessageActionHandler(projectId, content, closure_1),
        };
        return React5(ConjureQueuedRow, obj, content.render_id);
      }),
    };
    obj4.children = closure_8(closure_5, obj6);
    tmp6 = closure_8(tmp2(7709).ActionSheet, obj4);
  }
  return tmp6;
}
export const CONJURE_QUEUED_SHEET_KEY = "ConjureQueuedSheet";
