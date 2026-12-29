// === Module 16927: NativeRPCImplementation ===

// Module 16927 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7958 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14817 */;
import commands_activitiesDefault from "commands/activities" /* 16988 */;
import audioSessionDefault from "audioSession" /* 16989 */;
import authDefault from "auth" /* 16990 */;
import screenCaptureDefault from "screenCapture" /* 16992 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16993 */;
import toastDefault from "toast" /* 16994 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16996 */;
import voiceSettingsDefault from "voiceSettings" /* 16997 */;
import userPopoutDefault from "userPopout" /* 16998 */;
import unsupportedDefault from "unsupported" /* 16999 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 17000 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 17003 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5600 */;

const merged = Object.assign(fn(16928).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(17002);
const merged12 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged13 = Object.assign(fn(17004).screenCaptureEvents);
const merged14 = Object.assign(fn(17005).voiceSettingsEventHandlers);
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