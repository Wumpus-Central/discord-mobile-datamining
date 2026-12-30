// === Module 16990: NativeRPCImplementation ===

// Module 16990 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7960 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14834 */;
import commands_activitiesDefault from "commands/activities" /* 17051 */;
import audioSessionDefault from "audioSession" /* 17052 */;
import authDefault from "auth" /* 17053 */;
import screenCaptureDefault from "screenCapture" /* 17055 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 17056 */;
import toastDefault from "toast" /* 17057 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 17059 */;
import voiceSettingsDefault from "voiceSettings" /* 17060 */;
import userPopoutDefault from "userPopout" /* 17061 */;
import unsupportedDefault from "unsupported" /* 17062 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 17063 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 17066 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5600 */;

const merged = Object.assign(fn(16991).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(17065);
const merged12 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged13 = Object.assign(fn(17067).screenCaptureEvents);
const merged14 = Object.assign(fn(17068).voiceSettingsEventHandlers);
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