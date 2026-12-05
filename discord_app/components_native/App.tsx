// === Module 16178: App ===

// Module 16178 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5689 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5855 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6548 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8841 */;
import GPlayManagerDefault from "GPlayManager" /* 10382 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10944 */;
import StartupProfilerDefault from "StartupProfiler" /* 11779 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13266 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15142 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15395 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16187 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16193 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16197 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16198 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16207 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16209 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16212 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16319 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16327 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16330 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16333 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16335 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16339 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16341 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16342 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16343 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16345 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16346 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16348 */;
import AppContainerDefault from "AppContainer" /* 16350 */;
import MainNavigatorDefault from "MainNavigator" /* 18037 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16179 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9229);
const ConnectivityIndicatorStateStore = fn(15484);
const RequestReviewStore = fn(15497);
const HexagonCampaignPersistedStore = fn(16180);
const LocalPushNotificationStore = fn(15516);
const PromotionsStore = fn(9558);
const BitRateStore = fn(15841);
const ShareStore = fn(16181);
const PermissionVADStore = fn(16182);
const InteractionModalStore = fn(12288);
const MobileAppDatabaseManager = fn(9731);
const SubscriptionStore = fn(2184);
const AccessibilityStore = fn(5187);
const AnalyticsLogStore = fn(16183);
const PhoneStore = fn(7266);
const ICYMISessionStore = fn(16184);
const MemoryExperiment = fn(16186);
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
    obj25 = stateFromStores(1381);
    const result = stateFromStores(14430).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16197).terminate();
      const obj = closure_1_1(16197);
      closure_1_1(5689).terminate();
      const obj2 = closure_1_1(5689);
      closure_1_1(10382).terminate();
      const obj3 = closure_1_1(10382);
      closure_1_1(16319).terminate();
      const obj4 = closure_1_1(16319);
      stateFromStores(14430).cleanupRouteManager();
      const obj5 = stateFromStores(14430);
      closure_1_1(16346).terminate();
      const obj6 = closure_1_1(16346);
      closure_1_1(16333).terminate();
      const obj7 = closure_1_1(16333);
      closure_1_1(8841).terminate();
      const obj8 = closure_1_1(8841);
      closure_1_1(16212).terminate();
      const obj9 = closure_1_1(16212);
      closure_1_1(16339).terminate();
      const obj10 = closure_1_1(16339);
      closure_1_1(16341).terminate();
      const obj11 = closure_1_1(16341);
      closure_1_1(16342).terminate();
      const obj12 = closure_1_1(16342);
      closure_1_1(16345).terminate();
      const obj13 = closure_1_1(16345);
      closure_1_1(15395).terminate();
      const obj14 = closure_1_1(15395);
      closure_1_1(16207).terminate();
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
  obj2.profile = stateFromStores(11779).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};