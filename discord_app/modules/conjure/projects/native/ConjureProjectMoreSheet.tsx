// discord_app/modules/conjure/projects/native/ConjureProjectMoreSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import ConjureProjectIconDefault from "ConjureProjectIcon.tsx";
import useConjureProjectPeople from "../useConjureProjectPeople.tsx";
import openConjureShareSheetDefault from "../../share/native/openConjureShareSheet.tsx";
import conjureHomeProjectState from "../../home/conjureHomeProjectState.tsx";
import showConjureMoveProjectSheetDefault from "../../server_share/native/showConjureMoveProjectSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const util = obj(1114);
const _modDef4499 = UjN3eF(4499);
const UserUtils = obj(5599);
require = fn;
function MoreHeader(project) {
  project = project.project;
  const tmp = closure_9();
  let obj = require;
  let name = dependencyMap;
  const conjureProjectPeople = useConjureProjectPeople.useConjureProjectPeople(project);
  ({ creator, originalCreator } = conjureProjectPeople);
  const result = conjureHomeProjectState.conjureProjectActivityTimeLabel(project, "full");
  const obj4 = { style: tmp.header, children: null };
  let UjN3eF = importDefault;
  items = [timestampProducer(ConjureProjectIconDefault, { project, size: "card" })];
  const obj5 = { style: tmp.titles, children: null };
  const items1 = [
    timestampProducer(Text_Text.Text, {
      variant: "heading-lg/semibold",
      accessibilityRole: "header",
      children: project.name,
    }),
  ];
  let tmp5Result = null != result || null != creator;
  if (tmp5Result) {
    const obj7 = { style: tmp.details, children: null };
    let tmp7Result = null != result;
    if (tmp7Result) {
      const obj8 = { variant: "body-sm/normal", color: "text-subtle", children: null };
      const intl = util.intl;
      const obj9 = { time: result };
      obj8.children = intl.formatToPlainString(_modDef4499.VeeFz6, obj9);
      tmp7Result = timestampProducer(Text_Text.Text, obj8);
    }
    const items2 = [tmp7Result, ,];
    let tmp7Result3 = null != result && null != creator;
    if (tmp7Result3) {
      const obj10 = { style: tmp.dot };
      tmp7Result3 = timestampProducer(View, obj10);
    }
    items2[1] = tmp7Result3;
    if (null == creator) {
      items2[2] = tmp11;
      obj7.children = items2;
      tmp5Result = metroImportDefault(View, obj7);
    } else {
      const obj11 = {
        variant: "body-sm/normal",
        color: "text-subtle",
        lineClamp: 1,
        style: tmp.author,
        children: null,
      };
      if (null != originalCreator) {
        const intl3 = util.intl;
        UjN3eF = _modDef4499.UjN3eF;
        const obj12 = { name: UserUtils.getName(creator), originalName: null };
        obj = UserUtils;
        name = obj.getName(originalCreator);
        obj12.originalName = name;
        let formatToPlainStringResult = intl3.formatToPlainString(UjN3eF, obj12);
        const objResult = UserUtils;
      } else {
        const intl2 = util.intl;
        const obj13 = { name: UserUtils.getName(creator) };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4499.ThorDA, obj13);
        const objResult2 = UserUtils;
      }
      obj11.children = formatToPlainStringResult;
      timestampProducer(Text_Text.Text, obj11);
    }
  }
  items1[1] = tmp5Result;
  obj5.children = items1;
  items[1] = metroImportDefault(View, obj5);
  obj4.children = items;
  return metroImportDefault(View, obj4);
}
function MoreRow(row) {
  row = row.row;
  if ("switch" === row.kind) {
    const obj2 = { label: row.label, icon: null, value: null, onValueChange: null };
    const obj4 = { IconComponent: row.IconComponent };
    obj2.icon = closure_6(row(7035).TableRowIcon, obj4);
    ({ value: obj3.value, onValueChange: obj3.onValueChange } = row);
    return closure_6(row(7880).TableSwitchRow, obj2);
  } else {
    let str = "default";
    if (true === row.destructive) {
      str = "danger";
    }
    const obj = { label: row.label, variant: str, icon: null, onPress: null };
    const obj7 = { IconComponent: row.IconComponent, variant: str };
    obj.icon = closure_6(row(7035).TableRowIcon, obj7);
    obj.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjureProjectMoreSheet);
      row.onPress();
    };
    return closure_6(row(7023).TableRow, obj);
  }
}
const View = fn(17).View;
const ConjureProjectStore = fn(5552);
({ canPublishProject: closure_4, canRemixProject: hasOwnProperty } = ConjureProjectStore);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const ConjureProjectMoreSheet = "ConjureProjectMoreSheet";
const createStyles = fn(5398);
let obj2 = { header: { gap: nativeDefault.space.PX_16 }, titles: null, details: null, author: null, dot: null };
let obj3 = { gap: nativeDefault.space.PX_16 };
obj2.titles = { gap: nativeDefault.space.PX_4 };
let obj4 = { gap: nativeDefault.space.PX_4 };
obj2.details = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.author = { flexShrink: 1 };
let size = {
  width: 4,
  height: 4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.dot = size;
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectMoreSheet.tsx");

export default function ConjureProjectMoreSheet(arg0) {
  ({ guildId: require, onMakeCopy } = arg0);
  const merged = Object.assign(arg0, Object.assign({ guildId: 0, onMakeCopy: 0 }));
  const project = merged.project;
  const id = project.id;
  const isConjureProjectMuted = require("conjureProjectMute").useIsConjureProjectMuted(id);
  const obj = require("conjureProjectMute");
  const tmp6 = onMakeCopy(merged[19])(id);
  const conjureAdminUnpublishLookup = require("conjureAdminUnpublish").useConjureAdminUnpublishLookup(id);
  const obj2 = require("conjureAdminUnpublish");
  const conjureRemoveTarget = require("conjureRemoveApp").useConjureRemoveTarget(id);
  const obj3 = require("conjureRemoveApp");
  const obj5 = {};
  const merged1 = Object.assign(merged);
  obj5.muted = isConjureProjectMuted;
  obj5.removeTarget = conjureRemoveTarget;
  let fn;
  if (onMakeCopy(merged[18])(id).canShare) {
    fn = () => openConjureShareSheetDefault({ projectId: id });
  }
  obj5.onShare = fn;
  let tmp10;
  if (closure_5(project)) {
    tmp10 = onMakeCopy;
  }
  obj5.onMakeCopy = tmp10;
  obj5.onMove = function onMove() {
    return showConjureMoveProjectSheetDefault({ projectId: id, onMakeCopy });
  };
  let fn2;
  if (closure_4(project)) {
    if (!tmp6) {
      fn2 = () => ConjureSettingsSheet.openConjureProjectSettings(id, closure_1_0, merged.openChat);
    }
  }
  obj5.onOpenSettings = fn2;
  const result = require("conjureProjectMoreSections").conjureProjectMoreSections(obj5);
  const obj6 = { dismissAccessibilityLabel: null, children: null };
  const intl = require("util").intl;
  obj6.dismissAccessibilityLabel = intl.string(onMakeCopy(merged[12]).OsD9T0);
  items = [
    closure_6(MoreHeader, { project }),
    result.map((rows) => {
      rows = rows.rows;
      ({ key, title } = rows);
      return closure_1_6(
        require("TableRowGroup").TableRowGroup,
        { title, hasIcons: true, children: rows.map((row) => closure_1_6(closure_1_11, { row }, row.key)) },
        key,
      );
    }),
  ];
  obj6.children = items;
  return closure_7(require("ActionSheet").ActionSheet, obj6);
}
export const CONJURE_PROJECT_MORE_SHEET_KEY = "ConjureProjectMoreSheet";
