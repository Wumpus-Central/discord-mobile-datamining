// === Module 15667: AddFriendModalActionCreators ===

// Module 15667 (AddFriendModalActionCreators)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import UserStore from "UserStore" /* 1392 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("components_native/add_friend/AddFriendModalActionCreators.tsx");

export default {
  openAddFriendModalDeeplink() {
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(15668, dependencyMap.paths));
  },
  openAddFriendModal(sourceMetadata) {
    if (null != UserStore.getCurrentUser()) {
      const obj2 = { sourceMetadata };
      ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(15668, dependencyMap.paths), obj2);
    }
  }
};