// === Module 16363: App ===

// Module 16363 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5744 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5910 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6604 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8918 */;
import GPlayManagerDefault from "GPlayManager" /* 10494 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11070 */;
import StartupProfilerDefault from "StartupProfiler" /* 11928 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13420 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15303 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15559 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16372 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16378 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16382 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16383 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16392 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16394 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16397 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16505 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16513 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16516 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16519 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16521 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16525 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16528 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16529 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16530 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16532 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16533 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16535 */;
import AppContainerDefault from "AppContainer" /* 16537 */;
import MainNavigatorDefault from "MainNavigator" /* 18221 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16364 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9306);
const ConnectivityIndicatorStateStore = fn(15654);
const RequestReviewStore = fn(15667);
const HexagonCampaignPersistedStore = fn(16365);
const LocalPushNotificationStore = fn(15697);
const PromotionsStore = fn(9634);
const BitRateStore = fn(16026);
const ShareStore = fn(16366);
const PermissionVADStore = fn(16367);
const InteractionModalStore = fn(12445);
const MobileAppDatabaseManager = fn(9807);
const SubscriptionStore = fn(2185);
const AccessibilityStore = fn(5245);
const AnalyticsLogStore = fn(16368);
const PhoneStore = fn(7324);
const ICYMISessionStore = fn(16369);
const MemoryExperiment = fn(16371);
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
    const result = stateFromStores(14584).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16382).terminate();
      const obj = closure_1_1(16382);
      closure_1_1(5744).terminate();
      const obj2 = closure_1_1(5744);
      closure_1_1(10494).terminate();
      const obj3 = closure_1_1(10494);
      closure_1_1(16505).terminate();
      const obj4 = closure_1_1(16505);
      stateFromStores(14584).cleanupRouteManager();
      const obj5 = stateFromStores(14584);
      closure_1_1(16533).terminate();
      const obj6 = closure_1_1(16533);
      closure_1_1(16519).terminate();
      const obj7 = closure_1_1(16519);
      closure_1_1(8918).terminate();
      const obj8 = closure_1_1(8918);
      closure_1_1(16397).terminate();
      const obj9 = closure_1_1(16397);
      closure_1_1(16525).terminate();
      const obj10 = closure_1_1(16525);
      closure_1_1(16528).terminate();
      const obj11 = closure_1_1(16528);
      closure_1_1(16529).terminate();
      const obj12 = closure_1_1(16529);
      closure_1_1(16532).terminate();
      const obj13 = closure_1_1(16532);
      closure_1_1(15559).terminate();
      const obj14 = closure_1_1(15559);
      closure_1_1(16392).terminate();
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
  obj2.profile = stateFromStores(11928).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};