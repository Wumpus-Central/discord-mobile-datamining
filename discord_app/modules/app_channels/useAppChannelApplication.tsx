// === Module 7907: useAppChannelApplication ===

// Module 7907 (useAppChannelApplication)
import Constants from "Constants" /* 1071 */;
import ApplicationActionCreators from "ApplicationActionCreators" /* 7836 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import size from "module_2" /* 2 */;

const ChannelTypes = Constants.ChannelTypes;
const result = size.fileFinishedImporting("modules/app_channels/useAppChannelApplication.tsx");

export function useAppChannelApplication(channel) {
  application_id = conjureDMAppChannel.useDMAppChannelApplicationId(channel);
  let type;
  if (channel != null) {
    type = channel.type;
  }
  if (type === ChannelTypes.GUILD_APP) {
    application_id = channel.application_id;
  }
  return ApplicationActionCreators.useApplication(application_id).data;
}