// === Module 20684: openChangelog ===

// Module 20684 (openChangelog)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ChangelogConstants from "ChangelogConstants" /* 5299 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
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
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(18170, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}