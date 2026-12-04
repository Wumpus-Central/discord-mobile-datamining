// === Module 16157: NativeRPCImplementation ===

// Module 16157 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7756 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14131 */;
import commands_activitiesDefault from "commands/activities" /* 16217 */;
import audioSessionDefault from "audioSession" /* 16218 */;
import authDefault from "auth" /* 16219 */;
import screenCaptureDefault from "screenCapture" /* 16221 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16222 */;
import toastDefault from "toast" /* 16223 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16225 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16226 */;
import voiceSettingsDefault from "voiceSettings" /* 16238 */;
import userPopoutDefault from "userPopout" /* 16239 */;
import unsupportedDefault from "unsupported" /* 16240 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16241 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16244 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5242 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5275 */;

const merged = Object.assign(fn(16158).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16243);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16245).screenCaptureEvents);
const merged15 = Object.assign(fn(16246).voiceSettingsEventHandlers);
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