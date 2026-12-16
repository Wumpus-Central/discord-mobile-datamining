// discord_app/modules/conjure/projects/native/ConjureProjectMoreSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import UserUtils from "../../../../utils/UserUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ConjureProjectIconDefault from "ConjureProjectIcon.tsx";
import openConjureShareSheetDefault from "../../share/native/openConjureShareSheet.tsx";
import conjureHomeProjectState from "../../home/conjureHomeProjectState.tsx";
import useConjureProjectPeople from "../useConjureProjectPeople.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import showConjureMoveProjectSheetDefault from "../../server_share/native/showConjureMoveProjectSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function MoreHeader(project) {
  project = project.project;
  const tmp = closure_12();
  const creator = useConjureProjectPeople.useConjureProjectPeople(project).creator;
  const result = conjureHomeProjectState.conjureProjectActivityTimeLabel(project, "full");
  const obj3 = { style: tmp.header, children: null };
  items = [React6(ConjureProjectIconDefault, { project, size: "card" })];
  const obj4 = { style: tmp.titles, children: null };
  const items1 = [
    React6(Text_Text.Text, { variant: "heading-lg/semibold", accessibilityRole: "header", children: project.name }),
  ];
  let tmp5Result = null != result || null != creator;
  if (tmp5Result) {
    const obj6 = { style: tmp.details, children: null };
    let tmp7Result = null != result;
    if (tmp7Result) {
      const obj7 = { variant: "body-sm/normal", color: "text-subtle", children: null };
      const intl = util.intl;
      const obj8 = { time: result };
      obj7.children = intl.formatToPlainString(_modDef4451.VeeFz6, obj8);
      tmp7Result = React6(Text_Text.Text, obj7);
    }
    const items2 = [tmp7Result, ,];
    let tmp7Result3 = null != result && null != creator;
    if (tmp7Result3) {
      const obj9 = { style: tmp.dot };
      tmp7Result3 = React6(View, obj9);
    }
    items2[1] = tmp7Result3;
    let tmp7Result4 = null != creator;
    if (tmp7Result4) {
      const obj10 = {
        variant: "body-sm/normal",
        color: "text-subtle",
        lineClamp: 1,
        style: tmp.author,
        children: null,
      };
      const intl2 = util.intl;
      const obj11 = { name: UserUtils.getName(creator) };
      obj10.children = intl2.formatToPlainString(_modDef4451.ThorDA, obj11);
      tmp7Result4 = React6(Text_Text.Text, obj10);
      const tmp2Result = UserUtils;
    }
    items2[2] = tmp7Result4;
    obj6.children = items2;
    tmp5Result = refs(View, obj6);
  }
  items1[1] = tmp5Result;
  obj4.children = items1;
  items[1] = refs(View, obj4);
  obj3.children = items;
  return refs(View, obj3);
}
function MoreRow(row) {
  row = row.row;
  if ("switch" === row.kind) {
    const obj2 = { label: null, subLabel: null, icon: null, value: null, disabled: null, onValueChange: null };
    ({ label: obj3.label, subLabel: obj3.subLabel } = row);
    const obj4 = { IconComponent: row.IconComponent };
    obj2.icon = closure_9(row(6939).TableRowIcon, obj4);
    ({ value: obj3.value, disabled: obj3.disabled } = row);
    obj2.onValueChange = function onValueChange(arg0) {
      let tmp = arg0;
      if (arg0) {
        tmp = true === row.closesOnEnable;
      }
      if (tmp) {
        ActionSheetActionCreatorsDefault.hideActionSheet(ConjureProjectMoreSheet);
      }
      row.onValueChange(arg0);
    };
    return closure_9(row(7782).TableSwitchRow, obj2);
  } else {
    let str = "default";
    if (true === row.destructive) {
      str = "danger";
    }
    let obj = { label: row.label, variant: str, icon: null, onPress: null };
    const obj7 = { IconComponent: row.IconComponent, variant: str };
    obj.icon = closure_9(row(6939).TableRowIcon, obj7);
    obj.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjureProjectMoreSheet);
      row.onPress();
    };
    return closure_9(row(6927).TableRow, obj);
  }
}
const View = fn(17).View;
const conjureDesignFeedbackStore = fn(19315);
({
  enterConjureDesignFeedback: closure_4,
  exitConjureDesignFeedback: hasOwnProperty,
  useConjureDesignFeedback: closure_6,
} = conjureDesignFeedbackStore);
const ConjureProjectStore = fn(5489);
({ canPublishProject: metroImportDefault, canRemixProject: closure_8 } = ConjureProjectStore);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const ConjureProjectMoreSheet = "ConjureProjectMoreSheet";
const createStyles = fn(5310);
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
let closure_12 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectMoreSheet.tsx");

