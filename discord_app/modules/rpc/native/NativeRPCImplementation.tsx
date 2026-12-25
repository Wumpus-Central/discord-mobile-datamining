// === Module 16871: NativeRPCImplementation ===

// Module 16871 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7957 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14750 */;
import commands_activitiesDefault from "commands/activities" /* 16932 */;
import audioSessionDefault from "audioSession" /* 16933 */;
import authDefault from "auth" /* 16934 */;
import screenCaptureDefault from "screenCapture" /* 16936 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16937 */;
import toastDefault from "toast" /* 16938 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16940 */;
import voiceSettingsDefault from "voiceSettings" /* 16941 */;
import userPopoutDefault from "userPopout" /* 16942 */;
import unsupportedDefault from "unsupported" /* 16943 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16944 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16947 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5599 */;

const merged = Object.assign(fn(16872).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16946);
const merged12 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged13 = Object.assign(fn(16948).screenCaptureEvents);
const merged14 = Object.assign(fn(16949).voiceSettingsEventHandlers);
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