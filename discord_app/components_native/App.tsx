// === Module 16828: App ===

// Module 16828 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5907 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6074 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6769 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9110 */;
import GPlayManagerDefault from "GPlayManager" /* 10694 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11516 */;
import StartupProfilerDefault from "StartupProfiler" /* 12370 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13844 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15667 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16011 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16837 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16843 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16847 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16848 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16857 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16859 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16862 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16959 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16967 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16970 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16973 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16975 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16979 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16982 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16983 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16984 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16986 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16987 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16989 */;
import AppContainerDefault from "AppContainer" /* 16991 */;
import MainNavigatorDefault from "MainNavigator" /* 18688 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16829 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9503);
const ConnectivityIndicatorStateStore = fn(16105);
const RequestReviewStore = fn(16127);
const HexagonCampaignPersistedStore = fn(16830);
const LocalPushNotificationStore = fn(16157);
const PromotionsStore = fn(9831);
const BitRateStore = fn(16492);
const ShareStore = fn(16831);
const PermissionVADStore = fn(16832);
const InteractionModalStore = fn(12921);
const MobileAppDatabaseManager = fn(10005);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5399);
const AnalyticsLogStore = fn(16833);
const PhoneStore = fn(7489);
const ICYMISessionStore = fn(16834);
const MemoryExperiment = fn(16836);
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
    const result = stateFromStores(14997).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16847).terminate();
      const obj = closure_1_1(16847);
      closure_1_1(5907).terminate();
      const obj2 = closure_1_1(5907);
      closure_1_1(10694).terminate();
      const obj3 = closure_1_1(10694);
      closure_1_1(16959).terminate();
      const obj4 = closure_1_1(16959);
      stateFromStores(14997).cleanupRouteManager();
      const obj5 = stateFromStores(14997);
      closure_1_1(16987).terminate();
      const obj6 = closure_1_1(16987);
      closure_1_1(16973).terminate();
      const obj7 = closure_1_1(16973);
      closure_1_1(9110).terminate();
      const obj8 = closure_1_1(9110);
      closure_1_1(16862).terminate();
      const obj9 = closure_1_1(16862);
      closure_1_1(16979).terminate();
      const obj10 = closure_1_1(16979);
      closure_1_1(16982).terminate();
      const obj11 = closure_1_1(16982);
      closure_1_1(16983).terminate();
      const obj12 = closure_1_1(16983);
      closure_1_1(16986).terminate();
      const obj13 = closure_1_1(16986);
      closure_1_1(16011).terminate();
      const obj14 = closure_1_1(16011);
      closure_1_1(16857).terminate();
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
  obj2.profile = stateFromStores(12370).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};