// === Module 16492: NativeRPCImplementation ===

// Module 16492 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7850 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14428 */;
import commands_activitiesDefault from "commands/activities" /* 16553 */;
import audioSessionDefault from "audioSession" /* 16554 */;
import authDefault from "auth" /* 16555 */;
import screenCaptureDefault from "screenCapture" /* 16557 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16558 */;
import toastDefault from "toast" /* 16559 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16561 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16562 */;
import voiceSettingsDefault from "voiceSettings" /* 16574 */;
import userPopoutDefault from "userPopout" /* 16575 */;
import unsupportedDefault from "unsupported" /* 16576 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16577 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16580 */;
import AccessibilityStore from "AccessibilityStore" /* 5308 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5331 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5363 */;

const merged = Object.assign(fn(16493).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16579);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16581).screenCaptureEvents);
const merged15 = Object.assign(fn(16582).voiceSettingsEventHandlers);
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