// === Module 11521: AddImageDescriptionModalActionCreators ===

// Module 11521 (AddImageDescriptionModalActionCreators)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

const require = fn;
const ADD_IMAGE_DESCRIPTION_MODAL_KEY = "ADD_IMAGE_DESCRIPTION_MODAL_KEY";
const size = fn(2);
const result = size.fileFinishedImporting("modules/image_upload/native/AddImageDescriptionModalActionCreators.tsx");

export function openImageDescriptionModal(onSave) {
  onSave = onSave.onSave;
  const merged = Object.assign(onSave, Object.assign({ onSave: 0 }));
  ActionSheetActionCreatorsDefault.hideActionSheet();
  const obj3 = {};
  const obj2 = ModalActionCreatorsDefault;
  const merged1 = Object.assign(merged);
  obj3.onSave = function onSave(arg0) {
    onSave(arg0);
    ModalActionCreatorsDefault.popWithKey(ADD_IMAGE_DESCRIPTION_MODAL_KEY);
  };
  obj2.pushLazy(asyncGeneratorStep(async () => {
    await v3(paths[4])(paths[3], paths.paths);
    return value.ImageDescriptionModal;
  }), obj3, ADD_IMAGE_DESCRIPTION_MODAL_KEY);
}