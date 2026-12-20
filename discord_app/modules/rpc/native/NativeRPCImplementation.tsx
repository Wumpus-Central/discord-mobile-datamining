// === Module 16730: NativeRPCImplementation ===

// Module 16730 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7856 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14576 */;
import commands_activitiesDefault from "commands/activities" /* 16791 */;
import audioSessionDefault from "audioSession" /* 16792 */;
import authDefault from "auth" /* 16793 */;
import screenCaptureDefault from "screenCapture" /* 16795 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16796 */;
import toastDefault from "toast" /* 16797 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16799 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16800 */;
import voiceSettingsDefault from "voiceSettings" /* 16808 */;
import userPopoutDefault from "userPopout" /* 16809 */;
import unsupportedDefault from "unsupported" /* 16810 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16811 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16814 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5323 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5500 */;

const merged = Object.assign(fn(16731).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16813);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16815).screenCaptureEvents);
const merged15 = Object.assign(fn(16816).voiceSettingsEventHandlers);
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