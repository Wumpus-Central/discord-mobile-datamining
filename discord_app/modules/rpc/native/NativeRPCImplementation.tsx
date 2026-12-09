// === Module 16324: NativeRPCImplementation ===

// Module 16324 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7746 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14271 */;
import commands_activitiesDefault from "commands/activities" /* 16385 */;
import audioSessionDefault from "audioSession" /* 16386 */;
import authDefault from "auth" /* 16387 */;
import screenCaptureDefault from "screenCapture" /* 16389 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16390 */;
import toastDefault from "toast" /* 16391 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16393 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16394 */;
import voiceSettingsDefault from "voiceSettings" /* 16406 */;
import userPopoutDefault from "userPopout" /* 16407 */;
import unsupportedDefault from "unsupported" /* 16408 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16409 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16412 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5228 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5260 */;

const merged = Object.assign(fn(16325).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16411);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16413).screenCaptureEvents);
const merged15 = Object.assign(fn(16414).voiceSettingsEventHandlers);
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