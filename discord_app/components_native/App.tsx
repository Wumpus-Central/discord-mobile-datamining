// === Module 16807: App ===

// Module 16807 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5905 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6072 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6767 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9105 */;
import GPlayManagerDefault from "GPlayManager" /* 10688 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11510 */;
import StartupProfilerDefault from "StartupProfiler" /* 12360 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13832 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15646 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15990 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16816 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16822 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16826 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16827 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16836 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16838 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16841 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16938 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16946 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16949 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16952 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16954 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16958 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16961 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16962 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16963 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16965 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16966 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16968 */;
import AppContainerDefault from "AppContainer" /* 16970 */;
import MainNavigatorDefault from "MainNavigator" /* 18665 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16808 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9497);
const ConnectivityIndicatorStateStore = fn(16086);
const RequestReviewStore = fn(16107);
const HexagonCampaignPersistedStore = fn(16809);
const LocalPushNotificationStore = fn(16137);
const PromotionsStore = fn(9825);
const BitRateStore = fn(16471);
const ShareStore = fn(16810);
const PermissionVADStore = fn(16811);
const InteractionModalStore = fn(12909);
const MobileAppDatabaseManager = fn(9999);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5397);
const AnalyticsLogStore = fn(16812);
const PhoneStore = fn(7487);
const ICYMISessionStore = fn(16813);
const MemoryExperiment = fn(16815);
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
    obj25 = stateFromStores(1383);
    const result = stateFromStores(14979).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16826).terminate();
      const obj = closure_1_1(16826);
      closure_1_1(5905).terminate();
      const obj2 = closure_1_1(5905);
      closure_1_1(10688).terminate();
      const obj3 = closure_1_1(10688);
      closure_1_1(16938).terminate();
      const obj4 = closure_1_1(16938);
      stateFromStores(14979).cleanupRouteManager();
      const obj5 = stateFromStores(14979);
      closure_1_1(16966).terminate();
      const obj6 = closure_1_1(16966);
      closure_1_1(16952).terminate();
      const obj7 = closure_1_1(16952);
      closure_1_1(9105).terminate();
      const obj8 = closure_1_1(9105);
      closure_1_1(16841).terminate();
      const obj9 = closure_1_1(16841);
      closure_1_1(16958).terminate();
      const obj10 = closure_1_1(16958);
      closure_1_1(16961).terminate();
      const obj11 = closure_1_1(16961);
      closure_1_1(16962).terminate();
      const obj12 = closure_1_1(16962);
      closure_1_1(16965).terminate();
      const obj13 = closure_1_1(16965);
      closure_1_1(15990).terminate();
      const obj14 = closure_1_1(15990);
      closure_1_1(16836).terminate();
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
  obj2.profile = stateFromStores(12360).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};