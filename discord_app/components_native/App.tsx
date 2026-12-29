// === Module 16879: App ===

// Module 16879 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5908 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6075 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6770 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9110 */;
import GPlayManagerDefault from "GPlayManager" /* 10694 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11515 */;
import StartupProfilerDefault from "StartupProfiler" /* 12446 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13912 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15719 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16063 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16888 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16894 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16898 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16899 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16908 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16910 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16913 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 17007 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 17015 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 17018 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 17021 */;
import SoundboardManagerDefault from "SoundboardManager" /* 17023 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 17027 */;
import ICYMIManagerDefault from "ICYMIManager" /* 17030 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 17031 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 17032 */;
import SessionAdManagerDefault from "SessionAdManager" /* 17034 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 17035 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 17037 */;
import AppContainerDefault from "AppContainer" /* 17039 */;
import MainNavigatorDefault from "MainNavigator" /* 18702 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16880 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9503);
const ConnectivityIndicatorStateStore = fn(12192);
const RequestReviewStore = fn(16177);
const HexagonCampaignPersistedStore = fn(16881);
const LocalPushNotificationStore = fn(16207);
const PromotionsStore = fn(9831);
const BitRateStore = fn(16543);
const ShareStore = fn(16882);
const PermissionVADStore = fn(16883);
const InteractionModalStore = fn(12993);
const MobileAppDatabaseManager = fn(10005);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5399);
const AnalyticsLogStore = fn(16884);
const PhoneStore = fn(7490);
const ICYMISessionStore = fn(16885);
const MemoryExperiment = fn(16887);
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
    const result = stateFromStores(15056).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16898).terminate();
      const obj = closure_1_1(16898);
      closure_1_1(5908).terminate();
      const obj2 = closure_1_1(5908);
      closure_1_1(10694).terminate();
      const obj3 = closure_1_1(10694);
      closure_1_1(17007).terminate();
      const obj4 = closure_1_1(17007);
      stateFromStores(15056).cleanupRouteManager();
      const obj5 = stateFromStores(15056);
      closure_1_1(17035).terminate();
      const obj6 = closure_1_1(17035);
      closure_1_1(17021).terminate();
      const obj7 = closure_1_1(17021);
      closure_1_1(9110).terminate();
      const obj8 = closure_1_1(9110);
      closure_1_1(16913).terminate();
      const obj9 = closure_1_1(16913);
      closure_1_1(17027).terminate();
      const obj10 = closure_1_1(17027);
      closure_1_1(17030).terminate();
      const obj11 = closure_1_1(17030);
      closure_1_1(17031).terminate();
      const obj12 = closure_1_1(17031);
      closure_1_1(17034).terminate();
      const obj13 = closure_1_1(17034);
      closure_1_1(16063).terminate();
      const obj14 = closure_1_1(16063);
      closure_1_1(16908).terminate();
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
  obj2.profile = stateFromStores(12446).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};