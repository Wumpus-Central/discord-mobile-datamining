// === Module 16809: App ===

// Module 16809 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5907 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6074 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6769 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9107 */;
import GPlayManagerDefault from "GPlayManager" /* 10690 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11512 */;
import StartupProfilerDefault from "StartupProfiler" /* 12362 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13834 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15648 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15992 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16818 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16824 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16828 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16829 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16838 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16840 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16843 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16940 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16948 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16951 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16954 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16956 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16960 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16963 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16964 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16965 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16967 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16968 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16970 */;
import AppContainerDefault from "AppContainer" /* 16972 */;
import MainNavigatorDefault from "MainNavigator" /* 18667 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16810 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9499);
const ConnectivityIndicatorStateStore = fn(16088);
const RequestReviewStore = fn(16109);
const HexagonCampaignPersistedStore = fn(16811);
const LocalPushNotificationStore = fn(16139);
const PromotionsStore = fn(9827);
const BitRateStore = fn(16473);
const ShareStore = fn(16812);
const PermissionVADStore = fn(16813);
const InteractionModalStore = fn(12911);
const MobileAppDatabaseManager = fn(10001);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5399);
const AnalyticsLogStore = fn(16814);
const PhoneStore = fn(7489);
const ICYMISessionStore = fn(16815);
const MemoryExperiment = fn(16817);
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
    const result = stateFromStores(14981).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16828).terminate();
      const obj = closure_1_1(16828);
      closure_1_1(5907).terminate();
      const obj2 = closure_1_1(5907);
      closure_1_1(10690).terminate();
      const obj3 = closure_1_1(10690);
      closure_1_1(16940).terminate();
      const obj4 = closure_1_1(16940);
      stateFromStores(14981).cleanupRouteManager();
      const obj5 = stateFromStores(14981);
      closure_1_1(16968).terminate();
      const obj6 = closure_1_1(16968);
      closure_1_1(16954).terminate();
      const obj7 = closure_1_1(16954);
      closure_1_1(9107).terminate();
      const obj8 = closure_1_1(9107);
      closure_1_1(16843).terminate();
      const obj9 = closure_1_1(16843);
      closure_1_1(16960).terminate();
      const obj10 = closure_1_1(16960);
      closure_1_1(16963).terminate();
      const obj11 = closure_1_1(16963);
      closure_1_1(16964).terminate();
      const obj12 = closure_1_1(16964);
      closure_1_1(16967).terminate();
      const obj13 = closure_1_1(16967);
      closure_1_1(15992).terminate();
      const obj14 = closure_1_1(15992);
      closure_1_1(16838).terminate();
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
  obj2.profile = stateFromStores(12362).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};