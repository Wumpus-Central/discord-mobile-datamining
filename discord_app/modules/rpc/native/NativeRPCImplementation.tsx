// === Module 16033: NativeRPCImplementation ===

// Module 16033 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7686 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14026 */;
import commands_activitiesDefault from "commands/activities" /* 16093 */;
import audioSessionDefault from "audioSession" /* 16094 */;
import authDefault from "auth" /* 16095 */;
import screenCaptureDefault from "screenCapture" /* 16097 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16098 */;
import toastDefault from "toast" /* 16099 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16101 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16102 */;
import voiceSettingsDefault from "voiceSettings" /* 16114 */;
import userPopoutDefault from "userPopout" /* 16115 */;
import unsupportedDefault from "unsupported" /* 16116 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16117 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16120 */;
import AccessibilityStore from "AccessibilityStore" /* 5152 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5175 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1239 */;
import ThemeStore from "ThemeStore" /* 1192 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1232 */;
import StreamerModeStore from "StreamerModeStore" /* 5208 */;

const merged = Object.assign(fn(16034).crossPlatformCommands);
const activities = Object.assign(commands_activitiesDefault);
const audioSession = Object.assign(audioSessionDefault);
const auth = Object.assign(authDefault);
const screenCapture = Object.assign(screenCaptureDefault);
const setRunsInBackground = Object.assign(setRunsInBackgroundDefault);
const toast = Object.assign(toastDefault);
const frameRelaunchDeepLink = Object.assign(frameRelaunchDeepLinkDefault);
const pictureInPictureInteractive = Object.assign(pictureInPictureInteractiveDefault);
const voiceSettings = Object.assign(voiceSettingsDefault);
const userPopout = Object.assign(userPopoutDefault);
const unsupported = Object.assign(unsupportedDefault);
Object.assign(crossPlatformRPCEventHandlersDefault);
const discordEnvironmentEvents = fn(16119);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16121).screenCaptureEvents);
const merged15 = Object.assign(fn(16122).voiceSettingsEventHandlers);
const obj4 = { server: NativeRPCServerDefault, commands: {}, events: {}, stores: null, transports: null, registerTransportsForEmbeddedPlatform: null };
const items = [ThemeStore, AccessibilityStore, UserSettingsProtoStore, ClientThemesBackgroundStore, CustomThemeMobileStore, StreamerModeStore];
obj4.stores = items;
const items1 = [WebViewPostMessageTransportDefault];
obj4.transports = items1;
obj4.registerTransportsForEmbeddedPlatform = function registerTransportsForEmbeddedPlatform() {

};
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCImplementation.tsx");

export default obj4;