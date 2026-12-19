// discord_app/modules/rpc/server/commands/crossPlatformRPCCommands.tsx
import Constants from "../../../../Constants.tsx";
import unavailableCommand from "../../helpers/unavailableCommand.tsx";
import applicationDefault from "application.tsx";
import certifiedDevicesDefault from "certifiedDevices.tsx";
import channelsDefault from "channels.tsx";
import commands_configDefault from "config.tsx";
import commands_confirmModalDefault from "confirmModal.tsx";
import contextDefault from "context.tsx";
import gameProfileDefault from "gameProfile.tsx";
import guildsDefault from "guilds.tsx";
import imagesDefault from "images.tsx";
import invitesDefault from "invites.tsx";
import linksDefault from "links.tsx";
import logsDefault from "logs.tsx";
import networkingDefault from "networking.tsx";
import providersDefault from "providers.tsx";
import relationshipsDefault from "relationships.tsx";
import setActivityDefault from "setActivity.tsx";
import setOrientationLockStateDefault from "setOrientationLockState.tsx";
import merged17Default from "store.tsx";
import subscriptionsDefault from "subscriptions.tsx";
import commands_userProfileDefault from "userProfile.tsx";
import usersDefault from "users.tsx";
import userSettingsDefault from "userSettings.tsx";
import platformBehaviorsDefault from "platformBehaviors.tsx";
import soundboardDefault from "soundboard.tsx";
import commands_conjureDevicePermissionsDefault from "conjureDevicePermissions.tsx";
import conjureLivePreviewDefault from "conjureLivePreview.tsx";
import conjureVoiceDefault from "conjureVoice.tsx";
import activitiesDefault from "activities.tsx";
import questsDefault from "quests.tsx";
import voiceChannelChatDefault from "voiceChannelChat.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

({
  GET_LOCAL_CLIPS,
  REQUEST_LOCAL_CLIPS_ACCESS,
  READ_LOCAL_CLIP_VIDEO,
  CREATE_LOCAL_CLIP,
  END_LOCAL_CLIPS_SESSION,
  SAVE_LOCAL_CLIP_EXPORT,
} = Constants.RPCCommands);
const application = Object.assign(applicationDefault);
const certifiedDevices = Object.assign(certifiedDevicesDefault);
const channels = Object.assign(channelsDefault);
const config = Object.assign(commands_configDefault);
const confirmModal = Object.assign(commands_confirmModalDefault);
const context = Object.assign(contextDefault);
const gameProfile = Object.assign(gameProfileDefault);
const guilds = Object.assign(guildsDefault);
const images = Object.assign(imagesDefault);
const invites = Object.assign(invitesDefault);
const links = Object.assign(linksDefault);
const logs = Object.assign(logsDefault);
const networking = Object.assign(networkingDefault);
const providers = Object.assign(providersDefault);
const relationships = Object.assign(relationshipsDefault);
const setActivity = Object.assign(setActivityDefault);
const setOrientationLockState = Object.assign(setOrientationLockStateDefault);
const merged17 = Object.assign(merged17Default);
const subscriptions = Object.assign(subscriptionsDefault);
const userProfile = Object.assign(commands_userProfileDefault);
const users = Object.assign(usersDefault);
const userSettings = Object.assign(userSettingsDefault);
const platformBehaviors = Object.assign(platformBehaviorsDefault);
const soundboard = Object.assign(soundboardDefault);
const conjureDevicePermissions = Object.assign(commands_conjureDevicePermissionsDefault);
const conjureLivePreview = Object.assign(conjureLivePreviewDefault);
const conjureVoice = Object.assign(conjureVoiceDefault);
const activities = Object.assign(activitiesDefault);
const quests = Object.assign(questsDefault);
const voiceChannelChat = Object.assign(voiceChannelChatDefault);
const result = size.fileFinishedImporting("modules/rpc/server/commands/crossPlatformRPCCommands.tsx");

export const crossPlatformCommands = {
  [GET_LOCAL_CLIPS]: unavailableCommand.unsupportedCommand,
  [REQUEST_LOCAL_CLIPS_ACCESS]: unavailableCommand.unsupportedCommand,
  [READ_LOCAL_CLIP_VIDEO]: unavailableCommand.unsupportedCommand,
  [CREATE_LOCAL_CLIP]: unavailableCommand.unsupportedCommand,
  [END_LOCAL_CLIPS_SESSION]: unavailableCommand.unsupportedCommand,
  [SAVE_LOCAL_CLIP_EXPORT]: unavailableCommand.unsupportedCommand,
};
