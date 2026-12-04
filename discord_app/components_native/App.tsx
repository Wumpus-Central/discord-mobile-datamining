// === Module 16106: App ===

// Module 16106 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5718 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5884 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6574 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8869 */;
import GPlayManagerDefault from "GPlayManager" /* 10331 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10893 */;
import StartupProfilerDefault from "StartupProfiler" /* 11725 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13206 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15072 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15325 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16115 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16121 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16125 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16126 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16135 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16137 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16140 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16247 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16255 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16258 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16261 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16263 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16267 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16269 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16270 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16271 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16273 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16274 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16276 */;
import AppContainerDefault from "AppContainer" /* 16278 */;
import MainNavigatorDefault from "MainNavigator" /* 17952 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16107 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9256);
const ConnectivityIndicatorStateStore = fn(15414);
const RequestReviewStore = fn(15427);
const HexagonCampaignPersistedStore = fn(16108);
const LocalPushNotificationStore = fn(15446);
const PromotionsStore = fn(9586);
const BitRateStore = fn(15769);
const ShareStore = fn(16109);
const PermissionVADStore = fn(16110);
const InteractionModalStore = fn(12235);
const MobileAppDatabaseManager = fn(9759);
const SubscriptionStore = fn(2183);
const AccessibilityStore = fn(5219);
const AnalyticsLogStore = fn(16111);
const PhoneStore = fn(7291);
const ICYMISessionStore = fn(16112);
const MemoryExperiment = fn(16114);
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("components_native/App.tsx");

export default function App() {
  const renderApp = TTITrackerDefault.renderApp;
  renderApp.record();
  const effect = noop.useEffect(() => {
    AccessibilityManagerDefault.init();
    AccessibilityFocusLockManagerDefault.initialize();
    SystemTelecomManagerDefault.initialize();
    AccessibilityCallManagerDefault.initialize();
    NotificationTokenManagerDefault.initialize();
    ForegroundServiceManagerDefault.initialize();
    VoiceNotificationManagerDefault.initialize();
    SentMessageIntentsHandlerDefault.init();
    UserSettingsProtoManagerDefault.init();
    NativeRPCServerManagerDefault.init();
    GPlayManagerDefault.initialize();
    MobileVoiceOverlayLifecycleManagerDefault.initialize();
    EmbeddedActivitiesNativeManagerDefault.initialize();
    FramesNativeManagerDefault.initialize();
    MediaPlayerMuteManagerDefault.initialize();
    MediaPlayerManagerDefault.initialize();
    SoundboardManagerDefault.initialize();
    VoiceMessagesPlaybackManagerDefault.initialize();
    MobileNativeUpdateStore.ensureInitialized();
    ICYMIManagerDefault.initialize();
    GameRelationshipManagerDefault.initialize();
    CollectiblesMarketingManagerDefault.initialize();
    SessionAdManagerDefault.initialize();
    VoiceEngineStreamingManagerDefault.initialize();
    TouchEventAnalyticsManagerDefault.initialize();
    if (obj25.isIOS()) {
      IosImageTypesManagerDefault.initialize();
      const tmpResult = IosImageTypesManagerDefault;
    }
    obj25 = stateFromStores(1381);
    const result = stateFromStores(14365).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16125).terminate();
      const obj = closure_1_1(16125);
      closure_1_1(5718).terminate();
      const obj2 = closure_1_1(5718);
      closure_1_1(10331).terminate();
      const obj3 = closure_1_1(10331);
      closure_1_1(16247).terminate();
      const obj4 = closure_1_1(16247);
      stateFromStores(14365).cleanupRouteManager();
      const obj5 = stateFromStores(14365);
      closure_1_1(16274).terminate();
      const obj6 = closure_1_1(16274);
      closure_1_1(16261).terminate();
      const obj7 = closure_1_1(16261);
      closure_1_1(8869).terminate();
      const obj8 = closure_1_1(8869);
      closure_1_1(16140).terminate();
      const obj9 = closure_1_1(16140);
      closure_1_1(16267).terminate();
      const obj10 = closure_1_1(16267);
      closure_1_1(16269).terminate();
      const obj11 = closure_1_1(16269);
      closure_1_1(16270).terminate();
      const obj12 = closure_1_1(16270);
      closure_1_1(16273).terminate();
      const obj13 = closure_1_1(16273);
      closure_1_1(15325).terminate();
      const obj14 = closure_1_1(15325);
      closure_1_1(16135).terminate();
    };
  }, []);
  let stateFromStores;
  items = [AuthenticationStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => AuthenticationStore.isAuthenticated());
  const items1 = [stateFromStores];
  const effect1 = noop.useEffect(() => {
    if (stateFromStores) {
      const token = AuthenticationStore.getToken();
      if (null == token) {
        const _Error = Error;
        const error = new Error("Authenticated without a token");
        throw error;
      } else {
        AuthenticationActionCreatorsDefault.startSession(token);
        LocalMessageCacheManagerDefault.initialize();
        if (obj3.isAndroid()) {
          const androidNotificationPermission = NotificationPermissionUtil.requestAndroidNotificationPermission();
          const tmp8Result = NotificationPermissionUtil;
        }
        return () => {
          closure_1_1(dependencyMap[50]).terminate();
        };
      }
    }
  }, items1);
  const effect2 = noop.useEffect(() => {
    TTITrackerDefault.wasAuthenticated = AuthenticationStore.isAuthenticated();
  }, []);
  const effect3 = noop.useEffect(() => {
    const renderAppEffect = TTITrackerDefault.renderAppEffect;
    return renderAppEffect.record();
  }, []);
  let obj2 = { profile: null, children: null };
  let obj = stateFromStores(504);
  obj2.profile = stateFromStores(11725).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};