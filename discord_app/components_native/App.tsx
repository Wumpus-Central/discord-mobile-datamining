// === Module 16247: App ===

// Module 16247 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5693 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5859 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6552 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8850 */;
import GPlayManagerDefault from "GPlayManager" /* 10428 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10991 */;
import StartupProfilerDefault from "StartupProfiler" /* 11825 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13320 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15199 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15452 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16256 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16262 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16266 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16267 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16276 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16278 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16281 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16389 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16397 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16400 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16403 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16405 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16409 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16411 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16412 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16413 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16415 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16416 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16418 */;
import AppContainerDefault from "AppContainer" /* 16420 */;
import MainNavigatorDefault from "MainNavigator" /* 18092 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16248 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9238);
const ConnectivityIndicatorStateStore = fn(15542);
const RequestReviewStore = fn(15555);
const HexagonCampaignPersistedStore = fn(16249);
const LocalPushNotificationStore = fn(15585);
const PromotionsStore = fn(9567);
const BitRateStore = fn(15910);
const ShareStore = fn(16250);
const PermissionVADStore = fn(16251);
const InteractionModalStore = fn(12334);
const MobileAppDatabaseManager = fn(9739);
const SubscriptionStore = fn(2184);
const AccessibilityStore = fn(5190);
const AnalyticsLogStore = fn(16252);
const PhoneStore = fn(7270);
const ICYMISessionStore = fn(16253);
const MemoryExperiment = fn(16255);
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
    const result = stateFromStores(14482).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16266).terminate();
      const obj = closure_1_1(16266);
      closure_1_1(5693).terminate();
      const obj2 = closure_1_1(5693);
      closure_1_1(10428).terminate();
      const obj3 = closure_1_1(10428);
      closure_1_1(16389).terminate();
      const obj4 = closure_1_1(16389);
      stateFromStores(14482).cleanupRouteManager();
      const obj5 = stateFromStores(14482);
      closure_1_1(16416).terminate();
      const obj6 = closure_1_1(16416);
      closure_1_1(16403).terminate();
      const obj7 = closure_1_1(16403);
      closure_1_1(8850).terminate();
      const obj8 = closure_1_1(8850);
      closure_1_1(16281).terminate();
      const obj9 = closure_1_1(16281);
      closure_1_1(16409).terminate();
      const obj10 = closure_1_1(16409);
      closure_1_1(16411).terminate();
      const obj11 = closure_1_1(16411);
      closure_1_1(16412).terminate();
      const obj12 = closure_1_1(16412);
      closure_1_1(16415).terminate();
      const obj13 = closure_1_1(16415);
      closure_1_1(15452).terminate();
      const obj14 = closure_1_1(15452);
      closure_1_1(16276).terminate();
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
  obj2.profile = stateFromStores(11825).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};