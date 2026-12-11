// === Module 16366: NativeRPCImplementation ===

// Module 16366 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7780 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14315 */;
import commands_activitiesDefault from "commands/activities" /* 16427 */;
import audioSessionDefault from "audioSession" /* 16428 */;
import authDefault from "auth" /* 16429 */;
import screenCaptureDefault from "screenCapture" /* 16431 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16432 */;
import toastDefault from "toast" /* 16433 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16435 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16436 */;
import voiceSettingsDefault from "voiceSettings" /* 16448 */;
import userPopoutDefault from "userPopout" /* 16449 */;
import unsupportedDefault from "unsupported" /* 16450 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16451 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16454 */;
import AccessibilityStore from "AccessibilityStore" /* 5239 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5262 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5294 */;

const merged = Object.assign(fn(16367).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16453);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16455).screenCaptureEvents);
const merged15 = Object.assign(fn(16456).voiceSettingsEventHandlers);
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