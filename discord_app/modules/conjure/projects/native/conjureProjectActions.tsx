// discord_app/modules/conjure/projects/native/conjureProjectActions.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import CopyIcon from "../../../../design/components/Icon/native/redesign/generated/CopyIcon.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import ConjureActionCreators from "../ConjureActionCreators.tsx";
import conjureRemoveApp from "../conjureRemoveApp.tsx";
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_8 = async function _importIntoProject(arg0) {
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
      return { value: "JSON", done: null };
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
        const obj6 = { value, done: true };
        return obj6;
      } else {
        closure_130_2 = value;
        if (null == closure_130_2) {
          c5 = 3;
        } else {
          closure_130_4 = closure_131_0(closure_131_2[4]).describeConjureArchiveRejection(closure_130_2);
          if (null != closure_130_4) {
            closure_131_0(closure_131_2[5]).presentError(closure_130_4);
            const obj = closure_131_0(closure_131_2[5]);
          }
          const obj11 = closure_131_0(closure_131_2[4]);
        }
        const obj8 = {
          key: "ConjureImportOverwrite",
          title: null,
          content: null,
          confirmText: null,
          variant: "destructive",
          onConfirm: null,
        };
        const intl = closure_131_0(closure_131_2[7]).intl;
        const obj9 = { name: closure_130_0.name };
        obj8.title = intl.formatToPlainString(closure_131_1(closure_131_2[8])["Gm+u1+"], obj9);
        const intl2 = closure_131_0(closure_131_2[7]).intl;
        const obj10 = { fileName: closure_130_2.name };
        obj8.content = intl2.formatToPlainString(closure_131_1(closure_131_2[8]).M7H3sJ, obj10);
        const intl3 = closure_131_0(closure_131_2[7]).intl;
        obj8.confirmText = intl3.string(closure_131_1(closure_131_2[8]).gFHykw);
        closure_130_3 = closure_131_3(async () => {
          closure_1 = tmp3;
          if (closure_2_1 != null) {
            closure_2_1();
          }
          await closure_0(tmp24[9]).importProjectArchive(id.id, closure_2_2.bytes, closure_2_2.name);
          if (1 === tmp7) {
            c3 = 0;
            closure_128_0 = tmp24;
            id(tmp24[5]).presentError(id(tmp24[9]).describeImportFailure(closure_128_0));
            c5 = 3;
            id(tmp24[9]);
            id(tmp24[5]);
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
        closure_131_0(closure_131_2[6]).showConfirmModal(obj8);
        const obj2 = closure_131_0(closure_131_2[6]);
      }
    } catch (tmp34) {
      c5 = tmp;
      throw tmp34;
    }
  }
};
const ConjureConnectionStore = fn(8053);
({ ensureConnection: closure_4, sendUserMessage: hasOwnProperty } = ConjureConnectionStore);
const isProjectOwner = fn(5552).isProjectOwner;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectActions.tsx");

export function exportConjureProject(project, fn) {
  if (fn != null) {
    fn();
  }
  React4(project.id);
  const intl = util.intl;
  hasOwnProperty(project.id, intl.string(_modDef4499.oU20rd));
}
export function importConjureProject(project, dependencyMap) {
  (function importIntoProject() {
    const self = this;
    const apply = closure_1_8.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  })(project, dependencyMap).catch(() => {
    const intl = require("util").intl;
    require("ToastUtils").presentError(intl.string(_modDef4499["Q+l4Hv"]));
  });
}
export function copyConjureProjectId(project) {
  ClipboardUtils.copy(project.id);
  const obj3 = { text: null, icon: null };
  const intl = util.intl;
  obj3.text = intl.string(_modDef4499.CmfaZG);
  obj3.icon = CopyIcon.CopyIcon;
  ToastActionCreatorsDefault.open("CONJURE_PROJECT_ID_COPIED", obj3);
}
export function canUnpublishConjureUserApp(project) {
  let result = isProjectOwner(project);
  if (result) {
    result = conjureRemoveApp.isPublishedConjureUserApp(
      project,
      ConjurePublishStatusStore.getPublishStatus(project.id),
    );
  }
  return result;
}
export function deleteConjureProject(project, removeTarget) {
  _require = project;
  if (null == removeTarget) {
    const obj3 = { key: "ConjureProjectDelete", title: null, content: null, confirmText: null, onConfirm: null };
    let intl = require("util").intl;
    const obj4 = { name: project.name };
    obj3.title = intl.formatToPlainString(_modDef4499.CJBhb2, obj4);
    const intl2 = require("util").intl;
    obj3.content = intl2.string(_modDef4499["0OmrVn"]);
    const intl3 = require("util").intl;
    obj3.confirmText = intl3.string(require("util").t.oyYWHE);
    obj3.onConfirm = function onConfirm() {
      const result = ConjureActionCreators.deleteProjectInBackground(project.id, () => {
        const intl = project(1114).intl;
        return project(6116).presentError(intl.string(closure_1_1(4499)["0XDHob"]));
      });
    };
    require("AlertModal").showConfirmModal(obj3);
    const obj2 = require("AlertModal");
  } else {
    const obj = { project, target: removeTarget, action: "delete" };
    openConjureRemoveAppAlertDefault(obj);
  }
}
