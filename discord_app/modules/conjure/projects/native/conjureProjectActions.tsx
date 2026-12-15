// discord_app/modules/conjure/projects/native/conjureProjectActions.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4443 from "../../intl/ConjureUntranslated.messages.js";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import CopyIcon from "../../../../design/components/Icon/native/redesign/generated/CopyIcon.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import ConjureActionCreators from "../ConjureActionCreators.tsx";
import conjureRemoveApp from "../conjureRemoveApp.tsx";
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import UserStore from "../../../../stores/UserStore.tsx";
import ConjureConnectionStore_mod from "../../connection/ConjureConnectionStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

require = fn;
let closure_12 = async function _importIntoProject(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: "JSON" };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_3 = tmp5;
          closure_2 = tmp2;
          closure_130_0 = id;
          closure_130_1 = closure_1;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          c4 = 1;
          c5 = 1;
          const obj5 = { value: require("ConjureArchivePicker").pickConjureArchive(), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        closure_130_2 = value;
        if (null == closure_130_2) {
          c5 = 3;
        } else {
          closure_130_4 = closure_131_0(closure_131_2[5]).describeConjureArchiveRejection(closure_130_2);
          if (null != closure_130_4) {
            closure_131_0(closure_131_2[6]).presentError(closure_130_4);
            const obj = closure_131_0(closure_131_2[6]);
          }
          const obj10 = closure_131_0(closure_131_2[5]);
        }
        const obj8 = { key: "ConjureImportOverwrite", title: null, content: null, confirmText: null, onConfirm: null };
        const intl = closure_131_0(closure_131_2[8]).intl;
        const obj9 = { name: closure_130_0.name };
        obj8.title = intl.formatToPlainString(closure_131_1(closure_131_2[9])["Gm+u1+"], obj9);
        const intl2 = closure_131_0(closure_131_2[8]).intl;
        obj8.content = intl2.string(closure_131_1(closure_131_2[9]).M7H3sJ);
        const intl3 = closure_131_0(closure_131_2[8]).intl;
        obj8.confirmText = intl3.string(closure_131_1(closure_131_2[9]).gFHykw);
        closure_130_3 = closure_131_3(async () => {
          closure_1 = tmp3;
          if (closure_2_1 != null) {
            closure_2_1();
          }
          await closure_0(tmp24[10]).importProjectArchive(id.id, closure_2_2.bytes, closure_2_2.name);
          if (1 === tmp7) {
            c3 = 0;
            closure_128_0 = tmp24;
            id(tmp24[6]).presentError(id(tmp24[10]).describeImportFailure(closure_128_0));
            c5 = 3;
            id(tmp24[10]);
            id(tmp24[6]);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c3 = 0;
          }
          return value;
        });
        obj8.onConfirm = function onConfirm() {
          const self = this;
          const apply = closure_1_3.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        };
        closure_131_0(closure_131_2[7]).showConfirmModal(obj8);
        const obj2 = closure_131_0(closure_131_2[7]);
      }
    } catch (tmp33) {
      c5 = tmp;
      throw tmp33;
    }
  }
};
function deleteConjureProject(project, removeTarget) {
  _require = project;
  if (null == removeTarget) {
    const obj3 = { key: "ConjureProjectDelete", title: null, content: null, confirmText: null, onConfirm: null };
    let intl = require("util").intl;
    const obj4 = { name: project.name };
    obj3.title = intl.formatToPlainString(_modDef4443.CJBhb2, obj4);
    const intl2 = require("util").intl;
    obj3.content = intl2.string(_modDef4443["0OmrVn"]);
    const intl3 = require("util").intl;
    obj3.confirmText = intl3.string(require("util").t.oyYWHE);
    obj3.onConfirm = function onConfirm() {
      const result = ConjureActionCreators.deleteProjectInBackground(project.id, () => {
        const intl = project(1113).intl;
        return project(6016).presentError(intl.string(closure_1_1(4443)["0XDHob"]));
      });
    };
    require("AlertModal").showConfirmModal(obj3);
    const obj2 = require("AlertModal");
  } else {
    const obj = { project, target: removeTarget, action: "delete" };
    openConjureRemoveAppAlertDefault(obj);
  }
}
let closure_14 = async function _loadConjureProjectActions(arg0) {
  let project = arg0;
  c3 = 0;
  c4 = 0;
  return (async (arg0) => {
    closure_1 = tmp2;
    closure_129_0 = project;
    await require("conjureAdminUnpublish").loadConjureAdminUnpublishLookup(project.project);
    let obj = {};
    const merged = Object.assign(closure_129_0);
    obj.removeTarget = closure_130_0(closure_130_2[14]).readConjureRemoveTarget(closure_129_0.project);
    return (function conjureProjectActions(project) {
      project = project.project;
      const muted = project.muted;
      const removeTarget = project.removeTarget;
      ({ openChat: closure_3, onOpenSettings } = project);
      currentUser = undefined;
      ({ onRemix, onMove } = project);
      const tmp2 = closure_11(project);
      items = [];
      let intl = project(removeTarget[8]).intl;
      const tmp6 = muted(removeTarget[9]);
      if (muted) {
        let s9rCuH = tmp6.s9rCuH;
        let tmp8 = tmp5;
      } else {
        s9rCuH = tmp6["a+i/As"];
        tmp8 = tmp5;
      }
      let obj = { label: intl.string(s9rCuH), IconComponent: null, action: null };
      if (muted) {
        let BellSlashIcon = tmp3(tmp4[17]).BellIcon;
      } else {
        BellSlashIcon = tmp3(tmp4[18]).BellSlashIcon;
      }
      obj.IconComponent = BellSlashIcon;
      obj.action = function action() {
        return closure_2_0(7885).setConjureProjectMuted(project.id, !muted);
      };
      items.push(obj);
      if (closure_10(project)) {
        const obj2 = { label: null, IconComponent: null, action: null };
        const intl2 = tmp3(tmp4[8]).intl;
        obj2.label = intl2.string(tmp8(tmp4[9]).XWgAfc);
        obj2.IconComponent = tmp3(tmp4[20]).PaperPlusIcon;
        obj2.action = onRemix;
        items.push(obj2);
      }
      if (tmp2) {
        let obj3 = { label: null, IconComponent: null, action: null };
        const intl3 = tmp3(tmp4[8]).intl;
        obj3.label = intl3.string(tmp8(tmp4[9]).J9OF2X);
        obj3.IconComponent = tmp3(tmp4[21]).ArrowAngleRightUpIcon;
        obj3.action = onMove;
        items.push(obj3);
      }
      const obj4 = { label: null, IconComponent: null, action: null };
      const intl4 = tmp3(tmp4[8]).intl;
      obj4.label = intl4.string(tmp8(removeTarget[9]).WsEEP7);
      obj4.IconComponent = project(removeTarget[22]).DownloadIcon;
      obj4.action = function action() {
        if (closure_1_3 != null) {
          tmp2();
        }
        closure_2_5(project.id);
        const intl = closure_2_0(1113).intl;
        closure_2_6(project.id, intl.string(closure_2_1(4443).oU20rd));
      };
      items.push(obj4);
      if (tmp2) {
        const obj5 = { label: null, IconComponent: null, action: null };
        const intl5 = tmp3(tmp4[8]).intl;
        obj5.label = intl5.string(tmp8(tmp4[9]).rWGY3e);
        obj5.IconComponent = tmp3(tmp4[23]).FileUpIcon;
        obj5.action = function action() {
          (function importIntoProject() {
            const self = this;
            const apply = closure_1_12.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(project, closure_1_3).catch(() => {
            const intl = project(1113).intl;
            project(6016).presentError(intl.string(muted(4443)["Q+l4Hv"]));
          });
        };
        items.push(obj5);
      }
      const obj6 = { label: null, IconComponent: null, action: null };
      const intl6 = tmp3(tmp4[8]).intl;
      obj6.label = intl6.string(tmp8(removeTarget[9])["nm/zuU"]);
      obj6.IconComponent = project(removeTarget[24]).IdIcon;
      obj6.action = function action() {
        closure_2_0(7765).copy(project.id);
        const obj = closure_2_0(7765);
        const obj3 = { text: null, icon: null };
        const intl = closure_2_0(1113).intl;
        obj3.text = intl.string(closure_2_1(4443).CmfaZG);
        obj3.icon = closure_2_0(6035).CopyIcon;
        closure_2_1(6017).open("CONJURE_PROJECT_ID_COPIED", obj3);
      };
      items.push(obj6);
      let tmp15 = closure_9(project);
      if (tmp15) {
        tmp15 = null != onOpenSettings;
      }
      if (tmp15) {
        currentUser = currentUser.getCurrentUser();
        let id;
        if (currentUser != null) {
          id = currentUser.id;
        }
        tmp15 = !accessRefused.isAccessRefused(project.id, id);
      }
      if (tmp15) {
        const obj7 = { label: null, IconComponent: null, action: null };
        const intl7 = tmp3(tmp4[8]).intl;
        obj7.label = intl7.string(tmp8(tmp4[9]).FzfmQ8);
        obj7.IconComponent = tmp3(tmp4[25]).SettingsIcon;
        obj7.action = onOpenSettings;
        items.push(obj7);
      }
      let result1 = closure_11(project);
      if (result1) {
        result1 = tmp3(tmp4[14]).isPublishedConjureUserApp(project, publishStatus.getPublishStatus(project.id));
        const tmp3Result = tmp3(tmp4[14]);
      }
      if (result1) {
        const obj8 = { label: null, IconComponent: null, destructive: true, action: null };
        const intl8 = tmp3(tmp4[8]).intl;
        obj8.label = intl8.string(tmp8(tmp4[9]).jYAR58);
        obj8.IconComponent = tmp3(tmp4[26]).EyeSlashIcon;
        obj8.action = function action() {
          return closure_2_1(19211)(project);
        };
        items.push(obj8);
      }
      const result = project(removeTarget[28]).conjureAdminUnpublishTarget(project, removeTarget);
      currentUser = result;
      if (null != result) {
        const obj9 = { label: null, IconComponent: null, destructive: true, action: null };
        const intl9 = tmp3(tmp4[8]).intl;
        obj9.label = intl9.string(tmp8(tmp4[9]).mS61Dm);
        obj9.IconComponent = tmp3(tmp4[26]).EyeSlashIcon;
        obj9.action = function action() {
          return closure_2_1(19314)({ project, target, action: "remove" });
        };
        items.push(obj9);
      }
      if (tmp2) {
        const obj10 = { label: null, IconComponent: null, destructive: true, action: null };
        const intl10 = tmp3(tmp4[8]).intl;
        obj10.label = intl10.string(tmp3(tmp4[8]).t.oyYWHE);
        obj10.IconComponent = tmp3(tmp4[29]).TrashIcon;
        obj10.action = function action() {
          closure_2_13(project, removeTarget);
        };
        items.push(obj10);
      }
      return items;
    })(obj);
  })();
};
let ConjureConnectionStore = fn(7928);
({ ensureConnection: hasOwnProperty, sendUserMessage: closure_6 } = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const ConjureProjectStore = fn(5486);
({ canPublishProject: closure_9, canRemixProject: closure_10, isProjectOwner: closure_11 } = ConjureProjectStore);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectActions.tsx");

export function exportConjureProject(project, fn) {
  if (fn != null) {
    fn();
  }
  hasOwnProperty(project.id);
  const intl = util.intl;
  timestampProducer(project.id, intl.string(_modDef4443.oU20rd));
}
export function importConjureProject(project, arg1) {
  (function importIntoProject() {
    const self = this;
    const apply = closure_1_12.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  })(project, arg1).catch(() => {
    const intl = project(1113).intl;
    project(6016).presentError(intl.string(muted(4443)["Q+l4Hv"]));
  });
}
export function copyConjureProjectId(project) {
  ClipboardUtils.copy(project.id);
  const obj3 = { text: null, icon: null };
  const intl = util.intl;
  obj3.text = intl.string(_modDef4443.CmfaZG);
  obj3.icon = CopyIcon.CopyIcon;
  ToastActionCreatorsDefault.open("CONJURE_PROJECT_ID_COPIED", obj3);
}
export function canUnpublishConjureUserApp(project) {
  let result = closure_1_11(project);
  if (result) {
    result = conjureRemoveApp.isPublishedConjureUserApp(
      project,
      ConjurePublishStatusStore.getPublishStatus(project.id),
    );
  }
  return result;
}
export { deleteConjureProject };
export function loadConjureProjectActions() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
