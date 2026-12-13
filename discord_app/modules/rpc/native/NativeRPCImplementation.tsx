// === Module 16413: NativeRPCImplementation ===

// Module 16413 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7786 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14349 */;
import commands_activitiesDefault from "commands/activities" /* 16474 */;
import audioSessionDefault from "audioSession" /* 16475 */;
import authDefault from "auth" /* 16476 */;
import screenCaptureDefault from "screenCapture" /* 16478 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16479 */;
import toastDefault from "toast" /* 16480 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16482 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16483 */;
import voiceSettingsDefault from "voiceSettings" /* 16495 */;
import userPopoutDefault from "userPopout" /* 16496 */;
import unsupportedDefault from "unsupported" /* 16497 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16498 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16501 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5268 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5300 */;

const merged = Object.assign(fn(16414).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16500);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16502).screenCaptureEvents);
const merged15 = Object.assign(fn(16503).voiceSettingsEventHandlers);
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