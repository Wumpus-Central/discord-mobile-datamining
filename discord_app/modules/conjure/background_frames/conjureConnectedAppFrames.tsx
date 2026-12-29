// discord_app/modules/conjure/background_frames/conjureConnectedAppFrames.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import getChannelIdForEmbeddedSurfaceDefault from "../../embedded_apps/utils/getChannelIdForEmbeddedSurface.tsx";
import useChannelName from "../../channel/useChannelName.tsx";
import getGuildIdForEmbeddedSurfaceDefault from "../../embedded_apps/utils/getGuildIdForEmbeddedSurface.tsx";
import showVoiceChannelCallDefault from "../../voice_channel_apps/showVoiceChannelCall.native.tsx";
import conjurePinnedUseModeFrame from "conjurePinnedUseModeFrame.tsx";
import validateConjureAppFrame from "../../rpc/helpers/validateConjureAppFrame.tsx";
import conjureBackgroundFrameRules from "conjureBackgroundFrameRules.tsx";
import frameRunsInBackgroundDefault from "../../frames/frameRunsInBackground.tsx";
import VoiceChannelAppActionCreators from "../../voice_channel_apps/VoiceChannelAppActionCreators.tsx";
import conjureBackgroundFramePlatformDefault from "conjureBackgroundFramePlatform.native.tsx";
import conjureBackgroundFrames from "conjureBackgroundFrames.tsx";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import FramesStore from "../../frames/FramesStore.tsx";
import UnsyncedUserSettingsStore from "../../user_settings/UnsyncedUserSettingsStore.tsx";
import VoiceChannelAppStore from "../../voice_channel_apps/VoiceChannelAppStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureBuilderPreviewStore from "../preview/ConjureBuilderPreviewStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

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
    isConjureApplicationResult =
      applicationId.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL;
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
  return require("initialize").useStateFromStores(
    items,
    () => {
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
    },
    items1,
  );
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
