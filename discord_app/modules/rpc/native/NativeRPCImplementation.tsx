// === Module 16669: NativeRPCImplementation ===

// Module 16669 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7884 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14506 */;
import commands_activitiesDefault from "commands/activities" /* 16730 */;
import audioSessionDefault from "audioSession" /* 16731 */;
import authDefault from "auth" /* 16732 */;
import screenCaptureDefault from "screenCapture" /* 16734 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16735 */;
import toastDefault from "toast" /* 16736 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16738 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16739 */;
import voiceSettingsDefault from "voiceSettings" /* 16747 */;
import userPopoutDefault from "userPopout" /* 16748 */;
import unsupportedDefault from "unsupported" /* 16749 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16750 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16753 */;
import AccessibilityStore from "AccessibilityStore" /* 5328 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5351 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5528 */;

const merged = Object.assign(fn(16670).crossPlatformCommands);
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
const discordEnvironmentEvents = fn(16752);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(fn(16754).screenCaptureEvents);
const merged15 = Object.assign(fn(16755).voiceSettingsEventHandlers);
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