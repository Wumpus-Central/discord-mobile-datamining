// === Module 16334: App ===

// Module 16334 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5744 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5910 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6603 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8913 */;
import GPlayManagerDefault from "GPlayManager" /* 10486 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11057 */;
import StartupProfilerDefault from "StartupProfiler" /* 11915 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13404 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15283 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15537 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16343 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16349 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16353 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16354 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16363 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16365 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16368 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16476 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16484 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16487 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16490 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16492 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16496 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16498 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16499 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16500 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16502 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16503 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16505 */;
import AppContainerDefault from "AppContainer" /* 16507 */;
import MainNavigatorDefault from "MainNavigator" /* 18182 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16335 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9301);
const ConnectivityIndicatorStateStore = fn(15631);
const RequestReviewStore = fn(15644);
const HexagonCampaignPersistedStore = fn(16336);
const LocalPushNotificationStore = fn(15674);
const PromotionsStore = fn(9629);
const BitRateStore = fn(15997);
const ShareStore = fn(16337);
const PermissionVADStore = fn(16338);
const InteractionModalStore = fn(12430);
const MobileAppDatabaseManager = fn(9801);
const SubscriptionStore = fn(2185);
const AccessibilityStore = fn(5243);
const AnalyticsLogStore = fn(16339);
const PhoneStore = fn(7323);
const ICYMISessionStore = fn(16340);
const MemoryExperiment = fn(16342);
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
    const result = stateFromStores(14567).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16353).terminate();
      const obj = closure_1_1(16353);
      closure_1_1(5744).terminate();
      const obj2 = closure_1_1(5744);
      closure_1_1(10486).terminate();
      const obj3 = closure_1_1(10486);
      closure_1_1(16476).terminate();
      const obj4 = closure_1_1(16476);
      stateFromStores(14567).cleanupRouteManager();
      const obj5 = stateFromStores(14567);
      closure_1_1(16503).terminate();
      const obj6 = closure_1_1(16503);
      closure_1_1(16490).terminate();
      const obj7 = closure_1_1(16490);
      closure_1_1(8913).terminate();
      const obj8 = closure_1_1(8913);
      closure_1_1(16368).terminate();
      const obj9 = closure_1_1(16368);
      closure_1_1(16496).terminate();
      const obj10 = closure_1_1(16496);
      closure_1_1(16498).terminate();
      const obj11 = closure_1_1(16498);
      closure_1_1(16499).terminate();
      const obj12 = closure_1_1(16499);
      closure_1_1(16502).terminate();
      const obj13 = closure_1_1(16502);
      closure_1_1(15537).terminate();
      const obj14 = closure_1_1(15537);
      closure_1_1(16363).terminate();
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
  obj2.profile = stateFromStores(11915).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};