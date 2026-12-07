// === Module 20141: openChangelog ===

// Module 20141 (openChangelog)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ChangelogConstants from "ChangelogConstants" /* 5088 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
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
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(17597, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}