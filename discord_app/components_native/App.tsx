// === Module 16457: App ===

// Module 16457 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5813 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5979 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6674 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8994 */;
import GPlayManagerDefault from "GPlayManager" /* 10573 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11156 */;
import StartupProfilerDefault from "StartupProfiler" /* 12008 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13509 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15397 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15653 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16466 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16472 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16476 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16477 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16486 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16488 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16491 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16599 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16607 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16610 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16613 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16615 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16619 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16622 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16623 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16624 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16626 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16627 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16629 */;
import AppContainerDefault from "AppContainer" /* 16631 */;
import MainNavigatorDefault from "MainNavigator" /* 18332 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16458 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9385);
const ConnectivityIndicatorStateStore = fn(15748);
const RequestReviewStore = fn(15761);
const HexagonCampaignPersistedStore = fn(16459);
const LocalPushNotificationStore = fn(15791);
const PromotionsStore = fn(9713);
const BitRateStore = fn(16121);
const ShareStore = fn(16460);
const PermissionVADStore = fn(16461);
const InteractionModalStore = fn(12580);
const MobileAppDatabaseManager = fn(9887);
const SubscriptionStore = fn(2186);
const AccessibilityStore = fn(5311);
const AnalyticsLogStore = fn(16462);
const PhoneStore = fn(7394);
const ICYMISessionStore = fn(16463);
const MemoryExperiment = fn(16465);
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
    const result = stateFromStores(14677).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16476).terminate();
      const obj = closure_1_1(16476);
      closure_1_1(5813).terminate();
      const obj2 = closure_1_1(5813);
      closure_1_1(10573).terminate();
      const obj3 = closure_1_1(10573);
      closure_1_1(16599).terminate();
      const obj4 = closure_1_1(16599);
      stateFromStores(14677).cleanupRouteManager();
      const obj5 = stateFromStores(14677);
      closure_1_1(16627).terminate();
      const obj6 = closure_1_1(16627);
      closure_1_1(16613).terminate();
      const obj7 = closure_1_1(16613);
      closure_1_1(8994).terminate();
      const obj8 = closure_1_1(8994);
      closure_1_1(16491).terminate();
      const obj9 = closure_1_1(16491);
      closure_1_1(16619).terminate();
      const obj10 = closure_1_1(16619);
      closure_1_1(16622).terminate();
      const obj11 = closure_1_1(16622);
      closure_1_1(16623).terminate();
      const obj12 = closure_1_1(16623);
      closure_1_1(16626).terminate();
      const obj13 = closure_1_1(16626);
      closure_1_1(15653).terminate();
      const obj14 = closure_1_1(15653);
      closure_1_1(16486).terminate();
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
  obj2.profile = stateFromStores(12008).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};