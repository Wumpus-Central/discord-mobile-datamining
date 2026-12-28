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
    annotate,
    onOpenSettings,
    onShare,
    onRefresh,
    pausePreview,
    onOpenChannel,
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
    let obj = { kind: "action", key: "settings", label: null, IconComponent: null, onPress: null };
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
    obj2.IconComponent = project(12878).ShareIcon;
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
    const intl19 = tmp10(1114).intl;
    entry1.label = intl19.string(removeTarget(4499)["XWU+XF"]);
    entry1.IconComponent = tmp10(19555).ExperimentalDirectSelectIcon;
    ({ active: obj23.value, busy: obj23.disabled } = annotate);
    let stringResult;
    if (annotate.busy) {
      const intl4 = tmp10(1114).intl;
      stringResult = intl4.string(tmp34(4499).bcdhe6);
    }
    entry1.subLabel = stringResult;
    entry1.onValueChange = annotate.onToggle;
    items1.push(entry1);
    tmp34 = removeTarget;
  }
  if (null != onRefresh) {
    const obj3 = { kind: "action", key: "refresh", label: null, IconComponent: null, onPress: null };
    const intl5 = tmp10(1114).intl;
    obj3.label = intl5.string(removeTarget(4499).FZIHQN);
    obj3.IconComponent = tmp10(12849).RefreshIcon;
    obj3.onPress = onRefresh;
    items1.push(obj3);
  }
  if (null == pausePreview) {
    if (null != onOpenChannel) {
      const obj4 = { kind: "action", key: "open-channel", label: null, IconComponent: null, onPress: null };
      const intl6 = tmp10(1114).intl;
      obj4.label = intl6.string(removeTarget(4499).BNaTA3);
      obj4.IconComponent = tmp10(9283).ArrowAngleRightUpIcon;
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
        let KeyIcon = project(11445).RetryIcon;
      } else {
        KeyIcon = project(7504).KeyIcon;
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
      obj5.label = intl7.string(removeTarget(4499).XWgAfc);
      obj5.IconComponent = tmp10(11020).PaperPlusIcon;
      obj5.onPress = onMakeCopy;
      items3.push(obj5);
    }
    if (tmp) {
      const obj6 = { kind: "action", key: "move", label: null, IconComponent: null, onPress: null };
      const intl8 = tmp10(1114).intl;
      obj6.label = intl8.string(removeTarget(4499).J9OF2X);
      obj6.IconComponent = tmp10(9283).ArrowAngleRightUpIcon;
      obj6.onPress = onMove;
      items3.push(obj6);
    }
    const obj7 = { kind: "action", key: "export", label: null, IconComponent: null, onPress: null };
    const intl9 = tmp10(1114).intl;
    obj7.label = intl9.string(removeTarget(4499).WsEEP7);
    obj7.IconComponent = tmp10(6136).DownloadIcon;
    obj7.onPress = function onPress() {
      return conjureProjectActions.exportConjureProject(project, dependencyMap);
    };
    items3.push(obj7);
    if (null != onHistory) {
      const obj8 = { kind: "action", key: "history", label: null, IconComponent: null, onPress: null };
      const intl10 = tmp10(1114).intl;
      obj8.label = intl10.string(tmp24(4499)["3hIVou"]);
      obj8.IconComponent = tmp10(6143).ClockIcon;
      obj8.onPress = onHistory;
      items3.push(obj8);
    }
    if (tmp) {
      const obj9 = { kind: "action", key: "import", label: null, IconComponent: null, onPress: null };
      const intl11 = tmp10(1114).intl;
      obj9.label = intl11.string(tmp24(4499).rWGY3e);
      obj9.IconComponent = tmp10(12927).FileUpIcon;
      obj9.onPress = function onPress() {
        return conjureProjectActions.importConjureProject(project, dependencyMap);
      };
      items3.push(obj9);
    }
    if (null != onDebug) {
      const obj10 = { kind: "action", key: "debug", label: null, IconComponent: null, onPress: null };
      const intl12 = tmp10(1114).intl;
      obj10.label = intl12.string(tmp24(4499)["Q4FN+H"]);
      obj10.IconComponent = tmp10(18414).BugIcon;
      obj10.onPress = onDebug;
      items3.push(obj10);
    }
    const obj11 = { kind: "action", key: "copy-project-id", label: null, IconComponent: null, onPress: null };
    const intl13 = tmp10(1114).intl;
    obj11.label = intl13.string(removeTarget(4499)["nm/zuU"]);
    obj11.IconComponent = tmp10(11911).IdIcon;
    obj11.onPress = function onPress() {
      return conjureProjectActions.copyConjureProjectId(project);
    };
    items3.push(obj11);
    const items4 = [];
    if (tmp10Result.canUnpublishConjureUserApp(project)) {
      const obj12 = {
        kind: "action",
        key: "unpublish",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl14 = tmp10(1114).intl;
      obj12.label = intl14.string(tmp24(4499).jYAR58);
      obj12.IconComponent = tmp10(7145).CircleXIcon;
      obj12.onPress = function onPress() {
        return openConjureUnpublishUserAppAlertDefault(project);
      };
      items4.push(obj12);
    }
    tmp10Result = tmp10(19557);
    const result = tmp10(19553).conjureAdminUnpublishTarget(project, removeTarget);
    c5 = result;
    if (null != result) {
      const obj13 = {
        kind: "action",
        key: "unpublish-from-server",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl15 = tmp10(1114).intl;
      obj13.label = intl15.string(tmp24(4499).mS61Dm);
      obj13.IconComponent = tmp10(7145).CircleXIcon;
      obj13.onPress = function onPress() {
        return openConjureRemoveAppAlertDefault({ project, target, action: "remove" });
      };
      items4.push(obj13);
    }
    if (tmp) {
      const obj14 = {
        kind: "action",
        key: "delete",
        label: null,
        IconComponent: null,
        destructive: true,
        onPress: null,
      };
      const intl16 = tmp10(1114).intl;
      obj14.label = intl16.string(tmp10(1114).t.oyYWHE);
      obj14.IconComponent = tmp10(6141).TrashIcon;
      obj14.onPress = function onPress() {
        return conjureProjectActions.deleteConjureProject(project, removeTarget);
      };
      items4.push(obj14);
    }
    const obj15 = { key: "general", rows: items };
    const items5 = [obj15, , ,];
    const obj16 = { key: "app", title: null, rows: null };
    const intl17 = tmp10(1114).intl;
    obj16.title = intl17.string(removeTarget(4499).Yzad8R);
    obj16.rows = items1;
    items5[1] = obj16;
    const obj17 = { key: "project", title: null, rows: null };
    const intl18 = tmp10(1114).intl;
    obj17.title = intl18.string(removeTarget(4499).JyQ6va);
    obj17.rows = items3;
    items5[2] = obj17;
    const obj18 = { key: "manage", rows: items4 };
    items5[3] = obj18;
    return items5.filter((rows) => rows.rows.length > 0);
  } else {
    const intl20 = tmp10(1114).intl;
    const tmp36 = removeTarget(4499);
    let obj19 = {
      kind: "action",
      key: "toggle-pause",
      label: intl20.string(pausePreview.paused ? tmp36.ZKd2Cw : tmp36.VHxerm),
      IconComponent: null,
      onPress: null,
    };
    if (pausePreview.paused) {
      let PauseIcon = tmp10(8143).PlayIcon;
    } else {
      PauseIcon = tmp10(9122).PauseIcon;
    }
    obj19.IconComponent = PauseIcon;
    pausePreview = pausePreview.onToggle;
    obj19.onPress = pausePreview;
    obj19 = items1.push(obj19);
  }
}
