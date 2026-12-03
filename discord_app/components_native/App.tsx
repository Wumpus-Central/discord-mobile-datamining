// === Module 16038: App ===

// Module 16038 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5654 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5820 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6510 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8806 */;
import GPlayManagerDefault from "GPlayManager" /* 10264 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10827 */;
import StartupProfilerDefault from "StartupProfiler" /* 11658 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13139 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15002 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15255 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16047 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16053 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16057 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16058 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16067 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16069 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16072 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16179 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16187 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16190 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16193 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16195 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16199 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16201 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16202 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16203 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16205 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16206 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16208 */;
import AppContainerDefault from "AppContainer" /* 16210 */;
import MainNavigatorDefault from "MainNavigator" /* 17889 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16039 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9193);
const ConnectivityIndicatorStateStore = fn(15344);
const RequestReviewStore = fn(15357);
const HexagonCampaignPersistedStore = fn(16040);
const LocalPushNotificationStore = fn(15376);
const PromotionsStore = fn(9523);
const BitRateStore = fn(15701);
const ShareStore = fn(16041);
const PermissionVADStore = fn(16042);
const InteractionModalStore = fn(12168);
const MobileAppDatabaseManager = fn(9696);
const SubscriptionStore = fn(2182);
const AccessibilityStore = fn(5155);
const AnalyticsLogStore = fn(16043);
const PhoneStore = fn(7226);
const ICYMISessionStore = fn(16044);
const MemoryExperiment = fn(16046);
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
    const result = stateFromStores(14300).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16057).terminate();
      const obj = closure_1_1(16057);
      closure_1_1(5654).terminate();
      const obj2 = closure_1_1(5654);
      closure_1_1(10264).terminate();
      const obj3 = closure_1_1(10264);
      closure_1_1(16179).terminate();
      const obj4 = closure_1_1(16179);
      stateFromStores(14300).cleanupRouteManager();
      const obj5 = stateFromStores(14300);
      closure_1_1(16206).terminate();
      const obj6 = closure_1_1(16206);
      closure_1_1(16193).terminate();
      const obj7 = closure_1_1(16193);
      closure_1_1(8806).terminate();
      const obj8 = closure_1_1(8806);
      closure_1_1(16072).terminate();
      const obj9 = closure_1_1(16072);
      closure_1_1(16199).terminate();
      const obj10 = closure_1_1(16199);
      closure_1_1(16201).terminate();
      const obj11 = closure_1_1(16201);
      closure_1_1(16202).terminate();
      const obj12 = closure_1_1(16202);
      closure_1_1(16205).terminate();
      const obj13 = closure_1_1(16205);
      closure_1_1(15255).terminate();
      const obj14 = closure_1_1(15255);
      closure_1_1(16067).terminate();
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