export default function ConjureProjectMoreSheet(onMakeCopy) {
  ({ guildId: require, canAnnotate } = onMakeCopy);
  if (canAnnotate === undefined) {
    canAnnotate = false;
  }
  onMakeCopy = onMakeCopy.onMakeCopy;
  const merged = Object.assign(onMakeCopy, Object.assign({ guildId: 0, canAnnotate: 0, onMakeCopy: 0 }));
  const project = merged.project;
  const id = project.id;
  const isConjureProjectMuted = require("conjureProjectMute").useIsConjureProjectMuted(id);
  const obj = require("conjureProjectMute");
  const conjureControlActive = require("conjurePreviewControlLease").useConjureControlActive(id);
  const obj2 = require("conjurePreviewControlLease");
  const tmp6 = onMakeCopy;
  const tmp7 = onMakeCopy(merged[21])(id);
  const conjureAdminUnpublishLookup = require("conjureAdminUnpublish").useConjureAdminUnpublishLookup(id);
  const obj3 = require("conjureAdminUnpublish");
  const conjureRemoveTarget = require("conjureRemoveApp").useConjureRemoveTarget(id);
  const obj4 = require("conjureRemoveApp");
  const obj6 = {};
  const merged1 = Object.assign(merged);
  obj6.muted = isConjureProjectMuted;
  obj6.removeTarget = conjureRemoveTarget;
  let fn;
  if (onMakeCopy(merged[20])(id).canShare) {
    fn = () => openConjureShareSheetDefault({ projectId: id });
  }
  obj6.onShare = fn;
  let tmp11;
  if (closure_8(project)) {
    tmp11 = onMakeCopy;
  }
  obj6.onMakeCopy = tmp11;
  obj6.onMove = function onMove() {
    return showConjureMoveProjectSheetDefault({ projectId: id, onMakeCopy });
  };
  let fn2;
  if (closure_7(project)) {
    if (!tmp7) {
      fn2 = () => ConjureSettingsSheet.openConjureProjectSettings(id, closure_1_0, merged.openChat);
    }
  }
  obj6.onOpenSettings = fn2;
  let tmp12 = null;
  if (canAnnotate) {
    const obj7 = {
      active: closure_6(id).active,
      busy: conjureControlActive,
      onToggle(arg0) {
        if (arg0) {
          let tmp3 = React4(id);
        } else {
          tmp3 = hasOwnProperty(id);
        }
        return tmp3;
      },
    };
    tmp12 = obj7;
  }
  obj6.annotate = tmp12;
  const result = require("conjureProjectMoreSections").conjureProjectMoreSections(obj6);
  const obj8 = { dismissAccessibilityLabel: null, children: null };
  const intl = require("util").intl;
  obj8.dismissAccessibilityLabel = intl.string(tmp6(merged[13]).OsD9T0);
  items = [
    closure_9(MoreHeader, { project }),
    result.map((rows) => {
      rows = rows.rows;
      ({ key, title } = rows);
      return closure_1_9(
        require("TableRowGroup").TableRowGroup,
        { title, hasIcons: true, children: rows.map((row) => closure_1_9(closure_1_14, { row }, row.key)) },
        key,
      );
    }),
  ];
  obj8.children = items;
  return closure_10(require("ActionSheet").ActionSheet, obj8);
}
export const CONJURE_PROJECT_MORE_SHEET_KEY = "ConjureProjectMoreSheet";
