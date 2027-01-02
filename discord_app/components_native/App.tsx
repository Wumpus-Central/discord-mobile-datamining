// === Module 16982: App ===

// Module 16982 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5908 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6075 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6770 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9108 */;
import GPlayManagerDefault from "GPlayManager" /* 10695 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11722 */;
import StartupProfilerDefault from "StartupProfiler" /* 12602 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 14037 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15841 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16172 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16991 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16997 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 17001 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 17002 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 17011 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 17013 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 17016 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 17110 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 17118 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 17121 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 17124 */;
import SoundboardManagerDefault from "SoundboardManager" /* 17126 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 17130 */;
import ICYMIManagerDefault from "ICYMIManager" /* 17133 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 17134 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 17135 */;
import SessionAdManagerDefault from "SessionAdManager" /* 17137 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 17138 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 17140 */;
import AppContainerDefault from "AppContainer" /* 17142 */;
import MainNavigatorDefault from "MainNavigator" /* 18795 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16983 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9504);
const ConnectivityIndicatorStateStore = fn(12352);
const RequestReviewStore = fn(16285);
const HexagonCampaignPersistedStore = fn(16984);
const LocalPushNotificationStore = fn(16315);
const PromotionsStore = fn(9832);
const BitRateStore = fn(16646);
const ShareStore = fn(16985);
const PermissionVADStore = fn(16986);
const InteractionModalStore = fn(13141);
const MobileAppDatabaseManager = fn(10006);
const SubscriptionStore = fn(2188);
const AccessibilityStore = fn(5399);
const AnalyticsLogStore = fn(16987);
const PhoneStore = fn(7490);
const ICYMISessionStore = fn(16988);
const MemoryExperiment = fn(16990);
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
    const result = stateFromStores(15174).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(17001).terminate();
      const obj = closure_1_1(17001);
      closure_1_1(5908).terminate();
      const obj2 = closure_1_1(5908);
      closure_1_1(10695).terminate();
      const obj3 = closure_1_1(10695);
      closure_1_1(17110).terminate();
      const obj4 = closure_1_1(17110);
      stateFromStores(15174).cleanupRouteManager();
      const obj5 = stateFromStores(15174);
      closure_1_1(17138).terminate();
      const obj6 = closure_1_1(17138);
      closure_1_1(17124).terminate();
      const obj7 = closure_1_1(17124);
      closure_1_1(9108).terminate();
      const obj8 = closure_1_1(9108);
      closure_1_1(17016).terminate();
      const obj9 = closure_1_1(17016);
      closure_1_1(17130).terminate();
      const obj10 = closure_1_1(17130);
      closure_1_1(17133).terminate();
      const obj11 = closure_1_1(17133);
      closure_1_1(17134).terminate();
      const obj12 = closure_1_1(17134);
      closure_1_1(17137).terminate();
      const obj13 = closure_1_1(17137);
      closure_1_1(16172).terminate();
      const obj14 = closure_1_1(16172);
      closure_1_1(17011).terminate();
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
  obj2.profile = stateFromStores(12602).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};