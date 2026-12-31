// discord_app/modules/conjure/chat/native/ConjureNativeQueuedBar.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Pressables from "../../../../design/void/Pressables/native/Pressables.tsx";
import XSmallIcon from "../../../../design/components/Icon/native/redesign/generated/XSmallIcon.tsx";
import FileIcon from "../../../../design/components/Icon/native/redesign/generated/FileIcon.tsx";
import ChevronSmallDownIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallDownIcon.tsx";
import ArrowAngleLeftUpIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowAngleLeftUpIcon.tsx";
import conjureQueuedMessage from "../conjureQueuedMessage.tsx";
import ChevronSmallUpIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallUpIcon.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function ConjureNativeQueuedMultiBar(arg0) {
  ({ projectId: require, queued, currentUserId: importDefault, steerable: dependencyMap } = arg0);
  _slicedToArray = undefined;
  const tmp = closure_11();
  const tmp2 = _slicedToArray(noop.useState(true), 2);
  _slicedToArray = tmp2[1];
  const first = queued[0];
  const intl = util.intl;
  const formatToPlainStringResult = intl.formatToPlainString(_modDef4499.FcsvKd, { count: queued.length });
  const intl2 = util.intl;
  const stringResult = intl2.string(_modDef4499["+iqa8J"]);
  if (tmp2[0]) {
    const attachments = first.attachments;
    let num;
    if (attachments != null) {
      num = attachments.length;
    }
    if (num == null) {
      num = 0;
    }
    if ("" !== first.content) {
      let content = first.content;
    } else {
      const intl3 = util.intl;
      content = intl3.string(_modDef4499["07XimM"]);
    }
    const obj2 = { style: tmp.bar, testID: "conjure-queued-bar", children: null };
    const obj3 = {
      style: tmp.header,
      accessibilityRole: "button",
      accessibilityState: { expanded: false },
      accessibilityLabel: null,
      testID: "conjure-queued-bar-toggle",
      onPress: null,
      children: null,
    };
    const _HermesInternal2 = HermesInternal;
    obj3.accessibilityLabel = "" + formatToPlainStringResult + ". " + content;
    obj3.onPress = function onPress() {
      return closure_3(false);
    };
    const obj4 = { style: tmp.rowMain, children: null };
    const obj5 = { variant: "body-sm/semibold", color: "text-muted", children: formatToPlainStringResult };
    items = [
      closure_8(Text_Text.Text, obj5),
      closure_8(Text_Text.Text, {
        variant: "body-sm/normal",
        color: "text-muted",
        accessible: false,
        children: "\u00B7",
      }),
      ,
      ,
    ];
    let tmp15Result = null;
    if (null != first.in_reply_to) {
      const obj6 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
      tmp15Result = closure_8(ArrowAngleLeftUpIcon.ArrowAngleLeftUpIcon, obj6);
    }
    items[2] = tmp15Result;
    let str5 = "text-default";
    if ("" === first.content) {
      str5 = "text-muted";
    }
    const obj7 = { variant: "body-sm/normal", color: str5, lineClamp: 1, style: tmp.contentBox, children: content };
    items[3] = closure_8(Text_Text.Text, obj7);
    let tmp17Result = null;
    if (num > 0) {
      const obj8 = { style: tmp.attachmentBadge, children: null };
      const obj9 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
      const items1 = [closure_8(FileIcon.FileIcon, obj9)];
      const obj10 = { variant: "body-xs/medium", color: "text-muted", children: num };
      items1[1] = closure_8(Text_Text.Text, obj10);
      obj8.children = items1;
      tmp17Result = closure_9(closure_6, obj8);
    }
    items[4] = tmp17Result;
    obj4.children = items;
    const items2 = [closure_9(closure_6, obj4)];
    const obj11 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    items2[1] = closure_8(ChevronSmallUpIcon.ChevronSmallUpIcon, obj11);
    obj3.children = items2;
    obj2.children = closure_9(Pressables.PressableOpacity, obj3);
    return closure_8(closure_6, obj2);
  } else {
    const obj12 = { style: tmp.bar, testID: "conjure-queued-bar", children: null };
    const obj13 = {
      style: tmp.header,
      accessibilityRole: "button",
      accessibilityState: { expanded: true },
      accessibilityLabel: null,
      testID: "conjure-queued-bar-toggle",
      onPress: null,
      children: null,
    };
    const _HermesInternal = HermesInternal;
    obj13.accessibilityLabel = "" + formatToPlainStringResult + ". " + stringResult;
    obj13.onPress = function onPress() {
      return closure_3(true);
    };
    const obj14 = { style: tmp.headerText, children: null };
    const obj15 = { variant: "body-xs/semibold", color: "text-default", children: formatToPlainStringResult };
    const items3 = [
      closure_8(Text_Text.Text, obj15),
      closure_8(Text_Text.Text, {
        variant: "body-xs/normal",
        color: "text-muted",
        accessible: false,
        children: "\u00B7",
      }),
    ];
    const obj16 = {
      variant: "body-xs/normal",
      color: "text-muted",
      lineClamp: 1,
      style: tmp.subtitle,
      children: stringResult,
    };
    items3[2] = closure_8(Text_Text.Text, obj16);
    obj14.children = items3;
    const items4 = [closure_9(closure_6, obj14)];
    const obj17 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    items4[1] = closure_8(ChevronSmallDownIcon.ChevronSmallDownIcon, obj17);
    obj13.children = items4;
    const items5 = [closure_9(Pressables.PressableOpacity, obj13)];
    const obj18 = {
      style: tmp.scroller,
      nestedScrollEnabled: true,
      children: queued.map((message) => {
        const obj = {
          message,
          steerable,
          onAction: conjureQueuedMessage.queuedMessageActionHandler(closure_1_0, message, importDefault),
        };
        return React5(ConjureNativeQueuedRow, obj, message.render_id);
      }),
    };
    items5[1] = closure_8(closure_5, obj18);
    obj12.children = items5;
    return closure_9(closure_6, obj12);
  }
  let obj = { count: queued.length };
}
function ConjureNativeQueuedRow(isSingle) {
  ({ message, showQueuedPrefix } = isSingle);
  if (showQueuedPrefix === undefined) {
    showQueuedPrefix = false;
  }
  let flag = isSingle.isSingle;
  if (flag === undefined) {
    flag = false;
  }
  const onAction = isSingle.onAction;
  c1 = undefined;
  c2 = undefined;
  const tmp = closure_11();
  ({ content, attachments } = message);
  let num;
  if (attachments != null) {
    num = attachments.length;
  }
  if (num == null) {
    num = 0;
  }
  [tmp3, c1] = noop.useState(false);
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  [tmp5, c2] = noop.useState(false);
  let stringResult = content;
  const callback = noop.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.lines.length > 1), []);
  if ("" === content) {
    const intl = util.intl;
    stringResult = intl.string(_modDef4499["07XimM"]);
  }
  const intl2 = util.intl;
  const stringResult1 = intl2.string(_modDef4499.CXtLD2);
  const intl3 = util.intl;
  const tmp4 = _slicedToArray(noop.useState(false), 2);
  items = [tmp.row, ,];
  if (flag) {
    flag = tmp.rowSingle;
  }
  items[1] = flag;
  let rowExpanded = tmp3;
  if (tmp3) {
    rowExpanded = tmp.rowExpanded;
  }
  const obj = { style: items, testID: "conjure-queued-row", children: null };
  items[2] = rowExpanded;
  const items1 = [tmp.rowMain];
  let rowMainExpanded = tmp3;
  if (tmp3) {
    rowMainExpanded = tmp.rowMainExpanded;
  }
  const obj2 = {
    style: items1,
    disabled: !tmp3,
    accessibilityRole: null,
    accessibilityState: null,
    onPress: null,
    children: null,
  };
  items1[1] = rowMainExpanded;
  let str;
  if (tmp3) {
    str = "button";
  }
  obj2.accessibilityRole = str;
  let tmp18;
  if (tmp3) {
    const obj3 = { expanded: tmp3 };
    tmp18 = obj3;
  }
  obj2.accessibilityState = tmp18;
  let fn;
  if (tmp3) {
    fn = () => _undefined((arg0) => !arg0);
  }
  obj2.onPress = fn;
  let tmp16Result = null;
  if (showQueuedPrefix) {
    const obj4 = { children: null };
    const obj5 = { variant: "body-sm/semibold", color: "text-muted", children: null };
    const intl4 = util.intl;
    obj5.children = intl4.string(_modDef4499["8gvVyp"]);
    const items2 = [
      React5(Text_Text.Text, obj5),
      React5(Text_Text.Text, { variant: "body-sm/normal", color: "text-muted", accessible: false, children: "\u00B7" }),
    ];
    obj4.children = items2;
    tmp16Result = React6(refs, obj4);
  }
  const items3 = [tmp16Result, , ,];
  let tmp23Result = null;
  if (null != message.in_reply_to) {
    let metaIconExpanded;
    if (tmp3) {
      metaIconExpanded = tmp.metaIconExpanded;
    }
    const obj6 = { style: metaIconExpanded, children: null };
    const obj7 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    obj6.children = React5(ArrowAngleLeftUpIcon.ArrowAngleLeftUpIcon, obj7);
    tmp23Result = React5(timestampProducer, obj6);
  }
  items3[1] = tmp23Result;
  if ("" === content) {
    const obj8 = {
      variant: "body-sm/normal",
      color: "text-muted",
      lineClamp: 1,
      style: tmp.contentBox,
      children: null,
    };
    const intl5 = util.intl;
    obj8.children = intl5.string(_modDef4499["07XimM"]);
    let tmp16Result4 = React5(Text_Text.Text, obj8);
    let tmp27 = React5;
  } else {
    const obj9 = { style: tmp.contentBox, children: null };
    tmp27 = React5;
    const obj10 = {
      style: tmp.measure,
      pointerEvents: "none",
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj11 = { variant: "body-sm/normal", color: "text-default", onTextLayout: callback, children: content };
    obj10.children = React5(Text_Text.Text, obj11);
    const items4 = [React5(timestampProducer, obj10)];
    const obj12 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: content };
    items4[1] = tmp27(Text_Text.Text, obj12);
    obj9.children = items4;
    tmp16Result4 = React6(timestampProducer, obj9);
  }
  items3[2] = tmp16Result4;
  let tmp16Result5 = null;
  if (num > 0) {
    const obj13 = { style: tmp.attachmentBadge, children: null };
    const obj14 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    const items5 = [tmp27(FileIcon.FileIcon, obj14)];
    const obj15 = { variant: "body-xs/medium", color: "text-muted", children: num };
    items5[1] = tmp27(Text_Text.Text, obj15);
    obj13.children = items5;
    tmp16Result5 = React6(timestampProducer, obj13);
  }
  items3[3] = tmp16Result5;
  obj2.children = items3;
  const items6 = [React6(Pressables.PressableOpacity, obj2)];
  let tmp16Result6 = null;
  if (null != onAction) {
    const obj16 = { style: tmp.actions, children: null };
    let tmp27Result = null;
    if (isSingle.steerable) {
      const obj17 = {
        style: tmp.sendNowButton,
        hitSlop: 8,
        accessibilityRole: "button",
        accessibilityLabel: null,
        testID: "conjure-queued-row-steer",
        onPress: null,
        children: null,
      };
      const intl6 = util.intl;
      const obj18 = { action: stringResult1, message: stringResult };
      obj17.accessibilityLabel = intl6.formatToPlainString(_modDef4499["/te74h"], obj18);
      obj17.onPress = function onPress() {
        return onAction("steer");
      };
      const obj19 = { variant: "body-xs/medium", color: "text-default", children: stringResult1 };
      obj17.children = tmp27(Text_Text.Text, obj19);
      tmp27Result = tmp27(Pressables.PressableOpacity, obj17);
    }
    const items7 = [tmp27Result];
    const obj20 = {
      style: tmp.removeButton,
      hitSlop: 8,
      accessibilityRole: "button",
      accessibilityLabel: null,
      testID: "conjure-queued-row-remove",
      onPress: null,
      children: null,
    };
    const intl7 = util.intl;
    const obj21 = { action: stringResult2, message: stringResult };
    obj20.accessibilityLabel = intl7.formatToPlainString(_modDef4499["/te74h"], obj21);
    obj20.onPress = function onPress() {
      return onAction("cancel");
    };
    const obj22 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    obj20.children = tmp27(XSmallIcon.XSmallIcon, obj22);
    items7[1] = tmp27(Pressables.PressableOpacity, obj20);
    obj16.children = items7;
    tmp16Result6 = React6(timestampProducer, obj16);
  }
  items6[1] = tmp16Result6;
  obj.children = items6;
  return React6(timestampProducer, obj);
}
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  bar: {
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_MUTED,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  },
  header: null,
  headerText: null,
  subtitle: null,
  scroller: null,
  row: null,
  rowSingle: null,
  rowExpanded: null,
  rowMain: null,
  rowMainExpanded: null,
  metaIconExpanded: null,
  contentBox: null,
  measure: null,
  attachmentBadge: null,
  actions: null,
  sendNowButton: null,
  removeButton: null,
};
let obj3 = {
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_MUTED,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.header = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
};
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
};
obj2.headerText = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj2.subtitle = { flex: 1 };
obj2.scroller = { maxHeight: 168 };
let obj5 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj2.row = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.rowSingle = { borderTopWidth: 0 };
obj2.rowExpanded = { alignItems: "flex-start" };
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.rowMain = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj2.rowMainExpanded = { alignItems: "flex-start" };
let obj7 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj2.metaIconExpanded = { marginTop: nativeDefault.space.PX_4 };
obj2.contentBox = { flex: 1, minWidth: 0 };
obj2.measure = { position: "absolute", left: 0, right: 0, opacity: 0 };
let obj8 = { marginTop: nativeDefault.space.PX_4 };
obj2.attachmentBadge = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.actions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.sendNowButton = {
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
};
let size = {
  alignItems: "center",
  justifyContent: "center",
  width: nativeDefault.space.PX_24,
  height: nativeDefault.space.PX_24,
  borderRadius: nativeDefault.radii.round,
};
obj2.removeButton = size;
let closure_11 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeQueuedBar.tsx");

export default function ConjureNativeQueuedBar(arg0) {
  ({ projectId, queued } = arg0);
  const tmp = closure_11();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const conjureQueuedSteerable = conjureQueuedMessage.useConjureQueuedSteerable(projectId);
  const announceQueuedMessages = conjureQueuedMessage.useAnnounceQueuedMessages(queued);
  if (0 === queued.length) {
    return null;
  } else if (1 === queued.length) {
    const first = queued[0];
    const obj4 = { style: tmp.bar, testID: "conjure-queued-bar", children: null };
    const obj5 = {
      message: first,
      steerable: conjureQueuedSteerable,
      showQueuedPrefix: true,
      isSingle: true,
      onAction: conjureQueuedMessage.queuedMessageActionHandler(projectId, first, stateFromStores),
    };
    obj4.children = React5(ConjureNativeQueuedRow, obj5);
    return React5(timestampProducer, obj4);
  } else {
    const obj6 = { projectId, queued, currentUserId: stateFromStores, steerable: conjureQueuedSteerable };
    return React5(ConjureNativeQueuedMultiBar, obj6);
  }
}
