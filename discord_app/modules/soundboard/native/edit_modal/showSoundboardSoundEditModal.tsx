// === Module 20598: showSoundboardSoundEditModal ===

// Module 20598 (showSoundboardSoundEditModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  ActionSheetActionCreatorsDefault.hideActionSheet();
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(20599, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};