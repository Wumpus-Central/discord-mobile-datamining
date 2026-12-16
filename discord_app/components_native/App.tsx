// === Module 16455: App ===

// Module 16455 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5813 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5979 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6674 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8994 */;
import GPlayManagerDefault from "GPlayManager" /* 10571 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11154 */;
import StartupProfilerDefault from "StartupProfiler" /* 12006 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13507 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15395 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15651 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16464 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16470 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16474 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16475 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16484 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16486 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16489 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16597 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16605 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16608 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16611 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16613 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16617 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16620 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16621 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16622 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16624 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16625 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16627 */;
import AppContainerDefault from "AppContainer" /* 16629 */;
import MainNavigatorDefault from "MainNavigator" /* 18328 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16456 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9383);
const ConnectivityIndicatorStateStore = fn(15746);
const RequestReviewStore = fn(15759);
const HexagonCampaignPersistedStore = fn(16457);
const LocalPushNotificationStore = fn(15789);
const PromotionsStore = fn(9711);
const BitRateStore = fn(16119);
const ShareStore = fn(16458);
const PermissionVADStore = fn(16459);
const InteractionModalStore = fn(12578);
const MobileAppDatabaseManager = fn(9885);
const SubscriptionStore = fn(2186);
const AccessibilityStore = fn(5311);
const AnalyticsLogStore = fn(16460);
const PhoneStore = fn(7394);
const ICYMISessionStore = fn(16461);
const MemoryExperiment = fn(16463);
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
    const result = stateFromStores(14675).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16474).terminate();
      const obj = closure_1_1(16474);
      closure_1_1(5813).terminate();
      const obj2 = closure_1_1(5813);
      closure_1_1(10571).terminate();
      const obj3 = closure_1_1(10571);
      closure_1_1(16597).terminate();
      const obj4 = closure_1_1(16597);
      stateFromStores(14675).cleanupRouteManager();
      const obj5 = stateFromStores(14675);
      closure_1_1(16625).terminate();
      const obj6 = closure_1_1(16625);
      closure_1_1(16611).terminate();
      const obj7 = closure_1_1(16611);
      closure_1_1(8994).terminate();
      const obj8 = closure_1_1(8994);
      closure_1_1(16489).terminate();
      const obj9 = closure_1_1(16489);
      closure_1_1(16617).terminate();
      const obj10 = closure_1_1(16617);
      closure_1_1(16620).terminate();
      const obj11 = closure_1_1(16620);
      closure_1_1(16621).terminate();
      const obj12 = closure_1_1(16621);
      closure_1_1(16624).terminate();
      const obj13 = closure_1_1(16624);
      closure_1_1(15651).terminate();
      const obj14 = closure_1_1(15651);
      closure_1_1(16484).terminate();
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
  obj2.profile = stateFromStores(12006).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};