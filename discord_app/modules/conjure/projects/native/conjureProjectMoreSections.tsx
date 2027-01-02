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
    onOpenBotDm,
    soundToggle,
    onDismiss,
    onHistory,
    openChat: dependencyMap,
    onMakeCopy,
    onDebug,
    preview,
  } = project);
  const railPin = project.railPin;
  let items3;
  c5 = undefined;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  items = [];
  if (null != onOpenChannel) {
    const obj = { kind: "action", key: "open-channel", label: null, IconComponent: null, onPress: null };
    const intl = project(1114).intl;
    obj.label = intl.string(removeTarget(4499).BNaTA3);
    obj.IconComponent = project(9282).ArrowAngleRightUpIcon;
    obj.onPress = onOpenChannel;
    items.push(obj);
  }
  if (null != onOpenBotDm) {
    const obj2 = { kind: "action", key: "open-bot-dm", label: null, IconComponent: null, onPress: null };
    const intl2 = project(1114).intl;
    obj2.label = intl2.string(removeTarget(4499).gkplUn);
    obj2.IconComponent = project(9282).ArrowAngleRightUpIcon;
    obj2.onPress = onOpenBotDm;
    items.push(obj2);
  }
  if (null != soundToggle) {
    ({ label: obj3.label, IconComponent: obj3.IconComponent, onPress: obj3.onPress } = soundToggle);
    items.push({ kind: "action", key: "toggle-sound", label: null, IconComponent: null, onPress: null });
    const obj4 = { kind: "action", key: "toggle-sound", label: null, IconComponent: null, onPress: null };
  }
  if (null == pausePreview) {
    const items1 = [];
    if (null != railPin) {
      const push = items1.push;
      if (railPin.pinned) {
        const obj5 = { kind: "action", key: "open-pinned-app", label: null, IconComponent: null, onPress: null };
        const intl4 = project(1114).intl;
        obj5.label = intl4.string(removeTarget(4499).g9lhyb);
        obj5.IconComponent = project(9282).ArrowAngleRightUpIcon;
        obj5.onPress = railPin.onOpen;
        push(obj5);
        const obj6 = { kind: "action", key: "unpin-from-rail", label: null, IconComponent: null, onPress: null };
        const intl5 = project(1114).intl;
        obj6.label = intl5.string(removeTarget(4499).fQk4Zq);
        obj6.IconComponent = project(15222).PinUprightSlashIcon;
        obj6.onPress = railPin.onUnpin;
        items1.push(obj6);
      } else {
        const obj7 = { kind: "action", key: "pin-to-rail", label: null, IconComponent: null, onPress: null };
        const intl3 = project(1114).intl;
        obj7.label = intl3.string(removeTarget(4499).ACVCM1);
        obj7.IconComponent = project(11046).PinUprightIcon;
        obj7.onPress = railPin.onPin;
        push(obj7);
      }
    }
    if (null != onOpenSettings) {
      const obj8 = { kind: "action", key: "settings", label: null, IconComponent: null, onPress: null };
      const intl6 = project(1114).intl;
      obj8.label = intl6.string(removeTarget(4499).I2XSKe);
      obj8.IconComponent = project(10950).SettingsIcon;
      obj8.onPress = onOpenSettings;
      items1.push(obj8);
    }
    if (null != onShare) {
      const obj9 = { kind: "action", key: "share", label: null, IconComponent: null, onPress: null };
      const intl7 = project(1114).intl;
      obj9.label = intl7.string(removeTarget(4499).lONy24);
      obj9.IconComponent = project(13102).ShareIcon;
      obj9.onPress = onShare;
      items1.push(obj9);
    }
    const entry = {
      kind: "switch",
      key: "notifications",
      label: null,
      IconComponent: null,
      value: null,
      onValueChange: null,
    };
    const intl8 = project(1114).intl;
    entry.label = intl8.string(project(1114).t.HcoRu0);
    entry.IconComponent = project(9467).BellIcon;
    entry.value = !muted;
    entry.onValueChange = function onValueChange(arg0) {
      return conjureProjectMute.setConjureProjectMuted(project.id, !arg0);
    };
    items1.push(entry);
    if (null != onDismiss) {
      const obj10 = { kind: "action", key: "dismiss", label: null, IconComponent: null, onPress: null };
      const intl9 = tmp29(1114).intl;
      obj10.label = intl9.string(removeTarget(4499).jb4k95);
      obj10.IconComponent = tmp29(7150).EyeSlashIcon;
      obj10.onPress = onDismiss;
      items1.push(obj10);
    }
    const items2 = [];
    if (null != onMakeCopy) {
      const obj11 = { kind: "action", key: "make-copy", label: null, IconComponent: null, onPress: null };
      const intl10 = tmp29(1114).intl;
      obj11.label = intl10.string(removeTarget(4499).XWgAfc);
      obj11.IconComponent = tmp29(11021).PaperPlusIcon;
      obj11.onPress = onMakeCopy;
      items2.push(obj11);
    }
    if (tmp) {
      const obj12 = { kind: "action", key: "move", label: null, IconComponent: null, onPress: null };
      const intl11 = tmp29(1114).intl;
      obj12.label = intl11.string(removeTarget(4499).J9OF2X);
      obj12.IconComponent = tmp29(9282).ArrowAngleRightUpIcon;
      obj12.onPress = onMove;
      items2.push(obj12);
    }
    const obj13 = { kind: "action", key: "export", label: null, IconComponent: null, onPress: null };
    const intl12 = tmp29(1114).intl;
    obj13.label = intl12.string(removeTarget(4499).WsEEP7);
    obj13.IconComponent = project(6137).DownloadIcon;
    obj13.onPress = function onPress() {
      return conjureProjectActions.exportConjureProject(project, dependencyMap);
    };
    items2.push(obj13);
    if (tmp) {
      const obj14 = { kind: "action", key: "import", label: null, IconComponent: null, onPress: null };
      const intl13 = tmp29(1114).intl;
      obj14.label = intl13.string(tmp38(4499).rWGY3e);
      obj14.IconComponent = tmp29(11500).FileUpIcon;
      obj14.onPress = function onPress() {
        return conjureProjectActions.importConjureProject(project, dependencyMap);
      };
      items2.push(obj14);
    }
    if (null != onHistory) {
      const obj15 = { kind: "action", key: "history", label: null, IconComponent: null, onPress: null };
      const intl14 = tmp29(1114).intl;
      obj15.label = intl14.string(tmp38(4499)["3hIVou"]);
      obj15.IconComponent = tmp29(6144).ClockIcon;
      obj15.onPress = onHistory;
      items2.push(obj15);
    }
    const obj16 = { kind: "action", key: "copy-project-id", label: null, IconComponent: null, onPress: null };
    const intl15 = tmp29(1114).intl;
    obj16.label = intl15.string(removeTarget(4499)["nm/zuU"]);
    obj16.IconComponent = project(12114).IdIcon;
    obj16.onPress = function onPress() {
      return conjureProjectActions.copyConjureProjectId(project);
    };
    items3 = [obj16];
    if (null != onDebug) {
      const obj17 = { kind: "action", key: "debug", label: null, IconComponent: null, onPress: null };
      const intl16 = tmp29(1114).intl;
      obj17.label = intl16.string(tmp38(4499)["Q4FN+H"]);
      obj17.IconComponent = tmp29(18525).BugIcon;
      obj17.onPress = onDebug;
      items3.push(obj17);
    }
    let items4;
    if (preview != null) {
      items4 = preview.items;
    }
    if (items4 == null) {
      items4 = [];
    }
    const item = items4.forEach((kind, index) => {
      closure_0 = kind;
      return items3.push({
        kind: "action",
        key: "preview-" + kind.kind + "-" + index,
        label: kind.label,
        IconComponent: project(dependencyMap[20]).KeyIcon,
        onPress() {
          let onPressResult;
          if (preview != null) {
            onPressResult = preview.onPress(closure_0);
          }
          return onPressResult;
        },
      });
    });
    const items5 = [];
    if (tmp29Result.canUnpublishConjureUserApp(project)) {
      const obj18 = {
        kind: "action",
        key: "unpublish",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl17 = tmp29(1114).intl;
      obj18.label = intl17.string(tmp38(4499).jYAR58);
      obj18.IconComponent = tmp29(7146).CircleXIcon;
      obj18.onPress = function onPress() {
        return openConjureUnpublishUserAppAlertDefault(project);
      };
      items5.push(obj18);
    }
    let tmp45 = tmp;
    if (tmp) {
      tmp45 = "guild" === project.install_scope;
    }
    if (tmp45) {
      const obj19 = {
        kind: "action",
        key: "unpublish-owned-server-app",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl18 = tmp29(1114).intl;
      obj19.label = intl18.string(tmp38(4499).mS61Dm);
      obj19.IconComponent = tmp29(7146).CircleXIcon;
      obj19.onPress = function onPress() {
        return openConjureUnpublishUserAppAlertDefault(project);
      };
      items5.push(obj19);
    }
    tmp29Result = project(19095);
    const result = project(19093).conjureAdminUnpublishTarget(project, removeTarget);
    c5 = result;
    if (null != result) {
      const obj20 = {
        kind: "action",
        key: "unpublish-from-server",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl19 = tmp29(1114).intl;
      obj20.label = intl19.string(tmp38(4499).mS61Dm);
      obj20.IconComponent = tmp29(7146).CircleXIcon;
      obj20.onPress = function onPress() {
        return openConjureRemoveAppAlertDefault({ project, target, action: "remove" });
      };
      items5.push(obj20);
    }
    if (tmp) {
      const obj21 = {
        kind: "action",
        key: "delete",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl20 = tmp29(1114).intl;
      obj21.label = intl20.string(tmp29(1114).t.oyYWHE);
      obj21.IconComponent = tmp29(6142).TrashIcon;
      obj21.onPress = function onPress() {
        return conjureProjectActions.deleteConjureProject(project, removeTarget);
      };
      items5.push(obj21);
    }
    const obj22 = { key: "app", title: null, rows: null };
    const intl21 = tmp29(1114).intl;
    obj22.title = intl21.string(removeTarget(4499).Yzad8R);
    obj22.rows = items;
    const items6 = [obj22, , , ,];
    const obj23 = { key: "general", rows: items1 };
    items6[1] = obj23;
    const obj24 = { key: "project", title: null, rows: null };
    const intl22 = tmp29(1114).intl;
    obj24.title = intl22.string(removeTarget(4499).JyQ6va);
    obj24.rows = items2;
    items6[2] = obj24;
    const obj25 = { key: "dev", rows: items3 };
    items6[3] = obj25;
    const obj26 = { key: "manage", rows: items5 };
    items6[4] = obj26;
    return items6.filter((rows) => rows.rows.length > 0);
  } else {
    let tmp50Result = dependencyMap;
    const intl23 = project(1114).intl;
    const tmp52 = removeTarget(4499);
    let obj27 = {
      kind: "action",
      key: "toggle-pause",
      label: intl23.string(pausePreview.paused ? tmp52.ShwYoc : tmp52.lrbh2R),
      IconComponent: null,
      onPress: null,
    };
    if (pausePreview.paused) {
      tmp50Result = tmp50(8141);
      let StopIcon = tmp50Result.PlayIcon;
    } else {
      StopIcon = tmp50(11507).StopIcon;
    }
    obj27.IconComponent = StopIcon;
    pausePreview = pausePreview.onToggle;
    obj27.onPress = pausePreview;
    obj27 = items.push(obj27);
  }
}
