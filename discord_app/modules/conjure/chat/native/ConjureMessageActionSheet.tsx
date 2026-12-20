// discord_app/modules/conjure/chat/native/ConjureMessageActionSheet.tsx
import util from "../../../../intl/index.native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import CopyIcon from "../../../../design/components/Icon/native/redesign/generated/CopyIcon.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import conjureDeepLinks from "../conjureDeepLinks.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function ConjureMessageActionSheet(content) {
  content = content.content;
  const userId = content.userId;
  const onReply = content.onReply;
  const onQueuedAction = content.onQueuedAction;
  const onRestoreVersion = content.onRestoreVersion;
  const onViewTrace = content.onViewTrace;
  items = [onReply];
  const items1 = [content];
  const callback = onQueuedAction.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet(c7);
    if (onReply != null) {
      onReply();
    }
  }, items);
  const items2 = [userId];
  const callback1 = onQueuedAction.useCallback(() => {
    const obj = ClipboardUtils;
    obj.copy(conjureDeepLinks.stripConjureDeepLinks(content));
    ActionSheetActionCreatorsDefault.hideActionSheet(c7);
    const obj5 = { text: null, icon: null };
    const intl = util.intl;
    obj5.text = intl.string(util.t.mGZ66D);
    obj5.icon = CopyIcon.CopyIcon;
    ToastActionCreatorsDefault.open("CONJURE_MESSAGE_COPIED", obj5);
  }, items1);
  const items3 = [onRestoreVersion];
  const callback2 = onQueuedAction.useCallback(() => {
    if (null != userId) {
      const obj = { userId: tmp };
      showUserProfileActionSheetDefault(obj);
    }
  }, items2);
  const items4 = [onViewTrace];
  const callback3 = onQueuedAction.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet(c7);
    if (onRestoreVersion != null) {
      onRestoreVersion();
    }
  }, items3);
  const callback4 = onQueuedAction.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet(c7);
    if (onViewTrace != null) {
      onViewTrace();
    }
  }, items4);
  let tmp9Result = null;
  if (null != onQueuedAction) {
    let obj = { children: null };
    let obj2 = { label: null, icon: null, onPress: null };
    let intl = tmp7(tmp8[7]).intl;
    obj2.label = intl.string(userId(tmp8[11]).CXtLD2);
    let obj3 = { IconComponent: tmp7(tmp8[12]).DoubleChevronSmallRightIcon };
    obj2.icon = tmp6(tmp7(tmp8[10]).ActionSheetRow.Icon, obj3);
    obj2.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(c7);
      if (onQueuedAction != null) {
        tmp2("steer");
      }
    };
    const items5 = [tmp6(tmp7(tmp8[10]).ActionSheetRow, obj2)];
    const obj4 = { label: null, icon: null, onPress: null };
    const intl2 = tmp7(tmp8[7]).intl;
    obj4.label = intl2.string(userId(tmp8[11]).urZwpN);
    let obj5 = { IconComponent: tmp7(tmp8[13]).XSmallIcon };
    obj4.icon = tmp6(tmp7(tmp8[10]).ActionSheetRow.Icon, obj5);
    obj4.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(c7);
      if (onQueuedAction != null) {
        tmp2("cancel");
      }
    };
    items5[1] = tmp6(tmp7(tmp8[10]).ActionSheetRow, obj4);
    obj.children = items5;
    tmp9Result = closure_6(onViewTrace, obj);
  }
  const items6 = [tmp9Result, , , , ,];
  let tmp6Result = null;
  if (null != onReply) {
    const obj6 = { label: null, icon: null, onPress: null };
    const intl3 = tmp7(tmp8[7]).intl;
    obj6.label = intl3.string(tmp7(tmp8[7]).t["5IEsGx"]);
    const obj7 = { IconComponent: tmp7(tmp8[14]).ArrowAngleLeftUpIcon };
    obj6.icon = tmp6(tmp7(tmp8[10]).ActionSheetRow.Icon, obj7);
    obj6.onPress = callback;
    tmp6Result = tmp6(tmp7(tmp8[10]).ActionSheetRow, obj6);
  }
  items6[1] = tmp6Result;
  let tmp6Result5 = null;
  if ("" !== content) {
    const obj8 = { label: null, icon: null, onPress: null };
    const intl6 = tmp7(tmp8[7]).intl;
    obj8.label = intl6.string(tmp7(tmp8[7]).t.JrGD7E);
    const obj9 = { IconComponent: tmp7(tmp8[8]).CopyIcon };
    obj8.icon = tmp6(tmp7(tmp8[10]).ActionSheetRow.Icon, obj9);
    obj8.onPress = callback1;
    tmp6Result5 = tmp6(tmp7(tmp8[10]).ActionSheetRow, obj8);
  }
  items6[2] = tmp6Result5;
  let tmp6Result6 = null;
  if (null != userId) {
    const obj10 = { label: null, icon: null, onPress: null };
    const intl4 = tmp7(tmp8[7]).intl;
    obj10.label = intl4.string(tmp7(tmp8[7]).t.iXAna6);
    const obj11 = { IconComponent: tmp7(tmp8[15]).UserIcon };
    obj10.icon = tmp6(tmp7(tmp8[10]).ActionSheetRow.Icon, obj11);
    obj10.onPress = callback2;
    tmp6Result6 = tmp6(tmp7(tmp8[10]).ActionSheetRow, obj10);
  }
  items6[3] = tmp6Result6;
  let tmp6Result7 = null;
  if (null != onRestoreVersion) {
    const obj12 = { label: null, icon: null, onPress: null };
    const intl5 = tmp7(tmp8[7]).intl;
    obj12.label = intl5.string(userId(tmp8[11]).H8Jfhu);
    const obj13 = { IconComponent: tmp7(tmp8[16]).UndoIcon };
    obj12.icon = tmp6(tmp7(tmp8[10]).ActionSheetRow.Icon, obj13);
    obj12.onPress = callback3;
    tmp6Result7 = tmp6(tmp7(tmp8[10]).ActionSheetRow, obj12);
  }
  items6[4] = tmp6Result7;
  let tmp6Result8 = null;
  if (null != onViewTrace) {
    const obj14 = { label: "View Trace", icon: null, onPress: null };
    const obj15 = { IconComponent: tmp7(tmp8[17]).BugIcon };
    obj14.icon = tmp6(tmp7(tmp8[10]).ActionSheetRow.Icon, obj15);
    obj14.onPress = callback4;
    tmp6Result8 = tmp6(tmp7(tmp8[10]).ActionSheetRow, obj14);
  }
  items6[5] = tmp6Result8;
  return onRestoreVersion(content(onReply[9]).ActionSheet, {
    children: closure_6(content(onReply[10]).ActionSheetRow.Group, { hasIcons: true, children: items6 }),
  });
}
const jsxProd = fn(21);
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let c7 = "conjure-message-actions";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMessageActionSheet.tsx");

export const CONJURE_MESSAGE_SHEET_KEY = "conjure-message-actions";
export function openMessageAuthorProfile(id) {
  showUserProfileActionSheetDefault({ userId: id });
}
export function showConjureMessageActions(arg0) {
  const obj2 = { content: null, key: null };
  const merged = Object.assign(arg0);
  obj2.content = React4(ConjureMessageActionSheet, {});
  obj2.key = key;
  ActionSheetActionCreators.showActionSheet(obj2);
}
