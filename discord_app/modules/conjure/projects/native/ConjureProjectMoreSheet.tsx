// discord_app/modules/conjure/projects/native/ConjureProjectMoreSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import pinConjureApp from "../../rail/native/pinConjureApp.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import ConjureProjectIconDefault from "ConjureProjectIcon.tsx";
import useConjureProjectPeople from "../useConjureProjectPeople.tsx";
import openConjureShareSheetDefault from "../../share/native/openConjureShareSheet.tsx";
import conjureHomeProjectState from "../../home/conjureHomeProjectState.tsx";
import showConjureMoveProjectSheetDefault from "../../server_share/native/showConjureMoveProjectSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjurePinnedAppsStore from "../../rail/ConjurePinnedAppsStore.tsx";

const require = globalThis.__r;

const util = obj(1114);
const _modDef4499 = LF5BJo(4499);
const UserUtils = obj(5599);
require = fn;
function close() {
  ActionSheetActionCreatorsDefault.hideActionSheet(ConjureProjectMoreSheet);
}
function MoreHeader(project) {
  project = project.project;
  const tmp = closure_10();
  let obj = require;
  let name = dependencyMap;
  const conjureProjectPeople = useConjureProjectPeople.useConjureProjectPeople(project);
  ({ creator, originalCreator } = conjureProjectPeople);
  const result = conjureHomeProjectState.conjureProjectActivityTimeLabel(project, "full");
  const obj4 = { style: tmp.header, children: null };
  let LF5BJo = importDefault;
  items = [metroImportDefault(ConjureProjectIconDefault, { project, size: "card" })];
  const obj5 = { style: tmp.titles, children: null };
  const items1 = [
    metroImportDefault(Text_Text.Text, {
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
      tmp7Result = metroImportDefault(Text_Text.Text, obj8);
    }
    const items2 = [tmp7Result, ,];
    let tmp7Result3 = null != result && null != creator;
    if (tmp7Result3) {
      const obj10 = { style: tmp.dot };
      tmp7Result3 = metroImportDefault(View, obj10);
    }
    items2[1] = tmp7Result3;
    if (null == creator) {
      items2[2] = tmp11;
      obj7.children = items2;
      tmp5Result = React5(View, obj7);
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
        LF5BJo = _modDef4499.LF5BJo;
        const obj12 = { name: UserUtils.getName(creator), originalName: null };
        obj = UserUtils;
        name = obj.getName(originalCreator);
        obj12.originalName = name;
        let formatToPlainStringResult = intl3.formatToPlainString(LF5BJo, obj12);
        const objResult = UserUtils;
      } else {
        const intl2 = util.intl;
        const obj13 = { name: UserUtils.getName(creator) };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4499.ThorDA, obj13);
        const objResult2 = UserUtils;
      }
      obj11.children = formatToPlainStringResult;
      metroImportDefault(Text_Text.Text, obj11);
    }
  }
  items1[1] = tmp5Result;
  obj5.children = items1;
  items[1] = React5(View, obj5);
  obj4.children = items;
  return React5(View, obj4);
}
function MoreRow(row) {
  row = row.row;
  if ("switch" === row.kind) {
    const obj2 = { label: row.label, icon: null, value: null, onValueChange: null };
    const obj4 = { IconComponent: row.IconComponent };
    obj2.icon = closure_7(row(7035).TableRowIcon, obj4);
    ({ value: obj3.value, onValueChange: obj3.onValueChange } = row);
    return closure_7(row(7880).TableSwitchRow, obj2);
  } else {
    let str = "default";
    if (true === row.destructive) {
      str = "danger";
    }
    const obj = { label: row.label, variant: str, disabled: true === row.disabled, icon: null, onPress: null };
    const obj7 = { IconComponent: row.IconComponent, variant: str };
    obj.icon = closure_7(row(7035).TableRowIcon, obj7);
    obj.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjureProjectMoreSheet);
      row.onPress();
    };
    return closure_7(row(7023).TableRow, obj);
  }
}
const View = fn(17).View;
const ConjureProjectStore = fn(5552);
({ canPublishProject: hasOwnProperty, canRemixProject: closure_6 } = ConjureProjectStore);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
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
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectMoreSheet.tsx");

