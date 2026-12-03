// === Module 15983: App ===

// Module 15983 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5652 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5818 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6508 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8803 */;
import GPlayManagerDefault from "GPlayManager" /* 10264 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10823 */;
import StartupProfilerDefault from "StartupProfiler" /* 11658 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13144 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 14952 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15205 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 15992 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 15998 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16002 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16003 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16012 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16014 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16017 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16124 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16132 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16135 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16138 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16140 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16144 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16146 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16147 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16148 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16150 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16151 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16153 */;
import AppContainerDefault from "AppContainer" /* 16155 */;
import MainNavigatorDefault from "MainNavigator" /* 17832 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 15984 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9190);
const ConnectivityIndicatorStateStore = fn(15296);
const RequestReviewStore = fn(15309);
const HexagonCampaignPersistedStore = fn(15985);
const LocalPushNotificationStore = fn(15328);
const PromotionsStore = fn(9520);
const BitRateStore = fn(15646);
const ShareStore = fn(15986);
const PermissionVADStore = fn(15987);
const InteractionModalStore = fn(12176);
const MobileAppDatabaseManager = fn(9694);
const SubscriptionStore = fn(2181);
const AccessibilityStore = fn(5152);
const AnalyticsLogStore = fn(15988);
const PhoneStore = fn(7223);
const ICYMISessionStore = fn(15989);
const MemoryExperiment = fn(15991);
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
    obj25 = stateFromStores(1380);
    const result = stateFromStores(14261).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16002).terminate();
      const obj = closure_1_1(16002);
      closure_1_1(5652).terminate();
      const obj2 = closure_1_1(5652);
      closure_1_1(10264).terminate();
      const obj3 = closure_1_1(10264);
      closure_1_1(16124).terminate();
      const obj4 = closure_1_1(16124);
      stateFromStores(14261).cleanupRouteManager();
      const obj5 = stateFromStores(14261);
      closure_1_1(16151).terminate();
      const obj6 = closure_1_1(16151);
      closure_1_1(16138).terminate();
      const obj7 = closure_1_1(16138);
      closure_1_1(8803).terminate();
      const obj8 = closure_1_1(8803);
      closure_1_1(16017).terminate();
      const obj9 = closure_1_1(16017);
      closure_1_1(16144).terminate();
      const obj10 = closure_1_1(16144);
      closure_1_1(16146).terminate();
      const obj11 = closure_1_1(16146);
      closure_1_1(16147).terminate();
      const obj12 = closure_1_1(16147);
      closure_1_1(16150).terminate();
      const obj13 = closure_1_1(16150);
      closure_1_1(15205).terminate();
      const obj14 = closure_1_1(15205);
      closure_1_1(16012).terminate();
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
  obj2.profile = stateFromStores(11658).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};