// === Module 11779: transitionToStream ===

// Module 11779 (transitionToStream)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9016 */;
import ChannelStore from "ChannelStore" /* 5003 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/go_live/utils/transitionToStream.native.tsx");

export default function transitionToStream(channelId) {
  const channel = ChannelStore.getChannel(channelId.channelId);
  if (null != channel) {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    ModalActionCreatorsDefault.popAll();
    PrivateChannelCallUtils.openGuildVoiceModal(channel, "Go Live");
  }
};