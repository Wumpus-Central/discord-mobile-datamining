// === Module 16505: NativeRPCImplementation ===

// Module 16505 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7856 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14438 */;
import commands_activitiesDefault from "commands/activities" /* 16566 */;
import audioSessionDefault from "audioSession" /* 16567 */;
import authDefault from "auth" /* 16568 */;
import screenCaptureDefault from "screenCapture" /* 16570 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16571 */;
import toastDefault from "toast" /* 16572 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16574 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16575 */;
import voiceSettingsDefault from "voiceSettings" /* 16587 */;
import userPopoutDefault from "userPopout" /* 16588 */;
import unsupportedDefault from "unsupported" /* 16589 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16590 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16593 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5334 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5366 */;

const merged = Object.assign(fn(16506).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16592);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16594).screenCaptureEvents);
const merged15 = Object.assign(fn(16595).voiceSettingsEventHandlers);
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