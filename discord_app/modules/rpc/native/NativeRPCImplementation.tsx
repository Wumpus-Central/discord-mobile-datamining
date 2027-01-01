// === Module 17025: NativeRPCImplementation ===

// Module 17025 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7960 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14928 */;
import commands_activitiesDefault from "commands/activities" /* 17086 */;
import audioSessionDefault from "audioSession" /* 17087 */;
import authDefault from "auth" /* 17088 */;
import screenCaptureDefault from "screenCapture" /* 17090 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 17091 */;
import toastDefault from "toast" /* 17092 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 17094 */;
import voiceSettingsDefault from "voiceSettings" /* 17095 */;
import userPopoutDefault from "userPopout" /* 17096 */;
import unsupportedDefault from "unsupported" /* 17097 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 17098 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 17101 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5600 */;

const merged = Object.assign(fn(17026).crossPlatformCommands);
const activities = Object.assign(commands_activitiesDefault);
const audioSession = Object.assign(audioSessionDefault);
const auth = Object.assign(authDefault);
const screenCapture = Object.assign(screenCaptureDefault);
const setRunsInBackground = Object.assign(setRunsInBackgroundDefault);
const toast = Object.assign(toastDefault);
const frameRelaunchDeepLink = Object.assign(frameRelaunchDeepLinkDefault);
const voiceSettings = Object.assign(voiceSettingsDefault);
const userPopout = Object.assign(userPopoutDefault);
const unsupported = Object.assign(unsupportedDefault);
Object.assign(crossPlatformRPCEventHandlersDefault);
const discordEnvironmentEvents = fn(17100);
const merged12 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged13 = Object.assign(fn(17102).screenCaptureEvents);
const merged14 = Object.assign(fn(17103).voiceSettingsEventHandlers);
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