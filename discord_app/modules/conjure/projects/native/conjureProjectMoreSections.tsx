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
    onOpenChannel,
    annotate,
    soundToggle,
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
      obj2.IconComponent = project(9282).ArrowAngleRightUpIcon;
      obj2.onPress = railPin.onOpen;
      push(obj2);
      const obj3 = { kind: "action", key: "unpin-from-rail", label: null, IconComponent: null, onPress: null };
      const intl3 = project(1114).intl;
      obj3.label = intl3.string(removeTarget(4499).fQk4Zq);
      obj3.IconComponent = project(15218).PinUprightSlashIcon;
      obj3.onPress = railPin.onUnpin;
      items.push(obj3);
    } else {
      const obj = { kind: "action", key: "pin-to-rail", label: null, IconComponent: null, onPress: null };
      const intl = project(1114).intl;
      obj.label = intl.string(removeTarget(4499).ACVCM1);
      obj.IconComponent = project(11045).PinUprightIcon;
      obj.onPress = railPin.onPin;
      push(obj);
    }
  }
  if (null != onOpenSettings) {
    const obj4 = { kind: "action", key: "settings", label: null, IconComponent: null, onPress: null };
    const intl4 = project(1114).intl;
    obj4.label = intl4.string(removeTarget(4499).I2XSKe);
    obj4.IconComponent = project(10949).SettingsIcon;
    obj4.onPress = onOpenSettings;
    items.push(obj4);
  }
  if (null != onShare) {
    const obj5 = { kind: "action", key: "share", label: null, IconComponent: null, onPress: null };
    const intl5 = project(1114).intl;
    obj5.label = intl5.string(removeTarget(4499).lONy24);
    obj5.IconComponent = project(13091).ShareIcon;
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
  entry.IconComponent = project(9466).BellIcon;
  entry.value = !muted;
  entry.onValueChange = function onValueChange(arg0) {
    return conjureProjectMute.setConjureProjectMuted(project.id, !arg0);
  };
  items.push(entry);
  items1 = [];
  if (null != onOpenChannel) {
    const obj6 = { kind: "action", key: "open-channel", label: null, IconComponent: null, onPress: null };
    const intl7 = tmp19(1114).intl;
    obj6.label = intl7.string(removeTarget(4499).BNaTA3);
    obj6.IconComponent = tmp19(9282).ArrowAngleRightUpIcon;
    obj6.onPress = onOpenChannel;
    items1.push(obj6);
  }
  if (null != annotate) {
    const obj7 = {
      kind: "action",
      key: "annotate",
      label: annotate.label,
      IconComponent: tmp19(19655).ExperimentalDirectSelectIcon,
      disabled: null,
      onPress: null,
    };
    ({ disabled: obj8.disabled, onPress: obj8.onPress } = annotate);
    items1.push(obj7);
  }
  if (null != soundToggle) {
    ({ label: obj9.label, IconComponent: obj9.IconComponent, onPress: obj9.onPress } = soundToggle);
    items1.push({ kind: "action", key: "toggle-sound", label: null, IconComponent: null, onPress: null });
    const obj10 = { kind: "action", key: "toggle-sound", label: null, IconComponent: null, onPress: null };
  }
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
        IconComponent: project(dependencyMap[13]).KeyIcon,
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
      const obj11 = { kind: "action", key: "make-copy", label: null, IconComponent: null, onPress: null };
      const intl8 = tmp19(1114).intl;
      obj11.label = intl8.string(removeTarget(4499).XWgAfc);
      obj11.IconComponent = tmp19(11020).PaperPlusIcon;
      obj11.onPress = onMakeCopy;
      items3.push(obj11);
    }
    if (tmp) {
      const obj12 = { kind: "action", key: "move", label: null, IconComponent: null, onPress: null };
      const intl9 = tmp19(1114).intl;
      obj12.label = intl9.string(removeTarget(4499).J9OF2X);
      obj12.IconComponent = tmp19(9282).ArrowAngleRightUpIcon;
      obj12.onPress = onMove;
      items3.push(obj12);
    }
    const obj13 = { kind: "action", key: "export", label: null, IconComponent: null, onPress: null };
    const intl10 = tmp19(1114).intl;
    obj13.label = intl10.string(removeTarget(4499).WsEEP7);
    obj13.IconComponent = tmp19(6137).DownloadIcon;
    obj13.onPress = function onPress() {
      return conjureProjectActions.exportConjureProject(project, dependencyMap);
    };
    items3.push(obj13);
    if (tmp) {
      const obj14 = { kind: "action", key: "import", label: null, IconComponent: null, onPress: null };
      const intl11 = tmp19(1114).intl;
      obj14.label = intl11.string(tmp31(4499).rWGY3e);
      obj14.IconComponent = tmp19(11496).FileUpIcon;
      obj14.onPress = function onPress() {
        return conjureProjectActions.importConjureProject(project, dependencyMap);
      };
      items3.push(obj14);
    }
    if (null != onHistory) {
      const obj15 = { kind: "action", key: "history", label: null, IconComponent: null, onPress: null };
      const intl12 = tmp19(1114).intl;
      obj15.label = intl12.string(tmp31(4499)["3hIVou"]);
      obj15.IconComponent = tmp19(6144).ClockIcon;
      obj15.onPress = onHistory;
      items3.push(obj15);
    }
    if (null != onDebug) {
      const obj16 = { kind: "action", key: "debug", label: null, IconComponent: null, onPress: null };
      const intl13 = tmp19(1114).intl;
      obj16.label = intl13.string(tmp31(4499)["Q4FN+H"]);
      obj16.IconComponent = tmp19(18520).BugIcon;
      obj16.onPress = onDebug;
      items3.push(obj16);
    }
    const obj17 = { kind: "action", key: "copy-project-id", label: null, IconComponent: null, onPress: null };
    const intl14 = tmp19(1114).intl;
    obj17.label = intl14.string(removeTarget(4499)["nm/zuU"]);
    obj17.IconComponent = tmp19(12103).IdIcon;
    obj17.onPress = function onPress() {
      return conjureProjectActions.copyConjureProjectId(project);
    };
    items3.push(obj17);
    const items4 = [];
    if (tmp19Result.canUnpublishConjureUserApp(project)) {
      const obj18 = {
        kind: "action",
        key: "unpublish",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl15 = tmp19(1114).intl;
      obj18.label = intl15.string(tmp31(4499).jYAR58);
      obj18.IconComponent = tmp19(7146).CircleXIcon;
      obj18.onPress = function onPress() {
        return openConjureUnpublishUserAppAlertDefault(project);
      };
      items4.push(obj18);
    }
    tmp19Result = tmp19(19657);
    const result = tmp19(19653).conjureAdminUnpublishTarget(project, removeTarget);
    c5 = result;
    if (null != result) {
      const obj19 = {
        kind: "action",
        key: "unpublish-from-server",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl16 = tmp19(1114).intl;
      obj19.label = intl16.string(tmp31(4499).mS61Dm);
      obj19.IconComponent = tmp19(7146).CircleXIcon;
      obj19.onPress = function onPress() {
        return openConjureRemoveAppAlertDefault({ project, target, action: "remove" });
      };
      items4.push(obj19);
    }
    if (tmp) {
      const obj20 = {
        kind: "action",
        key: "delete",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl17 = tmp19(1114).intl;
      obj20.label = intl17.string(tmp19(1114).t.oyYWHE);
      obj20.IconComponent = tmp19(6142).TrashIcon;
      obj20.onPress = function onPress() {
        return conjureProjectActions.deleteConjureProject(project, removeTarget);
      };
      items4.push(obj20);
    }
    const obj21 = { key: "app", title: null, rows: null };
    const intl18 = tmp19(1114).intl;
    obj21.title = intl18.string(removeTarget(4499).Yzad8R);
    obj21.rows = items1;
    const items5 = [obj21, , ,];
    const obj22 = { key: "general", rows: items };
    items5[1] = obj22;
    const obj23 = { key: "project", title: null, rows: null };
    const intl19 = tmp19(1114).intl;
    obj23.title = intl19.string(removeTarget(4499).JyQ6va);
    obj23.rows = items3;
    items5[2] = obj23;
    const obj24 = { key: "manage", rows: items4 };
    items5[3] = obj24;
    return items5.filter((rows) => rows.rows.length > 0);
  } else {
    const intl20 = tmp19(1114).intl;
    const tmp42 = removeTarget(4499);
    let obj25 = {
      kind: "action",
      key: "toggle-pause",
      label: intl20.string(pausePreview.paused ? tmp42.ZKd2Cw : tmp42.VHxerm),
      IconComponent: null,
      onPress: null,
    };
    if (pausePreview.paused) {
      let PauseIcon = tmp19(8141).PlayIcon;
    } else {
      PauseIcon = tmp19(9120).PauseIcon;
    }
    obj25.IconComponent = PauseIcon;
    pausePreview = pausePreview.onToggle;
    obj25.onPress = pausePreview;
    obj25 = items1.push(obj25);
  }
}
