// === Module 16679: App ===

// Module 16679 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5809 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5976 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6671 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8991 */;
import GPlayManagerDefault from "GPlayManager" /* 10574 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11353 */;
import StartupProfilerDefault from "StartupProfiler" /* 12203 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13670 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15525 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15868 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16688 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16694 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16698 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16699 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16708 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16710 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16713 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16818 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16826 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16829 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16832 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16834 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16838 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16841 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16842 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16843 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16845 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16846 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16848 */;
import AppContainerDefault from "AppContainer" /* 16850 */;
import MainNavigatorDefault from "MainNavigator" /* 18545 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16680 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9383);
const ConnectivityIndicatorStateStore = fn(15964);
const RequestReviewStore = fn(15984);
const HexagonCampaignPersistedStore = fn(16681);
const LocalPushNotificationStore = fn(16014);
const PromotionsStore = fn(9711);
const BitRateStore = fn(16343);
const ShareStore = fn(16682);
const PermissionVADStore = fn(16683);
const InteractionModalStore = fn(12749);
const MobileAppDatabaseManager = fn(9885);
const SubscriptionStore = fn(2187);
const AccessibilityStore = fn(5300);
const AnalyticsLogStore = fn(16684);
const PhoneStore = fn(7391);
const ICYMISessionStore = fn(16685);
const MemoryExperiment = fn(16687);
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
    const result = stateFromStores(14817).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16698).terminate();
      const obj = closure_1_1(16698);
      closure_1_1(5809).terminate();
      const obj2 = closure_1_1(5809);
      closure_1_1(10574).terminate();
      const obj3 = closure_1_1(10574);
      closure_1_1(16818).terminate();
      const obj4 = closure_1_1(16818);
      stateFromStores(14817).cleanupRouteManager();
      const obj5 = stateFromStores(14817);
      closure_1_1(16846).terminate();
      const obj6 = closure_1_1(16846);
      closure_1_1(16832).terminate();
      const obj7 = closure_1_1(16832);
      closure_1_1(8991).terminate();
      const obj8 = closure_1_1(8991);
      closure_1_1(16713).terminate();
      const obj9 = closure_1_1(16713);
      closure_1_1(16838).terminate();
      const obj10 = closure_1_1(16838);
      closure_1_1(16841).terminate();
      const obj11 = closure_1_1(16841);
      closure_1_1(16842).terminate();
      const obj12 = closure_1_1(16842);
      closure_1_1(16845).terminate();
      const obj13 = closure_1_1(16845);
      closure_1_1(15868).terminate();
      const obj14 = closure_1_1(15868);
      closure_1_1(16708).terminate();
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
  obj2.profile = stateFromStores(12203).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};