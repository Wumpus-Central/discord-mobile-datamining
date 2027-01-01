// === Module 16977: App ===

// Module 16977 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5908 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6075 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6770 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9108 */;
import GPlayManagerDefault from "GPlayManager" /* 10694 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11711 */;
import StartupProfilerDefault from "StartupProfiler" /* 12591 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 14030 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15837 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16168 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16986 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16992 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16996 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16997 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 17006 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 17008 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 17011 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 17105 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 17113 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 17116 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 17119 */;
import SoundboardManagerDefault from "SoundboardManager" /* 17121 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 17125 */;
import ICYMIManagerDefault from "ICYMIManager" /* 17128 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 17129 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 17130 */;
import SessionAdManagerDefault from "SessionAdManager" /* 17132 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 17133 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 17135 */;
import AppContainerDefault from "AppContainer" /* 17137 */;
import MainNavigatorDefault from "MainNavigator" /* 18790 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16978 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9503);
const ConnectivityIndicatorStateStore = fn(12341);
const RequestReviewStore = fn(16281);
const HexagonCampaignPersistedStore = fn(16979);
const LocalPushNotificationStore = fn(16311);
const PromotionsStore = fn(9831);
const BitRateStore = fn(16641);
const ShareStore = fn(16980);
const PermissionVADStore = fn(16981);
const InteractionModalStore = fn(13130);
const MobileAppDatabaseManager = fn(10005);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5399);
const AnalyticsLogStore = fn(16982);
const PhoneStore = fn(7490);
const ICYMISessionStore = fn(16983);
const MemoryExperiment = fn(16985);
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
    const result = stateFromStores(15170).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16996).terminate();
      const obj = closure_1_1(16996);
      closure_1_1(5908).terminate();
      const obj2 = closure_1_1(5908);
      closure_1_1(10694).terminate();
      const obj3 = closure_1_1(10694);
      closure_1_1(17105).terminate();
      const obj4 = closure_1_1(17105);
      stateFromStores(15170).cleanupRouteManager();
      const obj5 = stateFromStores(15170);
      closure_1_1(17133).terminate();
      const obj6 = closure_1_1(17133);
      closure_1_1(17119).terminate();
      const obj7 = closure_1_1(17119);
      closure_1_1(9108).terminate();
      const obj8 = closure_1_1(9108);
      closure_1_1(17011).terminate();
      const obj9 = closure_1_1(17011);
      closure_1_1(17125).terminate();
      const obj10 = closure_1_1(17125);
      closure_1_1(17128).terminate();
      const obj11 = closure_1_1(17128);
      closure_1_1(17129).terminate();
      const obj12 = closure_1_1(17129);
      closure_1_1(17132).terminate();
      const obj13 = closure_1_1(17132);
      closure_1_1(16168).terminate();
      const obj14 = closure_1_1(16168);
      closure_1_1(17006).terminate();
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
  obj2.profile = stateFromStores(12591).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};