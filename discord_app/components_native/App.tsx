// === Module 15836: App ===

// Module 15836 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 6109 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6840 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 8147 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 8419 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8809 */;
import GPlayManagerDefault from "GPlayManager" /* 9231 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10357 */;
import StartupProfilerDefault from "StartupProfiler" /* 12013 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13392 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 14367 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 15845 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 15851 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 15855 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 15856 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 15865 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 15867 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 15870 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 15977 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 15985 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 15988 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 15991 */;
import SoundboardManagerDefault from "SoundboardManager" /* 15993 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 15997 */;
import ICYMIManagerDefault from "ICYMIManager" /* 15999 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16000 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16001 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16003 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16004 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16006 */;
import AppContainerDefault from "AppContainer" /* 16008 */;
import MainNavigatorDefault from "MainNavigator" /* 17665 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 15837 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(8639);
const ConnectivityIndicatorStateStore = fn(15184);
const RequestReviewStore = fn(15196);
const HexagonCampaignPersistedStore = fn(15838);
const LocalPushNotificationStore = fn(15215);
const PromotionsStore = fn(9163);
const BitRateStore = fn(15498);
const ShareStore = fn(15839);
const PermissionVADStore = fn(15840);
const InteractionModalStore = fn(12430);
const MobileAppDatabaseManager = fn(8309);
const SubscriptionStore = fn(2180);
const AccessibilityStore = fn(5045);
const AnalyticsLogStore = fn(15841);
const PhoneStore = fn(7307);
const ICYMISessionStore = fn(15842);
const MemoryExperiment = fn(15844);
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
    const result = stateFromStores(13829).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(15855).terminate();
      const obj = closure_1_1(15855);
      closure_1_1(6109).terminate();
      const obj2 = closure_1_1(6109);
      closure_1_1(9231).terminate();
      const obj3 = closure_1_1(9231);
      closure_1_1(15977).terminate();
      const obj4 = closure_1_1(15977);
      stateFromStores(13829).cleanupRouteManager();
      const obj5 = stateFromStores(13829);
      closure_1_1(16004).terminate();
      const obj6 = closure_1_1(16004);
      closure_1_1(15991).terminate();
      const obj7 = closure_1_1(15991);
      closure_1_1(8809).terminate();
      const obj8 = closure_1_1(8809);
      closure_1_1(15870).terminate();
      const obj9 = closure_1_1(15870);
      closure_1_1(15997).terminate();
      const obj10 = closure_1_1(15997);
      closure_1_1(15999).terminate();
      const obj11 = closure_1_1(15999);
      closure_1_1(16000).terminate();
      const obj12 = closure_1_1(16000);
      closure_1_1(16003).terminate();
      const obj13 = closure_1_1(16003);
      closure_1_1(8419).terminate();
      const obj14 = closure_1_1(8419);
      closure_1_1(15865).terminate();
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
  obj2.profile = stateFromStores(12013).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};