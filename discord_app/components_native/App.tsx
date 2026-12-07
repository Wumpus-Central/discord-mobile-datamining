// === Module 16234: App ===

// Module 16234 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5690 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5856 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6549 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8842 */;
import GPlayManagerDefault from "GPlayManager" /* 10418 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10981 */;
import StartupProfilerDefault from "StartupProfiler" /* 11816 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13310 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15186 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15439 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16243 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16249 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16253 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16254 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16263 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16265 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16268 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16376 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16384 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16387 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16390 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16392 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16396 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16398 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16399 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16400 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16402 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16403 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16405 */;
import AppContainerDefault from "AppContainer" /* 16407 */;
import MainNavigatorDefault from "MainNavigator" /* 18078 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16235 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9230);
const ConnectivityIndicatorStateStore = fn(15529);
const RequestReviewStore = fn(15542);
const HexagonCampaignPersistedStore = fn(16236);
const LocalPushNotificationStore = fn(15572);
const PromotionsStore = fn(9559);
const BitRateStore = fn(15897);
const ShareStore = fn(16237);
const PermissionVADStore = fn(16238);
const InteractionModalStore = fn(12324);
const MobileAppDatabaseManager = fn(9732);
const SubscriptionStore = fn(2184);
const AccessibilityStore = fn(5187);
const AnalyticsLogStore = fn(16239);
const PhoneStore = fn(7267);
const ICYMISessionStore = fn(16240);
const MemoryExperiment = fn(16242);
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
    const result = stateFromStores(14474).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16253).terminate();
      const obj = closure_1_1(16253);
      closure_1_1(5690).terminate();
      const obj2 = closure_1_1(5690);
      closure_1_1(10418).terminate();
      const obj3 = closure_1_1(10418);
      closure_1_1(16376).terminate();
      const obj4 = closure_1_1(16376);
      stateFromStores(14474).cleanupRouteManager();
      const obj5 = stateFromStores(14474);
      closure_1_1(16403).terminate();
      const obj6 = closure_1_1(16403);
      closure_1_1(16390).terminate();
      const obj7 = closure_1_1(16390);
      closure_1_1(8842).terminate();
      const obj8 = closure_1_1(8842);
      closure_1_1(16268).terminate();
      const obj9 = closure_1_1(16268);
      closure_1_1(16396).terminate();
      const obj10 = closure_1_1(16396);
      closure_1_1(16398).terminate();
      const obj11 = closure_1_1(16398);
      closure_1_1(16399).terminate();
      const obj12 = closure_1_1(16399);
      closure_1_1(16402).terminate();
      const obj13 = closure_1_1(16402);
      closure_1_1(15439).terminate();
      const obj14 = closure_1_1(15439);
      closure_1_1(16263).terminate();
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
  obj2.profile = stateFromStores(11816).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};