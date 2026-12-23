// === Module 16858: NativeRPCImplementation ===

// Module 16858 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7954 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14738 */;
import commands_activitiesDefault from "commands/activities" /* 16919 */;
import audioSessionDefault from "audioSession" /* 16920 */;
import authDefault from "auth" /* 16921 */;
import screenCaptureDefault from "screenCapture" /* 16923 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16924 */;
import toastDefault from "toast" /* 16925 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16927 */;
import voiceSettingsDefault from "voiceSettings" /* 16928 */;
import userPopoutDefault from "userPopout" /* 16929 */;
import unsupportedDefault from "unsupported" /* 16930 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16931 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16934 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5420 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5597 */;

const merged = Object.assign(fn(16859).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16933);
const merged12 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged13 = Object.assign(fn(16935).screenCaptureEvents);
const merged14 = Object.assign(fn(16936).voiceSettingsEventHandlers);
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