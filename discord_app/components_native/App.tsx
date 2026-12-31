// === Module 16963: App ===

// Module 16963 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5908 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6075 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6770 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9107 */;
import GPlayManagerDefault from "GPlayManager" /* 10692 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11700 */;
import StartupProfilerDefault from "StartupProfiler" /* 12580 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 14019 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15823 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16154 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16972 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16978 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16982 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16983 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16992 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16994 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16997 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 17091 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 17099 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 17102 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 17105 */;
import SoundboardManagerDefault from "SoundboardManager" /* 17107 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 17111 */;
import ICYMIManagerDefault from "ICYMIManager" /* 17114 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 17115 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 17116 */;
import SessionAdManagerDefault from "SessionAdManager" /* 17118 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 17119 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 17121 */;
import AppContainerDefault from "AppContainer" /* 17123 */;
import MainNavigatorDefault from "MainNavigator" /* 18776 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16964 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9501);
const ConnectivityIndicatorStateStore = fn(12330);
const RequestReviewStore = fn(16267);
const HexagonCampaignPersistedStore = fn(16965);
const LocalPushNotificationStore = fn(16297);
const PromotionsStore = fn(9829);
const BitRateStore = fn(16627);
const ShareStore = fn(16966);
const PermissionVADStore = fn(16967);
const InteractionModalStore = fn(13119);
const MobileAppDatabaseManager = fn(10003);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5399);
const AnalyticsLogStore = fn(16968);
const PhoneStore = fn(7490);
const ICYMISessionStore = fn(16969);
const MemoryExperiment = fn(16971);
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
    const result = stateFromStores(15157).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16982).terminate();
      const obj = closure_1_1(16982);
      closure_1_1(5908).terminate();
      const obj2 = closure_1_1(5908);
      closure_1_1(10692).terminate();
      const obj3 = closure_1_1(10692);
      closure_1_1(17091).terminate();
      const obj4 = closure_1_1(17091);
      stateFromStores(15157).cleanupRouteManager();
      const obj5 = stateFromStores(15157);
      closure_1_1(17119).terminate();
      const obj6 = closure_1_1(17119);
      closure_1_1(17105).terminate();
      const obj7 = closure_1_1(17105);
      closure_1_1(9107).terminate();
      const obj8 = closure_1_1(9107);
      closure_1_1(16997).terminate();
      const obj9 = closure_1_1(16997);
      closure_1_1(17111).terminate();
      const obj10 = closure_1_1(17111);
      closure_1_1(17114).terminate();
      const obj11 = closure_1_1(17114);
      closure_1_1(17115).terminate();
      const obj12 = closure_1_1(17115);
      closure_1_1(17118).terminate();
      const obj13 = closure_1_1(17118);
      closure_1_1(16154).terminate();
      const obj14 = closure_1_1(16154);
      closure_1_1(16992).terminate();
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
  obj2.profile = stateFromStores(12580).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};