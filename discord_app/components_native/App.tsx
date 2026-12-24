// === Module 16819: App ===

// Module 16819 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5907 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6074 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6769 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9109 */;
import GPlayManagerDefault from "GPlayManager" /* 10693 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11515 */;
import StartupProfilerDefault from "StartupProfiler" /* 12368 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13842 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15659 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16003 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16828 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16834 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16838 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16839 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16848 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16850 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16853 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16950 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16958 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16961 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16964 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16966 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16970 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16973 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16974 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16975 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16977 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16978 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16980 */;
import AppContainerDefault from "AppContainer" /* 16982 */;
import MainNavigatorDefault from "MainNavigator" /* 18679 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16820 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9502);
const ConnectivityIndicatorStateStore = fn(16097);
const RequestReviewStore = fn(16119);
const HexagonCampaignPersistedStore = fn(16821);
const LocalPushNotificationStore = fn(16149);
const PromotionsStore = fn(9830);
const BitRateStore = fn(16483);
const ShareStore = fn(16822);
const PermissionVADStore = fn(16823);
const InteractionModalStore = fn(12919);
const MobileAppDatabaseManager = fn(10004);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5399);
const AnalyticsLogStore = fn(16824);
const PhoneStore = fn(7489);
const ICYMISessionStore = fn(16825);
const MemoryExperiment = fn(16827);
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
    const result = stateFromStores(14991).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16838).terminate();
      const obj = closure_1_1(16838);
      closure_1_1(5907).terminate();
      const obj2 = closure_1_1(5907);
      closure_1_1(10693).terminate();
      const obj3 = closure_1_1(10693);
      closure_1_1(16950).terminate();
      const obj4 = closure_1_1(16950);
      stateFromStores(14991).cleanupRouteManager();
      const obj5 = stateFromStores(14991);
      closure_1_1(16978).terminate();
      const obj6 = closure_1_1(16978);
      closure_1_1(16964).terminate();
      const obj7 = closure_1_1(16964);
      closure_1_1(9109).terminate();
      const obj8 = closure_1_1(9109);
      closure_1_1(16853).terminate();
      const obj9 = closure_1_1(16853);
      closure_1_1(16970).terminate();
      const obj10 = closure_1_1(16970);
      closure_1_1(16973).terminate();
      const obj11 = closure_1_1(16973);
      closure_1_1(16974).terminate();
      const obj12 = closure_1_1(16974);
      closure_1_1(16977).terminate();
      const obj13 = closure_1_1(16977);
      closure_1_1(16003).terminate();
      const obj14 = closure_1_1(16003);
      closure_1_1(16848).terminate();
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
  obj2.profile = stateFromStores(12368).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};