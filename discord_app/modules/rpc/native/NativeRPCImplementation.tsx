// === Module 16284: NativeRPCImplementation ===

// Module 16284 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7728 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14239 */;
import commands_activitiesDefault from "commands/activities" /* 16345 */;
import audioSessionDefault from "audioSession" /* 16346 */;
import authDefault from "auth" /* 16347 */;
import screenCaptureDefault from "screenCapture" /* 16349 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16350 */;
import toastDefault from "toast" /* 16351 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16353 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16354 */;
import voiceSettingsDefault from "voiceSettings" /* 16366 */;
import userPopoutDefault from "userPopout" /* 16367 */;
import unsupportedDefault from "unsupported" /* 16368 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16369 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16372 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5210 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5243 */;

const merged = Object.assign(fn(16285).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16371);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16373).screenCaptureEvents);
const merged15 = Object.assign(fn(16374).voiceSettingsEventHandlers);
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