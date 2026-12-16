// discord_app/modules/conjure/settings/native/ConjureDatabaseTab.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import TableRow from "../../../../design/components/TableRow/native/TableRow.native.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import useConjureDatabaseLastBackupsDefault from "../useConjureDatabaseLastBackups.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function databaseSubLabel(children, relative) {
  let tmp = children;
  if (null != relative) {
    const obj = { spacing: nativeDefault.space.PX_4, children: null };
    const obj2 = { variant: "body-sm/normal", color: "text-subtle", children };
    items = [React3(Text_Text.Text, obj2)];
    const obj3 = { variant: "body-xs/normal", color: "text-muted", children: null };
    const intl = util.intl;
    const obj4 = { time: relative.relative };
    obj3.children = intl.formatToPlainString(_modDef4451.YQtn5L, obj4);
    items[1] = React3(Text_Text.Text, obj3);
    obj.children = items;
    tmp = React4(Stack_Stack.Stack, obj);
  }
  return tmp;
}
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureDatabaseTab.tsx");

export default function ConjureDatabaseTab(projectId) {
  ({ hasPreview, isLive, hasConnectedApps, onManageBackups, onOpenConnectedApps } = projectId);
  const tmp3 = useConjureDatabaseLastBackupsDefault(projectId.projectId, hasPreview, isLive);
  const obj = { spacing: nativeDefault.space.PX_16, children: null };
  const intl = util.intl;
  const tmp7 = _modDef4451;
  items = [
    React3(Text_Text.Text, {
      variant: "body-sm/normal",
      color: "text-subtle",
      children: intl.string(hasPreview ? tmp7.rOjt5M : tmp7.wRcCY8),
    }),
    ,
    ,
  ];
  const obj3 = { label: null, subLabel: null };
  const intl2 = util.intl;
  const string = intl2.string;
  const tmpResult = _modDef4451;
  if (hasPreview) {
    obj3.label = string(tmpResult.cjJdqL);
    const intl4 = util.intl;
    const stringResult = intl4.string(_modDef4451.NBIzSZ);
    const preview = tmp3.preview;
    let tmp4Result = stringResult;
    if (null != preview) {
      const obj4 = { spacing: nativeDefault.space.PX_4, children: null };
      const obj5 = { variant: "body-sm/normal", color: "text-subtle", children: stringResult };
      const items1 = [React3(Text_Text.Text, obj5)];
      const obj6 = { variant: "body-xs/normal", color: "text-muted", children: null };
      const intl11 = util.intl;
      const obj7 = { time: preview.relative };
      obj6.children = intl11.formatToPlainString(_modDef4451.YQtn5L, obj7);
      items1[1] = React3(Text_Text.Text, obj6);
      obj4.children = items1;
      tmp4Result = React4(Stack_Stack.Stack, obj4);
    }
    obj3.subLabel = tmp4Result;
    let tmp9 = databaseSubLabel;
    let tmp13 = obj3;
  } else {
    obj3.label = string(tmpResult.h3WBgO);
    tmp9 = databaseSubLabel;
    const intl3 = util.intl;
    const stringResult1 = intl3.string(_modDef4451.sk1otB);
    const live = tmp3.live;
    let tmp4Result2 = stringResult1;
    if (null != live) {
      const obj8 = { spacing: nativeDefault.space.PX_4, children: null };
      const obj9 = { variant: "body-sm/normal", color: "text-subtle", children: stringResult1 };
      const items2 = [React3(Text_Text.Text, obj9)];
      const obj10 = { variant: "body-xs/normal", color: "text-muted", children: null };
      const intl10 = util.intl;
      const obj11 = { time: live.relative };
      obj10.children = intl10.formatToPlainString(_modDef4451.YQtn5L, obj11);
      items2[1] = React3(Text_Text.Text, obj10);
      obj8.children = items2;
      tmp4Result2 = React4(Stack_Stack.Stack, obj8);
    }
    obj3.subLabel = tmp4Result2;
    tmp13 = obj3;
  }
  const items3 = [React3(TableRow.TableRow, tmp13)];
  let tmp6Result = null;
  if (hasPreview) {
    tmp6Result = null;
    if (isLive) {
      const obj12 = { label: null, subLabel: null };
      const intl5 = util.intl;
      obj12.label = intl5.string(_modDef4451.yLsAhA);
      const intl6 = util.intl;
      obj12.subLabel = tmp9(intl6.string(_modDef4451.zhnA45), tmp3.live);
      tmp6Result = React3(TableRow.TableRow, obj12);
    }
  }
  items3[1] = tmp6Result;
  items[1] = React4(TableRowGroup.TableRowGroup, { hasIcons: false, children: items3 });
  let tmp6Result4 = null;
  if (hasConnectedApps) {
    const obj13 = { variant: "body-sm/normal", color: "text-muted", children: null };
    const intl7 = util.intl;
    obj13.children = intl7.string(_modDef4451.ktShzF);
    tmp6Result4 = React3(Text_Text.Text, obj13);
  }
  items[2] = tmp6Result4;
  const obj14 = { spacing: nativeDefault.space.PX_8, children: null };
  let tmp6Result5 = null;
  if (null != onManageBackups) {
    const obj15 = { size: "sm", variant: "secondary", text: null, onPress: null };
    const intl8 = util.intl;
    obj15.text = intl8.string(_modDef4451.DwC4Rm);
    obj15.onPress = onManageBackups;
    tmp6Result5 = React3(components_Button_Button.Button, obj15);
  }
  const items4 = [tmp6Result5];
  let tmp6Result6 = null;
  if (hasConnectedApps) {
    tmp6Result6 = null;
    if (null != onOpenConnectedApps) {
      const obj16 = { size: "sm", variant: "secondary", text: null, onPress: null };
      const intl9 = util.intl;
      obj16.text = intl9.string(_modDef4451.ApimDg);
      obj16.onPress = onOpenConnectedApps;
      tmp6Result6 = React3(components_Button_Button.Button, obj16);
    }
  }
  items4[1] = tmp6Result6;
  obj14.children = items4;
  items[3] = React4(Stack_Stack.Stack, obj14);
  obj.children = items;
  return React4(Stack_Stack.Stack, obj);
}
