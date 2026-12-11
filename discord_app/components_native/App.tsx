// === Module 16316: App ===

// Module 16316 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5741 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5907 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6600 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8902 */;
import GPlayManagerDefault from "GPlayManager" /* 10477 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11046 */;
import StartupProfilerDefault from "StartupProfiler" /* 11902 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13387 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15268 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15522 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16325 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16331 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16335 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16336 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16345 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16347 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16350 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16458 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16466 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16469 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16472 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16474 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16478 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16480 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16481 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16482 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16484 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16485 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16487 */;
import AppContainerDefault from "AppContainer" /* 16489 */;
import MainNavigatorDefault from "MainNavigator" /* 18161 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16317 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9290);
const ConnectivityIndicatorStateStore = fn(15614);
const RequestReviewStore = fn(15627);
const HexagonCampaignPersistedStore = fn(16318);
const LocalPushNotificationStore = fn(15657);
const PromotionsStore = fn(9618);
const BitRateStore = fn(15979);
const ShareStore = fn(16319);
const PermissionVADStore = fn(16320);
const InteractionModalStore = fn(12413);
const MobileAppDatabaseManager = fn(9790);
const SubscriptionStore = fn(2185);
const AccessibilityStore = fn(5239);
const AnalyticsLogStore = fn(16321);
const PhoneStore = fn(7318);
const ICYMISessionStore = fn(16322);
const MemoryExperiment = fn(16324);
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
    const result = stateFromStores(14550).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16335).terminate();
      const obj = closure_1_1(16335);
      closure_1_1(5741).terminate();
      const obj2 = closure_1_1(5741);
      closure_1_1(10477).terminate();
      const obj3 = closure_1_1(10477);
      closure_1_1(16458).terminate();
      const obj4 = closure_1_1(16458);
      stateFromStores(14550).cleanupRouteManager();
      const obj5 = stateFromStores(14550);
      closure_1_1(16485).terminate();
      const obj6 = closure_1_1(16485);
      closure_1_1(16472).terminate();
      const obj7 = closure_1_1(16472);
      closure_1_1(8902).terminate();
      const obj8 = closure_1_1(8902);
      closure_1_1(16350).terminate();
      const obj9 = closure_1_1(16350);
      closure_1_1(16478).terminate();
      const obj10 = closure_1_1(16478);
      closure_1_1(16480).terminate();
      const obj11 = closure_1_1(16480);
      closure_1_1(16481).terminate();
      const obj12 = closure_1_1(16481);
      closure_1_1(16484).terminate();
      const obj13 = closure_1_1(16484);
      closure_1_1(15522).terminate();
      const obj14 = closure_1_1(15522);
      closure_1_1(16345).terminate();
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
  obj2.profile = stateFromStores(11902).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};