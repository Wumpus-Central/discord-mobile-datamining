// discord_app/modules/conjure/projects/native/conjureProjectMoreSections.tsx
import ConjureProjectStore from "../ConjureProjectStore.tsx";
import conjureProjectMute from "../conjureProjectMute.tsx";
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert.tsx";
import conjureProjectActions from "conjureProjectActions.tsx";
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const isProjectOwner = ConjureProjectStore.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectMoreSections.tsx");

export function conjureProjectMoreSections(project) {
  project = project.project;
  const removeTarget = project.removeTarget;
  ({
    onOpenSettings,
    onShare,
    pausePreview,
    onHistory,
    openChat: dependencyMap,
    onMakeCopy,
    onDebug,
    preview,
  } = project);
  let items1;
  c5 = undefined;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  items = [];
  if (null != onOpenSettings) {
    const obj = { kind: "action", key: "settings", label: null, IconComponent: null, onPress: null };
    const intl = project(1114).intl;
    obj.label = intl.string(removeTarget(4499).I2XSKe);
    obj.IconComponent = project(10949).SettingsIcon;
    obj.onPress = onOpenSettings;
    items.push(obj);
  }
  if (null != onShare) {
    const obj2 = { kind: "action", key: "share", label: null, IconComponent: null, onPress: null };
    const intl2 = project(1114).intl;
    obj2.label = intl2.string(removeTarget(4499).lONy24);
    obj2.IconComponent = project(12952).ShareIcon;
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
  entry.IconComponent = project(9466).BellIcon;
  entry.value = !muted;
  entry.onValueChange = function onValueChange(arg0) {
    return conjureProjectMute.setConjureProjectMuted(project.id, !arg0);
  };
  items.push(entry);
  items1 = [];
  if (null == pausePreview) {
    let items2;
    if (preview != null) {
      items2 = preview.items;
    }
    if (items2 == null) {
      items2 = [];
    }
    const item = items2.forEach((kind, index) => {
      closure_0 = kind;
      return items1.push({
        kind: "action",
        key: "preview-" + kind.kind + "-" + index,
        label: kind.label,
        IconComponent: project(dependencyMap[9]).KeyIcon,
        onPress() {
          let onPressResult;
          if (preview != null) {
            onPressResult = preview.onPress(closure_0);
          }
          return onPressResult;
        },
      });
    });
    const items3 = [];
    if (null != onMakeCopy) {
      const obj3 = { kind: "action", key: "make-copy", label: null, IconComponent: null, onPress: null };
      const intl4 = tmp10(1114).intl;
      obj3.label = intl4.string(removeTarget(4499).XWgAfc);
      obj3.IconComponent = tmp10(11020).PaperPlusIcon;
      obj3.onPress = onMakeCopy;
      items3.push(obj3);
    }
    if (tmp) {
      const obj4 = { kind: "action", key: "move", label: null, IconComponent: null, onPress: null };
      const intl5 = tmp10(1114).intl;
      obj4.label = intl5.string(removeTarget(4499).J9OF2X);
      obj4.IconComponent = tmp10(9283).ArrowAngleRightUpIcon;
      obj4.onPress = onMove;
      items3.push(obj4);
    }
    const obj5 = { kind: "action", key: "export", label: null, IconComponent: null, onPress: null };
    const intl6 = tmp10(1114).intl;
    obj5.label = intl6.string(removeTarget(4499).WsEEP7);
    obj5.IconComponent = tmp10(6137).DownloadIcon;
    obj5.onPress = function onPress() {
      return conjureProjectActions.exportConjureProject(project, dependencyMap);
    };
    items3.push(obj5);
    if (null != onHistory) {
      const obj6 = { kind: "action", key: "history", label: null, IconComponent: null, onPress: null };
      const intl7 = tmp10(1114).intl;
      obj6.label = intl7.string(tmp18(4499)["3hIVou"]);
      obj6.IconComponent = tmp10(6144).ClockIcon;
      obj6.onPress = onHistory;
      items3.push(obj6);
    }
    if (tmp) {
      const obj7 = { kind: "action", key: "import", label: null, IconComponent: null, onPress: null };
      const intl8 = tmp10(1114).intl;
      obj7.label = intl8.string(tmp18(4499).rWGY3e);
      obj7.IconComponent = tmp10(12999).FileUpIcon;
      obj7.onPress = function onPress() {
        return conjureProjectActions.importConjureProject(project, dependencyMap);
      };
      items3.push(obj7);
    }
    if (null != onDebug) {
      const obj8 = { kind: "action", key: "debug", label: null, IconComponent: null, onPress: null };
      const intl9 = tmp10(1114).intl;
      obj8.label = intl9.string(tmp18(4499)["Q4FN+H"]);
      obj8.IconComponent = tmp10(18428).BugIcon;
      obj8.onPress = onDebug;
      items3.push(obj8);
    }
    const obj9 = { kind: "action", key: "copy-project-id", label: null, IconComponent: null, onPress: null };
    const intl10 = tmp10(1114).intl;
    obj9.label = intl10.string(removeTarget(4499)["nm/zuU"]);
    obj9.IconComponent = tmp10(11910).IdIcon;
    obj9.onPress = function onPress() {
      return conjureProjectActions.copyConjureProjectId(project);
    };
    items3.push(obj9);
    const items4 = [];
    if (tmp10Result.canUnpublishConjureUserApp(project)) {
      const obj10 = {
        kind: "action",
        key: "unpublish",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl11 = tmp10(1114).intl;
      obj10.label = intl11.string(tmp18(4499).jYAR58);
      obj10.IconComponent = tmp10(7146).CircleXIcon;
      obj10.onPress = function onPress() {
        return openConjureUnpublishUserAppAlertDefault(project);
      };
      items4.push(obj10);
    }
    tmp10Result = tmp10(19587);
    const result = tmp10(19585).conjureAdminUnpublishTarget(project, removeTarget);
    c5 = result;
    if (null != result) {
      const obj11 = {
        kind: "action",
        key: "unpublish-from-server",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl12 = tmp10(1114).intl;
      obj11.label = intl12.string(tmp18(4499).mS61Dm);
      obj11.IconComponent = tmp10(7146).CircleXIcon;
      obj11.onPress = function onPress() {
        return openConjureRemoveAppAlertDefault({ project, target, action: "remove" });
      };
      items4.push(obj11);
    }
    if (tmp) {
      const obj12 = {
        kind: "action",
        key: "delete",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl13 = tmp10(1114).intl;
      obj12.label = intl13.string(tmp10(1114).t.oyYWHE);
      obj12.IconComponent = tmp10(6142).TrashIcon;
      obj12.onPress = function onPress() {
        return conjureProjectActions.deleteConjureProject(project, removeTarget);
      };
      items4.push(obj12);
    }
    const obj13 = { key: "app", title: null, rows: null };
    const intl14 = tmp10(1114).intl;
    obj13.title = intl14.string(removeTarget(4499).Yzad8R);
    obj13.rows = items1;
    const items5 = [obj13, , ,];
    const obj14 = { key: "general", rows: items };
    items5[1] = obj14;
    const obj15 = { key: "project", title: null, rows: null };
    const intl15 = tmp10(1114).intl;
    obj15.title = intl15.string(removeTarget(4499).JyQ6va);
    obj15.rows = items3;
    items5[2] = obj15;
    const obj16 = { key: "manage", rows: items4 };
    items5[3] = obj16;
    return items5.filter((rows) => rows.rows.length > 0);
  } else {
    const intl16 = tmp10(1114).intl;
    const tmp29 = removeTarget(4499);
    let obj17 = {
      kind: "action",
      key: "toggle-pause",
      label: intl16.string(pausePreview.paused ? tmp29.ZKd2Cw : tmp29.VHxerm),
      IconComponent: null,
      onPress: null,
    };
    if (pausePreview.paused) {
      let PauseIcon = tmp10(8143).PlayIcon;
    } else {
      PauseIcon = tmp10(9122).PauseIcon;
    }
    obj17.IconComponent = PauseIcon;
    pausePreview = pausePreview.onToggle;
    obj17.onPress = pausePreview;
    obj17 = items1.push(obj17);
  }
}
