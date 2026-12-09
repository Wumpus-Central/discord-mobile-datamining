// === Module 16274: App ===

// Module 16274 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5707 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5873 */;
import IosImageTypesManagerDefault from "IosImageTypesManager" /* 6566 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8866 */;
import GPlayManagerDefault from "GPlayManager" /* 10441 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11009 */;
import StartupProfilerDefault from "StartupProfiler" /* 11859 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13344 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15224 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15478 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16283 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16289 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16293 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16294 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16303 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16305 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16308 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16416 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16424 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16427 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16430 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16432 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16436 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16438 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16439 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16440 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16442 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16443 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16445 */;
import AppContainerDefault from "AppContainer" /* 16447 */;
import MainNavigatorDefault from "MainNavigator" /* 18116 */;
import noop from "module_19" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16275 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const AudioManagerStore = fn(9254);
const ConnectivityIndicatorStateStore = fn(15570);
const RequestReviewStore = fn(15583);
const HexagonCampaignPersistedStore = fn(16276);
const LocalPushNotificationStore = fn(15613);
const PromotionsStore = fn(9583);
const BitRateStore = fn(15937);
const ShareStore = fn(16277);
const PermissionVADStore = fn(16278);
const InteractionModalStore = fn(12370);
const MobileAppDatabaseManager = fn(9755);
const SubscriptionStore = fn(2185);
const AccessibilityStore = fn(5205);
const AnalyticsLogStore = fn(16279);
const PhoneStore = fn(7284);
const ICYMISessionStore = fn(16280);
const MemoryExperiment = fn(16282);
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
    const result = stateFromStores(14506).initializeRouteManagerIfNeeded();
    return () => {
      closure_1_1(16293).terminate();
      const obj = closure_1_1(16293);
      closure_1_1(5707).terminate();
      const obj2 = closure_1_1(5707);
      closure_1_1(10441).terminate();
      const obj3 = closure_1_1(10441);
      closure_1_1(16416).terminate();
      const obj4 = closure_1_1(16416);
      stateFromStores(14506).cleanupRouteManager();
      const obj5 = stateFromStores(14506);
      closure_1_1(16443).terminate();
      const obj6 = closure_1_1(16443);
      closure_1_1(16430).terminate();
      const obj7 = closure_1_1(16430);
      closure_1_1(8866).terminate();
      const obj8 = closure_1_1(8866);
      closure_1_1(16308).terminate();
      const obj9 = closure_1_1(16308);
      closure_1_1(16436).terminate();
      const obj10 = closure_1_1(16436);
      closure_1_1(16438).terminate();
      const obj11 = closure_1_1(16438);
      closure_1_1(16439).terminate();
      const obj12 = closure_1_1(16439);
      closure_1_1(16442).terminate();
      const obj13 = closure_1_1(16442);
      closure_1_1(15478).terminate();
      const obj14 = closure_1_1(15478);
      closure_1_1(16303).terminate();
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
  obj2.profile = stateFromStores(11859).Profiles.App;
  let obj3 = { appEntryKey: "main", children: null };
  obj3.children = jsx(MainNavigatorDefault, {});
  obj2.children = jsx(AppContainerDefault, { appEntryKey: "main", children: null });
  return <tmp7 profile={null}>{null}</tmp7>;
};