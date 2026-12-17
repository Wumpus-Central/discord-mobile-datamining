// === Module 16496: App ===

// Module 16496 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5828 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5995 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6689 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9004 */;
import GPlayManagerDefault from "GPlayManager" /* 10583 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11166 */;
import StartupProfilerDefault from "StartupProfiler" /* 12019 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13575 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15434 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15690 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16505 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16511 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16515 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16516 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16525 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16527 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16530 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16634 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16642 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16645 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16649 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16651 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16655 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16658 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16659 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16660 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16662 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16663 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16665 */;
import AppContainerDefault from "AppContainer" /* 16667 */;
import MainNavigatorDefault from "MainNavigator" /* 18371 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16497 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9395);
const ConnectivityIndicatorStateStore = fn(15786);
const RequestReviewStore = fn(15799);
const HexagonCampaignPersistedStore = fn(16498);
const LocalPushNotificationStore = fn(15829);
const PromotionsStore = fn(9723);
const BitRateStore = fn(16160);
const ShareStore = fn(16499);
const PermissionVADStore = fn(16500);
const InteractionModalStore = fn(12644);
const MobileAppDatabaseManager = fn(9897);
const SubscriptionStore = fn(2187);
const AccessibilityStore = fn(5316);
const AnalyticsLogStore = fn(16501);
const PhoneStore = fn(7409);
const ICYMISessionStore = fn(16502);
const MemoryExperiment = fn(16504);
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
    obj25 = stateFromStores(1382);
    const result = stateFromStores(14716).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16515).terminate();
      const obj = closure_1_1(16515);
      closure_1_1(5828).terminate();
      const obj2 = closure_1_1(5828);
      closure_1_1(10583).terminate();
      const obj3 = closure_1_1(10583);
      closure_1_1(16634).terminate();
      const obj4 = closure_1_1(16634);
      stateFromStores(14716).cleanupRouteManager();
      const obj5 = stateFromStores(14716);
      closure_1_1(16663).terminate();
      const obj6 = closure_1_1(16663);
      closure_1_1(16649).terminate();
      const obj7 = closure_1_1(16649);
      closure_1_1(9004).terminate();
      const obj8 = closure_1_1(9004);
      closure_1_1(16530).terminate();
      const obj9 = closure_1_1(16530);
      closure_1_1(16655).terminate();
      const obj10 = closure_1_1(16655);
      closure_1_1(16658).terminate();
      const obj11 = closure_1_1(16658);
      closure_1_1(16659).terminate();
      const obj12 = closure_1_1(16659);
      closure_1_1(16662).terminate();
      const obj13 = closure_1_1(16662);
      closure_1_1(15690).terminate();
      const obj14 = closure_1_1(15690);
      closure_1_1(16525).terminate();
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
  obj2.profile = stateFromStores(12019).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};