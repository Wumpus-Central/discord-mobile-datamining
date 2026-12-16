// discord_app/modules/conjure/projects/native/conjureProjectMoreSections.tsx
import ConjureProjectStore from "../ConjureProjectStore.tsx";
import conjureProjectMute from "../conjureProjectMute.tsx";
import conjureProjectActions from "conjureProjectActions.tsx";
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert.tsx";
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const isProjectOwner = ConjureProjectStore.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectMoreSections.tsx");

export function conjureProjectMoreSections(project) {
  project = project.project;
  const removeTarget = project.removeTarget;
  ({
    annotate,
    onOpenSettings,
    onShare,
    onRefresh,
    onOpenChannel,
    onHistory,
    openChat: dependencyMap,
    onMakeCopy,
    onDebug,
    onConnectTool,
    preview,
  } = project);
  let items1;
  c5 = undefined;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  items = [];
  if (null != onOpenSettings) {
    let obj = { kind: "action", key: "settings", label: null, IconComponent: null, onPress: null };
    const intl = project(1114).intl;
    obj.label = intl.string(removeTarget(4451).I2XSKe);
    obj.IconComponent = project(10829).SettingsIcon;
    obj.onPress = onOpenSettings;
    items.push(obj);
  }
  if (null != onShare) {
    const obj2 = { kind: "action", key: "share", label: null, IconComponent: null, onPress: null };
    const intl2 = project(1114).intl;
    obj2.label = intl2.string(removeTarget(4451).lONy24);
    obj2.IconComponent = project(13026).ShareIcon;
    obj2.onPress = onShare;
    items.push(obj2);
  }
  const entry = {
    kind: "switch",
    key: "notifications",
    label: null,
    IconComponent: null,
    value: null,
    onValueChange: null,
  };
  const intl3 = project(1114).intl;
  entry.label = intl3.string(project(1114).t.HcoRu0);
  entry.IconComponent = project(9348).BellIcon;
  entry.value = !muted;
  entry.onValueChange = function onValueChange(arg0) {
    return conjureProjectMute.setConjureProjectMuted(project.id, !arg0);
  };
  items.push(entry);
  items1 = [];
  if (null != annotate) {
    const entry1 = {
      kind: "switch",
      key: "annotate",
      label: null,
      IconComponent: null,
      value: null,
      disabled: null,
      subLabel: null,
      closesOnEnable: true,
      onValueChange: null,
    };
    const intl20 = tmp10(1114).intl;
    entry1.label = intl20.string(removeTarget(4451)["XWU+XF"]);
    entry1.IconComponent = tmp10(19262).ExperimentalDirectSelectIcon;
    ({ active: obj21.value, busy: obj21.disabled } = annotate);
    let stringResult;
    if (annotate.busy) {
      const intl4 = tmp10(1114).intl;
      stringResult = intl4.string(tmp35(4451).bcdhe6);
    }
    entry1.subLabel = stringResult;
    entry1.onValueChange = annotate.onToggle;
    items1.push(entry1);
    tmp35 = removeTarget;
  }
  if (null != onRefresh) {
    const obj3 = { kind: "action", key: "refresh", label: null, IconComponent: null, onPress: null };
    const intl5 = tmp10(1114).intl;
    obj3.label = intl5.string(removeTarget(4451).FZIHQN);
    obj3.IconComponent = tmp10(14015).RefreshIcon;
    obj3.onPress = onRefresh;
    items1.push(obj3);
  }
  if (null != onOpenChannel) {
    const obj4 = { kind: "action", key: "open-channel", label: null, IconComponent: null, onPress: null };
    const intl6 = tmp10(1114).intl;
    obj4.label = intl6.string(removeTarget(4451).BNaTA3);
    obj4.IconComponent = tmp10(9165).ArrowAngleRightUpIcon;
    obj4.onPress = onOpenChannel;
    items1.push(obj4);
  }
  let items2;
  if (preview != null) {
    items2 = preview.items;
  }
  if (items2 == null) {
    items2 = [];
  }
  const item = items2.forEach((kind, index) => {
    closure_0 = kind;
    const obj = {
      kind: "action",
      key: "preview-" + kind.kind + "-" + index,
      label: kind.label,
      IconComponent: null,
      onPress: null,
    };
    if ("refresh" === kind.kind) {
      let KeyIcon = project(11085).RetryIcon;
    } else {
      KeyIcon = project(7409).KeyIcon;
    }
    obj.IconComponent = KeyIcon;
    obj.onPress = function onPress() {
      let onPressResult;
      if (preview != null) {
        onPressResult = preview.onPress(closure_0);
      }
      return onPressResult;
    };
    return items1.push(obj);
  });
  const items3 = [];
  if (null != onMakeCopy) {
    const obj5 = { kind: "action", key: "make-copy", label: null, IconComponent: null, onPress: null };
    const intl7 = tmp10(1114).intl;
    obj5.label = intl7.string(removeTarget(4451).XWgAfc);
    obj5.IconComponent = tmp10(10900).PaperPlusIcon;
    obj5.onPress = onMakeCopy;
    items3.push(obj5);
  }
  if (tmp) {
    const obj6 = { kind: "action", key: "move", label: null, IconComponent: null, onPress: null };
    const intl8 = tmp10(1114).intl;
    obj6.label = intl8.string(removeTarget(4451).J9OF2X);
    obj6.IconComponent = tmp10(9165).ArrowAngleRightUpIcon;
    obj6.onPress = onMove;
    items3.push(obj6);
  }
  const obj7 = { kind: "action", key: "export", label: null, IconComponent: null, onPress: null };
  const intl9 = tmp10(1114).intl;
  obj7.label = intl9.string(removeTarget(4451).WsEEP7);
  obj7.IconComponent = project(6042).DownloadIcon;
  obj7.onPress = function onPress() {
    return conjureProjectActions.exportConjureProject(project, dependencyMap);
  };
  items3.push(obj7);
  if (null != onHistory) {
    const obj8 = { kind: "action", key: "history", label: null, IconComponent: null, onPress: null };
    const intl10 = tmp10(1114).intl;
    obj8.label = intl10.string(tmp24(4451)["3hIVou"]);
    obj8.IconComponent = tmp10(6049).ClockIcon;
    obj8.onPress = onHistory;
    items3.push(obj8);
  }
  if (tmp) {
    const obj9 = { kind: "action", key: "import", label: null, IconComponent: null, onPress: null };
    const intl11 = tmp10(1114).intl;
    obj9.label = intl11.string(tmp24(4451).rWGY3e);
    obj9.IconComponent = tmp10(12586).FileUpIcon;
    obj9.onPress = function onPress() {
      return conjureProjectActions.importConjureProject(project, dependencyMap);
    };
    items3.push(obj9);
  }
  if (null != onConnectTool) {
    const obj10 = { kind: "action", key: "connect-tool", label: null, IconComponent: null, onPress: null };
    const intl12 = tmp10(1114).intl;
    obj10.label = intl12.string(tmp24(4451).yOIql5);
    obj10.IconComponent = tmp10(14018).LinkPlusIcon;
    obj10.onPress = onConnectTool;
    items3.push(obj10);
  }
  if (null != onDebug) {
    const obj11 = { kind: "action", key: "debug", label: null, IconComponent: null, onPress: null };
    const intl13 = tmp10(1114).intl;
    obj11.label = intl13.string(tmp24(4451)["Q4FN+H"]);
    obj11.IconComponent = tmp10(18063).BugIcon;
    obj11.onPress = onDebug;
    items3.push(obj11);
  }
  const obj12 = { kind: "action", key: "copy-project-id", label: null, IconComponent: null, onPress: null };
  const intl14 = tmp10(1114).intl;
  obj12.label = intl14.string(removeTarget(4451)["nm/zuU"]);
  obj12.IconComponent = project(11563).IdIcon;
  obj12.onPress = function onPress() {
    return conjureProjectActions.copyConjureProjectId(project);
  };
  items3.push(obj12);
  const items4 = [];
  if (tmp10Result.canUnpublishConjureUserApp(project)) {
    const obj13 = {
      kind: "action",
      key: "unpublish",
      label: null,
      IconComponent: null,
      destructive: true,
      onPress: null,
    };
    const intl15 = tmp10(1114).intl;
    obj13.label = intl15.string(tmp24(4451).jYAR58);
    obj13.IconComponent = tmp10(7050).CircleXIcon;
    obj13.onPress = function onPress() {
      return openConjureUnpublishUserAppAlertDefault(project);
    };
    items4.push(obj13);
  }
  tmp10Result = project(19264);
  const result = project(19260).conjureAdminUnpublishTarget(project, removeTarget);
  c5 = result;
  if (null != result) {
    const obj14 = {
      kind: "action",
      key: "unpublish-from-server",
      label: null,
      IconComponent: null,
      destructive: true,
      onPress: null,
    };
    const intl16 = tmp10(1114).intl;
    obj14.label = intl16.string(tmp24(4451).mS61Dm);
    obj14.IconComponent = tmp10(7050).CircleXIcon;
    obj14.onPress = function onPress() {
      return openConjureRemoveAppAlertDefault({ project, target, action: "remove" });
    };
    items4.push(obj14);
  }
  if (tmp) {
    const obj15 = { kind: "action", key: "delete", label: null, IconComponent: null, destructive: true, onPress: null };
    const intl17 = tmp10(1114).intl;
    obj15.label = intl17.string(tmp10(1114).t.oyYWHE);
    obj15.IconComponent = tmp10(6047).TrashIcon;
    obj15.onPress = function onPress() {
      return conjureProjectActions.deleteConjureProject(project, removeTarget);
    };
    items4.push(obj15);
  }
  const items5 = [{ key: "general", rows: items }, , ,];
  const obj16 = { key: "app", title: null, rows: null };
  const intl18 = tmp10(1114).intl;
  obj16.title = intl18.string(removeTarget(4451).Yzad8R);
  obj16.rows = items1;
  items5[1] = obj16;
  const obj17 = { key: "project", title: null, rows: null };
  const intl19 = tmp10(1114).intl;
  obj17.title = intl19.string(removeTarget(4451).JyQ6va);
  obj17.rows = items3;
  items5[2] = obj17;
  items5[3] = { key: "manage", rows: items4 };
  return items5.filter((rows) => rows.rows.length > 0);
}
