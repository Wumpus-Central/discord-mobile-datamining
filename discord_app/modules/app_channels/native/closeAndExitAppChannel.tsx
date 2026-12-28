// === Module 14284: closeAndExitAppChannel ===

// Module 14284 (closeAndExitAppChannel)
import router_utils from "router_utils" /* 1100 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import useAppChannelClosed from "useAppChannelClosed" /* 14285 */;
import closeFrameDefault from "closeFrame" /* 14287 */;
import getAppChannelExitDestinationDefault from "getAppChannelExitDestination" /* 14290 */;
import FramesStore from "FramesStore" /* 5579 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;

require = fn;
const Routes = fn(1071).Routes;
const makeFrameId = fn(5580).makeFrameId;
const size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/closeAndExitAppChannel.tsx");

export default function closeAndExitAppChannel(id, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const frameId = obj.frameId;
  if (null != frameId) {
    if (null != frameId) {
      const result = useAppChannelClosed.markAppChannelExiting(frameId);
      closeFrameDefault(frameId);
    }
    if (true === obj.exit) {
      if (false !== obj.isNavigationScreen) {
        const navigation = obj.navigation;
        let canGoBackResult;
        if (navigation != null) {
          canGoBackResult = navigation.canGoBack();
        }
        if (canGoBackResult) {
          const navigation2 = obj.navigation;
          navigation2.goBack();
        }
      }
      const tmp12 = getAppChannelExitDestinationDefault(id);
      if (null != tmp12.guildId) {
        if (null != tmp12.channelId) {
          router_utils.transitionToGuild(tmp12.guildId, tmp12.channelId);
        }
      }
      router_utils.transitionTo(Routes.ME);
    }
  } else {
    const obj6 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: null, guildId: null };
    ({ id: obj5.channelId, guild_id: obj5.guildId } = id);
    const first = FramesStore.getFramesForSurface(obj6)[0];
    if (null != first) {
      id = first.id;
    } else {
      id = null;
      if (null != id.application_id) {
        id = makeFrameId(id.application_id, obj6);
      }
    }
  }
};