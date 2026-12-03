// === Module 16088: NativeRPCImplementation ===

// Module 16088 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7689 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14065 */;
import commands_activitiesDefault from "commands/activities" /* 16148 */;
import audioSessionDefault from "audioSession" /* 16149 */;
import authDefault from "auth" /* 16150 */;
import screenCaptureDefault from "screenCapture" /* 16152 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16153 */;
import toastDefault from "toast" /* 16154 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16156 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16157 */;
import voiceSettingsDefault from "voiceSettings" /* 16169 */;
import userPopoutDefault from "userPopout" /* 16170 */;
import unsupportedDefault from "unsupported" /* 16171 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16172 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16175 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5178 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1239 */;
import ThemeStore from "ThemeStore" /* 1192 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1232 */;
import StreamerModeStore from "StreamerModeStore" /* 5211 */;

const merged = Object.assign(fn(16089).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16174);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16176).screenCaptureEvents);
const merged15 = Object.assign(fn(16177).voiceSettingsEventHandlers);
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