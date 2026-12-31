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
  const railPin = project.railPin;
  let items1;
  c5 = undefined;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  items = [];
  if (null != railPin) {
    const push = items.push;
    if (railPin.pinned) {
      const obj2 = { kind: "action", key: "open-pinned-app", label: null, IconComponent: null, onPress: null };
      const intl2 = project(1114).intl;
      obj2.label = intl2.string(removeTarget(4499).g9lhyb);
      obj2.IconComponent = project(9280).ArrowAngleRightUpIcon;
      obj2.onPress = railPin.onOpen;
      push(obj2);
      const obj3 = { kind: "action", key: "unpin-from-rail", label: null, IconComponent: null, onPress: null };
      const intl3 = project(1114).intl;
      obj3.label = intl3.string(removeTarget(4499).fQk4Zq);
      obj3.IconComponent = project(15204).PinUprightSlashIcon;
      obj3.onPress = railPin.onUnpin;
      items.push(obj3);
    } else {
      const obj = { kind: "action", key: "pin-to-rail", label: null, IconComponent: null, onPress: null };
      const intl = project(1114).intl;
      obj.label = intl.string(removeTarget(4499).ACVCM1);
      obj.IconComponent = project(11043).PinUprightIcon;
      obj.onPress = railPin.onPin;
      push(obj);
    }
  }
  if (null != onOpenSettings) {
    const obj4 = { kind: "action", key: "settings", label: null, IconComponent: null, onPress: null };
    const intl4 = project(1114).intl;
    obj4.label = intl4.string(removeTarget(4499).I2XSKe);
    obj4.IconComponent = project(10947).SettingsIcon;
    obj4.onPress = onOpenSettings;
    items.push(obj4);
  }
  if (null != onShare) {
    const obj5 = { kind: "action", key: "share", label: null, IconComponent: null, onPress: null };
    const intl5 = project(1114).intl;
    obj5.label = intl5.string(removeTarget(4499).lONy24);
    obj5.IconComponent = project(13080).ShareIcon;
    obj5.onPress = onShare;
    items.push(obj5);
  }
  const entry = {
    kind: "switch",
    key: "notifications",
    label: null,
    IconComponent: null,
    value: null,
    onValueChange: null,
  };
  const intl6 = project(1114).intl;
  entry.label = intl6.string(project(1114).t.HcoRu0);
  entry.IconComponent = project(9464).BellIcon;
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
        IconComponent: project(dependencyMap[12]).KeyIcon,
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
      const obj6 = { kind: "action", key: "make-copy", label: null, IconComponent: null, onPress: null };
      const intl7 = tmp19(1114).intl;
      obj6.label = intl7.string(removeTarget(4499).XWgAfc);
      obj6.IconComponent = tmp19(11018).PaperPlusIcon;
      obj6.onPress = onMakeCopy;
      items3.push(obj6);
    }
    if (tmp) {
      const obj7 = { kind: "action", key: "move", label: null, IconComponent: null, onPress: null };
      const intl8 = tmp19(1114).intl;
      obj7.label = intl8.string(removeTarget(4499).J9OF2X);
      obj7.IconComponent = tmp19(9280).ArrowAngleRightUpIcon;
      obj7.onPress = onMove;
      items3.push(obj7);
    }
    const obj8 = { kind: "action", key: "export", label: null, IconComponent: null, onPress: null };
    const intl9 = tmp19(1114).intl;
    obj8.label = intl9.string(removeTarget(4499).WsEEP7);
    obj8.IconComponent = tmp19(6137).DownloadIcon;
    obj8.onPress = function onPress() {
      return conjureProjectActions.exportConjureProject(project, dependencyMap);
    };
    items3.push(obj8);
    if (null != onHistory) {
      const obj9 = { kind: "action", key: "history", label: null, IconComponent: null, onPress: null };
      const intl10 = tmp19(1114).intl;
      obj9.label = intl10.string(tmp27(4499)["3hIVou"]);
      obj9.IconComponent = tmp19(6144).ClockIcon;
      obj9.onPress = onHistory;
      items3.push(obj9);
    }
    if (tmp) {
      const obj10 = { kind: "action", key: "import", label: null, IconComponent: null, onPress: null };
      const intl11 = tmp19(1114).intl;
      obj10.label = intl11.string(tmp27(4499).rWGY3e);
      obj10.IconComponent = tmp19(11487).FileUpIcon;
      obj10.onPress = function onPress() {
        return conjureProjectActions.importConjureProject(project, dependencyMap);
      };
      items3.push(obj10);
    }
    if (null != onDebug) {
      const obj11 = { kind: "action", key: "debug", label: null, IconComponent: null, onPress: null };
      const intl12 = tmp19(1114).intl;
      obj11.label = intl12.string(tmp27(4499)["Q4FN+H"]);
      obj11.IconComponent = tmp19(18506).BugIcon;
      obj11.onPress = onDebug;
      items3.push(obj11);
    }
    const obj12 = { kind: "action", key: "copy-project-id", label: null, IconComponent: null, onPress: null };
    const intl13 = tmp19(1114).intl;
    obj12.label = intl13.string(removeTarget(4499)["nm/zuU"]);
    obj12.IconComponent = tmp19(12092).IdIcon;
    obj12.onPress = function onPress() {
      return conjureProjectActions.copyConjureProjectId(project);
    };
    items3.push(obj12);
    const items4 = [];
    if (tmp19Result.canUnpublishConjureUserApp(project)) {
      const obj13 = {
        kind: "action",
        key: "unpublish",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl14 = tmp19(1114).intl;
      obj13.label = intl14.string(tmp27(4499).jYAR58);
      obj13.IconComponent = tmp19(7146).CircleXIcon;
      obj13.onPress = function onPress() {
        return openConjureUnpublishUserAppAlertDefault(project);
      };
      items4.push(obj13);
    }
    tmp19Result = tmp19(19649);
    const result = tmp19(19647).conjureAdminUnpublishTarget(project, removeTarget);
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
      const intl15 = tmp19(1114).intl;
      obj14.label = intl15.string(tmp27(4499).mS61Dm);
      obj14.IconComponent = tmp19(7146).CircleXIcon;
      obj14.onPress = function onPress() {
        return openConjureRemoveAppAlertDefault({ project, target, action: "remove" });
      };
      items4.push(obj14);
    }
    if (tmp) {
      const obj15 = {
        kind: "action",
        key: "delete",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl16 = tmp19(1114).intl;
      obj15.label = intl16.string(tmp19(1114).t.oyYWHE);
      obj15.IconComponent = tmp19(6142).TrashIcon;
      obj15.onPress = function onPress() {
        return conjureProjectActions.deleteConjureProject(project, removeTarget);
      };
      items4.push(obj15);
    }
    const obj16 = { key: "app", title: null, rows: null };
    const intl17 = tmp19(1114).intl;
    obj16.title = intl17.string(removeTarget(4499).Yzad8R);
    obj16.rows = items1;
    const items5 = [obj16, , ,];
    const obj17 = { key: "general", rows: items };
    items5[1] = obj17;
    const obj18 = { key: "project", title: null, rows: null };
    const intl18 = tmp19(1114).intl;
    obj18.title = intl18.string(removeTarget(4499).JyQ6va);
    obj18.rows = items3;
    items5[2] = obj18;
    const obj19 = { key: "manage", rows: items4 };
    items5[3] = obj19;
    return items5.filter((rows) => rows.rows.length > 0);
  } else {
    const intl19 = tmp19(1114).intl;
    const tmp38 = removeTarget(4499);
    let obj20 = {
      kind: "action",
      key: "toggle-pause",
      label: intl19.string(pausePreview.paused ? tmp38.ZKd2Cw : tmp38.VHxerm),
      IconComponent: null,
      onPress: null,
    };
    if (pausePreview.paused) {
      let PauseIcon = tmp19(8140).PlayIcon;
    } else {
      PauseIcon = tmp19(9119).PauseIcon;
    }
    obj20.IconComponent = PauseIcon;
    pausePreview = pausePreview.onToggle;
    obj20.onPress = pausePreview;
    obj20 = items1.push(obj20);
  }
}
