// === Module 12287: conjureConnectedAppFrames ===

// Module 12287 (conjureConnectedAppFrames)
import initialize from "initialize" /* 504 */;
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import getChannelIdForEmbeddedSurfaceDefault from "getChannelIdForEmbeddedSurface" /* 5588 */;
import useChannelName from "useChannelName" /* 6023 */;
import getGuildIdForEmbeddedSurfaceDefault from "getGuildIdForEmbeddedSurface" /* 7969 */;
import showVoiceChannelCallDefault from "showVoiceChannelCall" /* 11261 */;
import conjurePinnedUseModeFrame from "conjurePinnedUseModeFrame" /* 12290 */;
import validateConjureAppFrame from "validateConjureAppFrame" /* 12291 */;
import conjureBackgroundFrameRules from "conjureBackgroundFrameRules" /* 12298 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 12299 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 12300 */;
import conjureBackgroundFramePlatformDefault from "conjureBackgroundFramePlatform" /* 12301 */;
import conjureBackgroundFrames from "conjureBackgroundFrames" /* 12310 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import FramesStore from "FramesStore" /* 5579 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import VoiceChannelAppStore from "VoiceChannelAppStore" /* 12288 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildStore from "GuildStore" /* 5262 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 12289 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;

const require = globalThis.__r;

require = fn;
function isConjureConnectedAppFrame(applicationId) {
  let isConjureApplicationResult = validateConjureAppFrame.isConjureApplication(applicationId.applicationId);
  if (isConjureApplicationResult) {
    isConjureApplicationResult = applicationId.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY;
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = applicationId.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO;
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = applicationId.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL;
  }
  if (isConjureApplicationResult) {
    let tmp5 = null != conjurePinnedUseModeFrame.getConjurePinnedUseModeProjectId(applicationId);
    if (tmp5) {
      tmp5 = ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== applicationId.applicationId;
    }
    if (!tmp5) {
      tmp5 = !conjureBackgroundFrameRules.isBuilderPreviewFrame(applicationId);
      const tmpResult2 = conjureBackgroundFrameRules;
    }
    isConjureApplicationResult = tmp5;
    const tmpResult = conjurePinnedUseModeFrame;
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = frameRunsInBackgroundDefault(applicationId, UnsyncedUserSettingsStore);
  }
  return isConjureApplicationResult;
}
function getConnectedConjureAppFrameIds() {
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter(isConjureConnectedAppFrame);
  return found.map((id) => id.id);
}
const FrameIntent = fn(5580).FrameIntent;
let items = [FramesStore, UnsyncedUserSettingsStore, ApplicationStore, ConjureProjectStore, ConjureBuilderPreviewStore];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjureConnectedAppFrames.tsx");

export const CONNECTED_CONJURE_APP_STORES = items;
export { isConjureConnectedAppFrame };
export { getConnectedConjureAppFrameIds };
export function useConnectedConjureAppFrameIds() {
  const conjurePinnedUseModeVersion = conjurePinnedUseModeFrame.useConjurePinnedUseModeVersion();
  items = [conjurePinnedUseModeVersion];
  return initialize.useStateFromStoresArray(items, getConnectedConjureAppFrameIds, items);
}
export function useConjureConnectedAppOriginLabel(stateFromStores) {
  _require = stateFromStores;
  const conjurePinnedUseModeVersion = require("conjurePinnedUseModeFrame").useConjurePinnedUseModeVersion();
  let obj = require("conjurePinnedUseModeFrame");
  items = [ChannelStore, GuildStore, UserStore, RelationshipStore];
  const items1 = [stateFromStores, conjurePinnedUseModeVersion];
  return require("initialize").useStateFromStores(items, () => {
    if (null == stateFromStores) {
      return null;
    } else {
      if (null != obj.getConjurePinnedUseModeProjectId(stateFromStores)) {
        const intl = util.intl;
        return intl.string(_modDef4499.UPLaGM);
      } else {
        const channel = ChannelStore.getChannel(getChannelIdForEmbeddedSurfaceDefault(stateFromStores.surface));
        if (null == channel) {
          return null;
        } else {
          const tmp8Result = useChannelName;
          const channelName = tmp8Result.computeChannelName(channel, UserStore, RelationshipStore, true);
          if (0 === channelName.length) {
            return null;
          } else {
            const guild = GuildStore.getGuild(getGuildIdForEmbeddedSurfaceDefault(stateFromStores.surface));
            let name;
            if (guild != null) {
              name = guild.name;
            }
            let combined = channelName;
            if (null != name) {
              combined = channelName;
              if (name.length > 0) {
                const _HermesInternal = HermesInternal;
                combined = "" + name + " \u00B7 " + channelName;
              }
            }
            return combined;
          }
        }
      }
      obj = conjurePinnedUseModeFrame;
    }
  }, items1);
}
export function openConnectedConjureAppFrame(stateFromStores) {
  const mainFrame = FramesStore.getMainFrame();
  let id;
  if (mainFrame != null) {
    id = mainFrame.id;
  }
  if (id === stateFromStores.id) {
    if (obj.isActivityPopoutOpen()) {
      return conjureBackgroundFramePlatformDefault.focusMainSlotFrame(stateFromStores.id);
    }
    obj = conjureBackgroundFramePlatformDefault;
  }
  if (stateFromStores.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL) {
    const channelId = stateFromStores.surface.channelId;
    if (!VoiceChannelAppStore.isAppVisible(channelId, true)) {
      const result = VoiceChannelAppActionCreators.toggleVoiceChannelAppSurface(channelId);
      const tmp6Result = VoiceChannelAppActionCreators;
    }
    showVoiceChannelCallDefault(channelId);
    let flag = true;
  } else {
    flag = conjureBackgroundFrames.returnToConjureFrameSurface(stateFromStores);
    const tmp6Result2 = conjureBackgroundFrames;
  }
  let flag3 = flag;
  if (id === stateFromStores.id) {
    if (stateFromStores.intent === FrameIntent.MAIN) {
      conjureBackgroundFramePlatformDefault.focusMainSlotFrame(stateFromStores.id);
      flag3 = true;
    } else {
      flag3 = flag;
    }
  }
  return flag3;
}