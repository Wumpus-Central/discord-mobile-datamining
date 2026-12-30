// discord_app/modules/app_channels/useAppChannelApplication.tsx
import Constants from "../../Constants.tsx";
import ApplicationActionCreators from "../applications/ApplicationActionCreators.tsx";
import conjureDMAppChannel from "../conjure/app_channel/conjureDMAppChannel.tsx";
import size from "../../../_runtime/metro/00002__.js";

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
