// === Module 20516: openChangelog ===

// Module 20516 (openChangelog)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ChangelogConstants from "ChangelogConstants" /* 5218 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5487 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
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
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(17872, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}