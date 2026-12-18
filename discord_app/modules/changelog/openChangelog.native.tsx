// === Module 20600: openChangelog ===

// Module 20600 (openChangelog)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ChangelogConstants from "ChangelogConstants" /* 5230 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const CHANGELOG_MODAL_KEY = ChangelogConstants.CHANGELOG_MODAL_KEY;
const result = size.fileFinishedImporting("modules/changelog/openChangelog.native.tsx");

export function openChangelog() {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = false;
  }
  let isModalOpenResult = !flag;
  if (!flag) {
    isModalOpenResult = NavigationRouteUtils.isModalOpen();
  }
  if (!isModalOpenResult) {
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(17990, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}