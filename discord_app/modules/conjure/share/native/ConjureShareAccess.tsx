// discord_app/modules/conjure/share/native/ConjureShareAccess.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../../_runtime/02127_asyncRequireImpl.js";
import _modDef4454 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ToastUtils from "../../../toast/native/ToastUtils.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import showShareActionSheet from "../../../action_sheet/native/showShareActionSheet.tsx";
import ConjureSharingModeSheet from "ConjureSharingModeSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function PublicLinkRows(link) {
  link = link.link;
  const disabled = link.disabled;
  items = [link];
  const items1 = [link];
  const callback = noop.useCallback(() => {
    ClipboardUtils.copy(link);
    ToastUtils.presentLinkCopied();
  }, items);
  const callback1 = noop.useCallback(() => {
    showShareActionSheet.showShareActionSheet({ url: link }, "ConjureShareAccess");
  }, items1);
  let obj = { description: null, hasIcons: true, children: null };
  const intl = link(1114).intl;
  obj.description = intl.string(_modDef4454.KLSEDd);
  const obj2 = {
    icon: closure_5(link(6954).TableRowIcon, { IconComponent: link(6051).LinkIcon }),
    label: null,
    subLabel: null,
    subLabelLineClamp: 1,
    disabled: null,
    onPress: null,
  };
  const intl2 = link(1114).intl;
  obj2.label = intl2.string(link(1114).t.WqhZss);
  obj2.subLabel = link;
  obj2.disabled = disabled;
  obj2.onPress = callback;
  const items2 = [closure_5(link(6942).TableRow, obj2)];
  const obj4 = { icon: null, label: null, disabled: null, onPress: null };
  const obj3 = { IconComponent: link(6051).LinkIcon };
  obj4.icon = closure_5(link(6954).TableRowIcon, { IconComponent: link(12596).ShareIcon });
  const intl3 = link(1114).intl;
  obj4.label = intl3.string(link(1114).t.RDE0Sc);
  obj4.disabled = disabled;
  obj4.onPress = callback1;
  items2[1] = closure_5(link(6942).TableRow, obj4);
  obj.children = items2;
  return closure_6(link(7033).TableRowGroup, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5315);
let obj2 = { body: { gap: nativeDefault.space.PX_16 }, notice: null, noticeText: null };
let obj3 = { gap: nativeDefault.space.PX_16 };
obj2.notice = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.noticeText = { flex: 1 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureShareAccess.tsx");

export default function ConjureShareAccess(sharing) {
  sharing = sharing.sharing;
  mode = undefined;
  changeMode = undefined;
  noop = undefined;
  const tmp = closure_7();
  ({ isOwner, mode } = sharing);
  const options = sharing.options;
  ({ changing, loadFailed, changeMode } = sharing);
  const tmp4 = options(changeMode[5])(sharing.project, sharing);
  const found = options.find((value) => value.value === mode);
  noop = noop.useRef(changeMode);
  items = [changeMode];
  const effect = noop.useEffect(() => {
    closure_3.current = changeMode;
  }, items);
  const items1 = [options, mode];
  const canChange = sharing.canChange;
  let tmp8 = !canChange;
  const callback = noop.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.openLazy(
      asyncRequireImpl(12589, dependencyMap.paths),
      ConjureSharingModeSheet.CONJURE_SHARING_MODE_SHEET_KEY,
      {
        options,
        value: mode,
        onChange(AUTO_DISMISS) {
          return ref.current(AUTO_DISMISS);
        },
      },
      "stack",
    );
  }, items1);
  if (canChange) {
    tmp8 = changing;
  }
  if (!tmp8) {
    tmp8 = null == mode && !loadFailed;
    const tmp10 = null == mode && !loadFailed;
  }
  if (isOwner) {
    let tmp13;
    if ("collaborators" === mode) {
      let description;
      if (found != null) {
        description = found.description;
      }
      tmp13 = description;
    }
    let stringResult = tmp13;
  } else {
    const intl = mode(tmp3[10]).intl;
    stringResult = intl.string(tmp2(tmp3[11]).WLBlI4);
  }
  let obj = { style: tmp.body, children: null };
  const obj2 = { label: null, subLabel: null, trailing: null, arrow: null, disabled: null, onPress: null };
  const intl2 = mode(tmp3[10]).intl;
  obj2.label = intl2.string(options(changeMode[11]).SOmT0e);
  obj2.subLabel = stringResult;
  let tmp18Result;
  if (null != found) {
    const obj3 = { text: found.label };
    tmp18Result = closure_5(tmp19(tmp3[13]).TableRow.TrailingText, obj3);
  }
  obj2.trailing = tmp18Result;
  obj2.arrow = !tmp8;
  obj2.disabled = tmp8;
  obj2.onPress = callback;
  const items2 = [
    closure_5(mode(changeMode[12]).TableRowGroup, {
      hasIcons: false,
      children: closure_5(mode(changeMode[13]).TableRow, obj2),
    }),
    ,
    ,
    ,
  ];
  let tmp18Result5 = null;
  if ("public" === mode) {
    const obj5 = { link: tmp4.link, disabled: changing };
    tmp18Result5 = closure_5(PublicLinkRows, obj5);
  }
  items2[1] = tmp18Result5;
  let tmp18Result6 = null;
  if ("link" === mode) {
    const obj6 = { shareLink: tmp4, isOwner, disabled: changing };
    tmp18Result6 = closure_5(tmp2(tmp3[14]), obj6);
  }
  items2[2] = tmp18Result6;
  let tmp18Result7 = null;
  if (loadFailed) {
    tmp18Result7 = null;
    if (!changing) {
      tmp18Result7 = null;
      if ("public" !== mode) {
        const obj7 = { accessibilityRole: "alert", style: tmp.notice, children: null };
        const obj8 = { direction: "horizontal", spacing: tmp2(tmp3[4]).space.PX_8, align: "center", children: null };
        const obj9 = { style: tmp.noticeText, children: null };
        const obj10 = { variant: "body-sm/normal", color: "text-feedback-critical", children: null };
        const intl4 = tmp19(tmp3[10]).intl;
        obj10.children = intl4.string(tmp2(tmp3[11])["0e9nOP"]);
        obj9.children = closure_5(tmp19(tmp3[16]).Text, obj10);
        const items3 = [closure_5(View, obj9)];
        const obj11 = { variant: "secondary", size: "sm", text: null, onPress: null };
        const intl5 = tmp19(tmp3[10]).intl;
        obj11.text = intl5.string(tmp19(tmp3[10]).t["5911Lb"]);
        obj11.onPress = sharing.reload;
        items3[1] = closure_5(tmp19(tmp3[17]).Button, obj11);
        obj8.children = items3;
        obj7.children = closure_6(tmp19(tmp3[15]).Stack, obj8);
        tmp18Result7 = closure_5(View, obj7);
      }
    }
  }
  items2[3] = tmp18Result7;
  let tmp18Result8 = null;
  if (sharing.saveFailed) {
    const obj12 = { accessibilityRole: "alert", style: tmp.notice, children: null };
    const obj13 = { variant: "body-sm/normal", color: "text-feedback-critical", children: null };
    const intl3 = tmp19(tmp3[10]).intl;
    obj13.children = intl3.string(tmp2(tmp3[11]).wzqQPR);
    obj12.children = closure_5(tmp19(tmp3[16]).Text, obj13);
    tmp18Result8 = closure_5(View, obj12);
  }
  items2[4] = tmp18Result8;
  obj.children = items2;
  return closure_6(View, obj);
}
