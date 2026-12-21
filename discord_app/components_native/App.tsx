// === Module 16684: App ===

// Module 16684 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5809 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5976 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6671 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8991 */;
import GPlayManagerDefault from "GPlayManager" /* 10574 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11396 */;
import StartupProfilerDefault from "StartupProfiler" /* 12246 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13715 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15530 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15873 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16693 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16699 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16703 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16704 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16713 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16715 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16718 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16823 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16831 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16834 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16837 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16839 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16843 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16846 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16847 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16848 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16850 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16851 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16853 */;
import AppContainerDefault from "AppContainer" /* 16855 */;
import MainNavigatorDefault from "MainNavigator" /* 18550 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16685 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9383);
const ConnectivityIndicatorStateStore = fn(15969);
const RequestReviewStore = fn(15989);
const HexagonCampaignPersistedStore = fn(16686);
const LocalPushNotificationStore = fn(16019);
const PromotionsStore = fn(9711);
const BitRateStore = fn(16348);
const ShareStore = fn(16687);
const PermissionVADStore = fn(16688);
const InteractionModalStore = fn(12794);
const MobileAppDatabaseManager = fn(9885);
const SubscriptionStore = fn(2187);
const AccessibilityStore = fn(5300);
const AnalyticsLogStore = fn(16689);
const PhoneStore = fn(7391);
const ICYMISessionStore = fn(16690);
const MemoryExperiment = fn(16692);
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
    const result = stateFromStores(14862).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16703).terminate();
      const obj = closure_1_1(16703);
      closure_1_1(5809).terminate();
      const obj2 = closure_1_1(5809);
      closure_1_1(10574).terminate();
      const obj3 = closure_1_1(10574);
      closure_1_1(16823).terminate();
      const obj4 = closure_1_1(16823);
      stateFromStores(14862).cleanupRouteManager();
      const obj5 = stateFromStores(14862);
      closure_1_1(16851).terminate();
      const obj6 = closure_1_1(16851);
      closure_1_1(16837).terminate();
      const obj7 = closure_1_1(16837);
      closure_1_1(8991).terminate();
      const obj8 = closure_1_1(8991);
      closure_1_1(16718).terminate();
      const obj9 = closure_1_1(16718);
      closure_1_1(16843).terminate();
      const obj10 = closure_1_1(16843);
      closure_1_1(16846).terminate();
      const obj11 = closure_1_1(16846);
      closure_1_1(16847).terminate();
      const obj12 = closure_1_1(16847);
      closure_1_1(16850).terminate();
      const obj13 = closure_1_1(16850);
      closure_1_1(15873).terminate();
      const obj14 = closure_1_1(15873);
      closure_1_1(16713).terminate();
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
  obj2.profile = stateFromStores(12246).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};