// === Module 16228: NativeRPCImplementation ===

// Module 16228 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7727 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14195 */;
import commands_activitiesDefault from "commands/activities" /* 16288 */;
import audioSessionDefault from "audioSession" /* 16289 */;
import authDefault from "auth" /* 16290 */;
import screenCaptureDefault from "screenCapture" /* 16292 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16293 */;
import toastDefault from "toast" /* 16294 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16296 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16297 */;
import voiceSettingsDefault from "voiceSettings" /* 16309 */;
import userPopoutDefault from "userPopout" /* 16310 */;
import unsupportedDefault from "unsupported" /* 16311 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16312 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16315 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5210 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5243 */;

const merged = Object.assign(fn(16229).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16314);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16316).screenCaptureEvents);
const merged15 = Object.assign(fn(16317).voiceSettingsEventHandlers);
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