export default function ConjureProjectMoreSheet(presence) {
  ({ guildId: require, onMakeCopy } = presence);
  presence = presence.presence;
  const merged = Object.assign(presence, Object.assign({ guildId: 0, onMakeCopy: 0, presence: 0 }));
  const project = merged.project;
  const id = project.id;
  const isConjureProjectMuted = require("conjureProjectMute").useIsConjureProjectMuted(id);
  const obj = require("conjureProjectMute");
  const tmp6 = onMakeCopy(merged[20])(id);
  const conjureAdminUnpublishLookup = require("conjureAdminUnpublish").useConjureAdminUnpublishLookup(id);
  const obj2 = require("conjureAdminUnpublish");
  const conjureRemoveTarget = require("conjureRemoveApp").useConjureRemoveTarget(id);
  const obj3 = require("conjureRemoveApp");
  items = [id];
  const items1 = [id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjurePinnedAppsStore.isPinned(id),
    items1,
  );
  const obj4 = require("initialize");
  const result = require("conjurePinnableProject").canPinConjureProjectToRail(project);
  const obj5 = require("conjurePinnableProject");
  const obj7 = {};
  const merged1 = Object.assign(merged);
  obj7.muted = isConjureProjectMuted;
  obj7.removeTarget = conjureRemoveTarget;
  let fn;
  if (onMakeCopy(merged[19])(id).canShare) {
    fn = () => openConjureShareSheetDefault({ projectId: id });
  }
  obj7.onShare = fn;
  let tmp12;
  if (closure_6(project)) {
    tmp12 = onMakeCopy;
  }
  obj7.onMakeCopy = tmp12;
  obj7.onMove = function onMove() {
    return showConjureMoveProjectSheetDefault({ projectId: id, onMakeCopy });
  };
  let fn2;
  if (closure_5(project)) {
    if (!tmp6) {
      fn2 = () => ConjureSettingsSheet.openConjureProjectSettings(id, closure_1_0, merged.openChat);
    }
  }
  obj7.onOpenSettings = fn2;
  if (result) {
    const obj8 = {
      pinned: stateFromStores,
      onOpen() {
        return pinConjureApp.openConjurePinnedAppNative(id);
      },
      onPin() {
        return pinConjureApp.pinConjureApp(id, project.name);
      },
      onUnpin() {
        return pinConjureApp.unpinConjureApp(id);
      },
    };
    let tmp13 = obj8;
  } else {
    tmp13 = null;
  }
  obj7.railPin = tmp13;
  const result1 = require("conjureProjectMoreSections").conjureProjectMoreSections(obj7);
  const obj9 = { dismissAccessibilityLabel: null, children: null };
  const intl = require("util").intl;
  obj9.dismissAccessibilityLabel = intl.string(onMakeCopy(merged[13]).OsD9T0);
  const items2 = [closure_7(MoreHeader, { project }), ,];
  let tmp15Result = null;
  if (null != presence) {
    const obj14 = { project, previewApplicationId: null, previewFrameId: null, inSheet: true, onBeforeOpen: null };
    ({ previewApplicationId: obj10.previewApplicationId, previewFrameId: obj10.previewFrameId } = presence);
    obj14.onBeforeOpen = close;
    tmp15Result = closure_7(onMakeCopy(tmp3[31]), obj14);
  }
  items2[1] = tmp15Result;
  items2[2] = result1.map((rows) => {
    rows = rows.rows;
    ({ key, title } = rows);
    return closure_1_7(
      require("TableRowGroup").TableRowGroup,
      { title, hasIcons: true, children: rows.map((row) => closure_1_7(closure_1_13, { row }, row.key)) },
      key,
    );
  });
  obj9.children = items2;
  return closure_8(require("ActionSheet").ActionSheet, obj9);
}
export const CONJURE_PROJECT_MORE_SHEET_KEY = "ConjureProjectMoreSheet";
