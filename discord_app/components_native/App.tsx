// === Module 16942: App ===

// Module 16942 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5908 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6075 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6770 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9107 */;
import GPlayManagerDefault from "GPlayManager" /* 10692 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11533 */;
import StartupProfilerDefault from "StartupProfiler" /* 12464 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13930 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15796 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16127 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16951 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16957 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16961 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16962 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16971 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16973 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16976 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 17070 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 17078 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 17081 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 17084 */;
import SoundboardManagerDefault from "SoundboardManager" /* 17086 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 17090 */;
import ICYMIManagerDefault from "ICYMIManager" /* 17093 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 17094 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 17095 */;
import SessionAdManagerDefault from "SessionAdManager" /* 17097 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 17098 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 17100 */;
import AppContainerDefault from "AppContainer" /* 17102 */;
import MainNavigatorDefault from "MainNavigator" /* 18757 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16943 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9501);
const ConnectivityIndicatorStateStore = fn(12210);
const RequestReviewStore = fn(16240);
const HexagonCampaignPersistedStore = fn(16944);
const LocalPushNotificationStore = fn(16270);
const PromotionsStore = fn(9829);
const BitRateStore = fn(16606);
const ShareStore = fn(16945);
const PermissionVADStore = fn(16946);
const InteractionModalStore = fn(13011);
const MobileAppDatabaseManager = fn(10003);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5399);
const AnalyticsLogStore = fn(16947);
const PhoneStore = fn(7490);
const ICYMISessionStore = fn(16948);
const MemoryExperiment = fn(16950);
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
    const result = stateFromStores(15076).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16961).terminate();
      const obj = closure_1_1(16961);
      closure_1_1(5908).terminate();
      const obj2 = closure_1_1(5908);
      closure_1_1(10692).terminate();
      const obj3 = closure_1_1(10692);
      closure_1_1(17070).terminate();
      const obj4 = closure_1_1(17070);
      stateFromStores(15076).cleanupRouteManager();
      const obj5 = stateFromStores(15076);
      closure_1_1(17098).terminate();
      const obj6 = closure_1_1(17098);
      closure_1_1(17084).terminate();
      const obj7 = closure_1_1(17084);
      closure_1_1(9107).terminate();
      const obj8 = closure_1_1(9107);
      closure_1_1(16976).terminate();
      const obj9 = closure_1_1(16976);
      closure_1_1(17090).terminate();
      const obj10 = closure_1_1(17090);
      closure_1_1(17093).terminate();
      const obj11 = closure_1_1(17093);
      closure_1_1(17094).terminate();
      const obj12 = closure_1_1(17094);
      closure_1_1(17097).terminate();
      const obj13 = closure_1_1(17097);
      closure_1_1(16127).terminate();
      const obj14 = closure_1_1(16127);
      closure_1_1(16971).terminate();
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
  obj2.profile = stateFromStores(12464).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};