// === Module 16366: App ===

// Module 16366 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5744 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5910 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6604 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8919 */;
import GPlayManagerDefault from "GPlayManager" /* 10494 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11077 */;
import StartupProfilerDefault from "StartupProfiler" /* 11930 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13426 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15306 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15562 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16375 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16381 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16385 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16386 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16395 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16397 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16400 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16508 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16516 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16519 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16522 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16524 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16528 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16531 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16532 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16533 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16535 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16536 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16538 */;
import AppContainerDefault from "AppContainer" /* 16540 */;
import MainNavigatorDefault from "MainNavigator" /* 18227 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16367 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9306);
const ConnectivityIndicatorStateStore = fn(15657);
const RequestReviewStore = fn(15670);
const HexagonCampaignPersistedStore = fn(16368);
const LocalPushNotificationStore = fn(15700);
const PromotionsStore = fn(9634);
const BitRateStore = fn(16029);
const ShareStore = fn(16369);
const PermissionVADStore = fn(16370);
const InteractionModalStore = fn(12447);
const MobileAppDatabaseManager = fn(9807);
const SubscriptionStore = fn(2185);
const AccessibilityStore = fn(5245);
const AnalyticsLogStore = fn(16371);
const PhoneStore = fn(7324);
const ICYMISessionStore = fn(16372);
const MemoryExperiment = fn(16374);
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
    const result = stateFromStores(14589).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16385).terminate();
      const obj = closure_1_1(16385);
      closure_1_1(5744).terminate();
      const obj2 = closure_1_1(5744);
      closure_1_1(10494).terminate();
      const obj3 = closure_1_1(10494);
      closure_1_1(16508).terminate();
      const obj4 = closure_1_1(16508);
      stateFromStores(14589).cleanupRouteManager();
      const obj5 = stateFromStores(14589);
      closure_1_1(16536).terminate();
      const obj6 = closure_1_1(16536);
      closure_1_1(16522).terminate();
      const obj7 = closure_1_1(16522);
      closure_1_1(8919).terminate();
      const obj8 = closure_1_1(8919);
      closure_1_1(16400).terminate();
      const obj9 = closure_1_1(16400);
      closure_1_1(16528).terminate();
      const obj10 = closure_1_1(16528);
      closure_1_1(16531).terminate();
      const obj11 = closure_1_1(16531);
      closure_1_1(16532).terminate();
      const obj12 = closure_1_1(16532);
      closure_1_1(16535).terminate();
      const obj13 = closure_1_1(16535);
      closure_1_1(15562).terminate();
      const obj14 = closure_1_1(15562);
      closure_1_1(16395).terminate();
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
  obj2.profile = stateFromStores(11930).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};