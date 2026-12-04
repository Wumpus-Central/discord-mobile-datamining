// === Module 16107: App ===

// Module 16107 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5718 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5884 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6575 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8870 */;
import GPlayManagerDefault from "GPlayManager" /* 10332 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10894 */;
import StartupProfilerDefault from "StartupProfiler" /* 11726 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13207 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15073 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15326 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16116 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16122 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16126 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16127 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16136 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16138 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16141 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16248 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16256 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16259 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16262 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16264 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16268 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16270 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16271 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16272 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16274 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16275 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16277 */;
import AppContainerDefault from "AppContainer" /* 16279 */;
import MainNavigatorDefault from "MainNavigator" /* 17954 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16108 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9257);
const ConnectivityIndicatorStateStore = fn(15415);
const RequestReviewStore = fn(15428);
const HexagonCampaignPersistedStore = fn(16109);
const LocalPushNotificationStore = fn(15447);
const PromotionsStore = fn(9587);
const BitRateStore = fn(15770);
const ShareStore = fn(16110);
const PermissionVADStore = fn(16111);
const InteractionModalStore = fn(12236);
const MobileAppDatabaseManager = fn(9760);
const SubscriptionStore = fn(2183);
const AccessibilityStore = fn(5219);
const AnalyticsLogStore = fn(16112);
const PhoneStore = fn(7293);
const ICYMISessionStore = fn(16113);
const MemoryExperiment = fn(16115);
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
    const result = stateFromStores(14366).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16126).terminate();
      const obj = closure_1_1(16126);
      closure_1_1(5718).terminate();
      const obj2 = closure_1_1(5718);
      closure_1_1(10332).terminate();
      const obj3 = closure_1_1(10332);
      closure_1_1(16248).terminate();
      const obj4 = closure_1_1(16248);
      stateFromStores(14366).cleanupRouteManager();
      const obj5 = stateFromStores(14366);
      closure_1_1(16275).terminate();
      const obj6 = closure_1_1(16275);
      closure_1_1(16262).terminate();
      const obj7 = closure_1_1(16262);
      closure_1_1(8870).terminate();
      const obj8 = closure_1_1(8870);
      closure_1_1(16141).terminate();
      const obj9 = closure_1_1(16141);
      closure_1_1(16268).terminate();
      const obj10 = closure_1_1(16268);
      closure_1_1(16270).terminate();
      const obj11 = closure_1_1(16270);
      closure_1_1(16271).terminate();
      const obj12 = closure_1_1(16271);
      closure_1_1(16274).terminate();
      const obj13 = closure_1_1(16274);
      closure_1_1(15326).terminate();
      const obj14 = closure_1_1(15326);
      closure_1_1(16136).terminate();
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
  obj2.profile = stateFromStores(11726).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};