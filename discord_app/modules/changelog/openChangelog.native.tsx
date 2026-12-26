// === Module 20704: openChangelog ===

// Module 20704 (openChangelog)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ChangelogConstants from "ChangelogConstants" /* 5301 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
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
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(18185, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}