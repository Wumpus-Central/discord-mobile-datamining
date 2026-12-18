// === Module 16619: App ===

// Module 16619 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5837 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6004 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6699 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9019 */;
import GPlayManagerDefault from "GPlayManager" /* 10601 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11187 */;
import StartupProfilerDefault from "StartupProfiler" /* 12049 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13598 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15463 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15811 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16628 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16634 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16638 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16639 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16648 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16650 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16653 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16757 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16765 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16768 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16772 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16774 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16778 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16781 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16782 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16783 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16785 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16786 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16788 */;
import AppContainerDefault from "AppContainer" /* 16790 */;
import MainNavigatorDefault from "MainNavigator" /* 18485 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16620 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9411);
const ConnectivityIndicatorStateStore = fn(15907);
const RequestReviewStore = fn(15923);
const HexagonCampaignPersistedStore = fn(16621);
const LocalPushNotificationStore = fn(15953);
const PromotionsStore = fn(9739);
const BitRateStore = fn(16283);
const ShareStore = fn(16622);
const PermissionVADStore = fn(16623);
const InteractionModalStore = fn(12674);
const MobileAppDatabaseManager = fn(9913);
const SubscriptionStore = fn(2187);
const AccessibilityStore = fn(5328);
const AnalyticsLogStore = fn(16624);
const PhoneStore = fn(7419);
const ICYMISessionStore = fn(16625);
const MemoryExperiment = fn(16627);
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
    const result = stateFromStores(14747).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16638).terminate();
      const obj = closure_1_1(16638);
      closure_1_1(5837).terminate();
      const obj2 = closure_1_1(5837);
      closure_1_1(10601).terminate();
      const obj3 = closure_1_1(10601);
      closure_1_1(16757).terminate();
      const obj4 = closure_1_1(16757);
      stateFromStores(14747).cleanupRouteManager();
      const obj5 = stateFromStores(14747);
      closure_1_1(16786).terminate();
      const obj6 = closure_1_1(16786);
      closure_1_1(16772).terminate();
      const obj7 = closure_1_1(16772);
      closure_1_1(9019).terminate();
      const obj8 = closure_1_1(9019);
      closure_1_1(16653).terminate();
      const obj9 = closure_1_1(16653);
      closure_1_1(16778).terminate();
      const obj10 = closure_1_1(16778);
      closure_1_1(16781).terminate();
      const obj11 = closure_1_1(16781);
      closure_1_1(16782).terminate();
      const obj12 = closure_1_1(16782);
      closure_1_1(16785).terminate();
      const obj13 = closure_1_1(16785);
      closure_1_1(15811).terminate();
      const obj14 = closure_1_1(15811);
      closure_1_1(16648).terminate();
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
  obj2.profile = stateFromStores(12049).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};