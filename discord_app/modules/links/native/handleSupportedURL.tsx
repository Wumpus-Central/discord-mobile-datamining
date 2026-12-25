// discord_app/modules/links/native/handleSupportedURL.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import KeyboardManagerUtils from "../../../utils/native/KeyboardManagerUtils.tsx";
import asyncRequireImpl from "../../../../_runtime/02128_asyncRequireImpl.js";
import NavigationRouteUtils from "../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import ConjureGuildExperiment from "../../conjure/experiments/ConjureGuildExperiment.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import BoostingActionCreators from "../../../actions/native/BoostingActionCreators.tsx";
import QuestContent from "../../../../discord_common/js/shared/shared-constants/QuestContent.tsx";
import AdPlacement from "../../../../discord_common/js/shared/shared-constants/AdPlacement.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import openUserSettings from "../../user_settings/core/native/openUserSettings.tsx";
import CollectiblesActionCreators from "../../collectibles/CollectiblesActionCreators.tsx";
import GuildSettingsActionCreatorsDefault from "../../guild_settings/GuildSettingsActionCreators.tsx";
import SecureFramesPlatformUtilsDefault from "../../rtc/SecureFramesPlatformUtils.native.tsx";
import GameProfileActionCreators from "../../game_profile/GameProfileActionCreators.native.tsx";
import GameProfileAnalyticUtils from "../../game_profile/GameProfileAnalyticUtils.tsx";
import DisplayedInviteActionCreators from "../../../actions/native/DisplayedInviteActionCreators.tsx";
import QuestUtils from "../../quests/native/QuestUtils.native.tsx";
import AnalyticsActions from "../../quests/lib/analytics/AnalyticsActions.tsx";
import closeVoicePanelsDefault from "../../voice_panel/native/utils/closeVoicePanels.tsx";
import instant_invite_InstantInviteUtils from "../../instant_invite/native/InstantInviteUtils.tsx";
import guild_templates_GuildTemplateActionCreatorsDefault from "../../guild_templates/native/GuildTemplateActionCreators.tsx";
import ApplicationUtils from "../../../utils/native/ApplicationUtils.tsx";
import authorizeCallbackDefault from "../../oauth2/native/authorizeCallback.tsx";
import FamilyCenterNativeUtils from "../../parent_tools/native/FamilyCenterNativeUtils.tsx";
import CreateGuildModalActionCreatorsDefault from "../../create_guild/native/CreateGuildModalActionCreators.tsx";
import BountyActionCreators from "../../quests/BountyActionCreators.tsx";
import openConjureProjectLinkSheetDefault from "../../conjure/app_hover_card/native/openConjureProjectLinkSheet.tsx";
import MidjourneyOnboardingUtils from "../../midjourney_onboarding/MidjourneyOnboardingUtils.tsx";
import GuildSettingsPickerActionCreators from "../../guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx";
import AgeKeyReturnHandler from "../../age_assurance/native/AgeKeyReturnHandler.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import GuildScheduledEventStore from "../../guild_scheduled_events/GuildScheduledEventStore.tsx";
import NewUserStore from "../../nuf/NewUserStore.tsx";
import PremiumNitroNavigationStore from "../../user_settings/premium/native/PremiumNitroNavigationStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_4 = ["code", "state"];
fn(5978).addPostConnectionCallback;
let closure_10 = fn(6186).handleMobileWebCheckoutStatus;
const Constants = fn(1071);
({
  AnalyticEvents: map1,
  LinkingTypes: closure_14,
  Routes: closure_15,
  UserSettingsSections: closure_16,
  PlatformTypes: closure_17,
  ME: closure_18,
} = Constants);
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const StreamTypes = fn(5983).StreamTypes;
const NativePermissionTypes = fn(6747).NativePermissionTypes;
let closure_22 = fn(12846).OAUTH2_AUTHORIZE_MODAL_KEY;
let closure_23 = fn(8519).FAMILY_CENTER_LINK_REQUEST_REGEX;
let closure_24 = fn(6151).MobileWebRedirectCheckoutDeepLinkActions;
const SHARE_SCREEN_MODAL_KEY = fn(15678).SHARE_SCREEN_MODAL_KEY;
const MobileUserSettings = fn(8660).MobileUserSettings;
let closure_27 = new LoggerDefault("SteamContactSync");
const size = fn(2);
let result = size.fileFinishedImporting("modules/links/native/handleSupportedURL.tsx");

export default function handleSupportedURL(payload) {
  payload = payload.payload;
  _require = payload;
  ({
    safe,
    navigationReplace,
    waitForConnection,
    skipMessageFetch,
    isAppStartupNavigation,
    userProfileNavigationReplace,
  } = payload);
  let rootNavigationRef1;
  let rootNavigationRef2;
  let inviteCode;
  let username;
  let deeplinkAttemptId;
  let guildTemplateCode;
  let pathname;
  let remoteAuthFingerprint;
  state = undefined;
  let deepLinkAction;
  let gameId;
  let rootNavigationRef3;
  let applicationId;
  let ticket;
  const type = payload.type;
  const tmp = applicationId;
  if (applicationId.CONTACT_SYNC === type) {
    let result = require("ContactSyncModalActionCreators").openContactSyncModalDeeplink();
    let flag = true;
    const obj54 = require("ContactSyncModalActionCreators");
  } else if (tmp.COMPOSE_MESSAGE === type) {
    rootNavigationRef1(inviteCode[19]).popAll();
    const obj50 = rootNavigationRef1(inviteCode[19]);
    const rootNavigationRef = require("RootNavigationRef").getRootNavigationRef();
    flag = true;
    if (null != rootNavigationRef) {
      let obj6 = { screen: "new-message", params: { sourcePage: "Deeplink" } };
      rootNavigationRef.navigate("friends", obj6);
      flag = true;
    }
    const obj51 = require("RootNavigationRef");
  } else if (tmp.ADD_FRIENDS === type) {
    rootNavigationRef1(inviteCode[19]).popAll();
    const obj45 = rootNavigationRef1(inviteCode[19]);
    const tmp181 = rootNavigationRef1;
    const tmp182 = inviteCode;
    rootNavigationRef1 = require("RootNavigationRef").getRootNavigationRef();
    if (null == rootNavigationRef1) {
      let result1 = tmp181(tmp182[21]).openAddFriendModalDeeplink();
      flag = true;
      const tmp181Result = tmp181(tmp182[21]);
    } else if (rootNavigationRef1.isReady()) {
      let obj15 = { screen: "add-friends", params: { sourcePage: "Deeplink" } };
      rootNavigationRef1.navigate("friends", obj15);
      flag = true;
    } else {
      pathname(() =>
        rootNavigationRef1.navigate("friends", { screen: "add-friends", params: { sourcePage: "Deeplink" } }),
      );
      flag = true;
    }
    const obj46 = require("RootNavigationRef");
  } else if (tmp.FRIENDS === type) {
    rootNavigationRef1(inviteCode[19]).popAll();
    const obj40 = rootNavigationRef1(inviteCode[19]);
    const tmp173 = inviteCode;
    const tmp175 = _require;
    rootNavigationRef2 = require("RootNavigationRef").getRootNavigationRef();
    if (null != rootNavigationRef2) {
      if (rootNavigationRef2.isReady()) {
        rootNavigationRef2.navigate("friends");
      } else {
        pathname(() => {
          rootNavigationRef2.navigate("friends");
        });
      }
    }
    flag = true;
    if (null != payload.userId) {
      let obj20 = { userId: payload.userId, navigationReplace: userProfileNavigationReplace };
      const result2 = tmp175(tmp173[22]).showUserProfileActionSheetPostConnection(obj20);
      flag = true;
      const tmp175Result = tmp175(tmp173[22]);
    }
    const obj41 = require("RootNavigationRef");
  } else if (tmp.EDIT_PROFILE === type) {
    pathname(() => {
      rootNavigationRef1(inviteCode[19]).popAll();
      const obj = rootNavigationRef1(inviteCode[19]);
      closure_0(inviteCode[23]).openUserSettings({ screen: constants2.PROFILE_CUSTOMIZATION });
    });
    flag = true;
  } else if (tmp.BADGE_DIRECTORY === type) {
    pathname(() => {
      rootNavigationRef1(inviteCode[19]).popAll();
      const obj = rootNavigationRef1(inviteCode[19]);
      const result = closure_0(inviteCode[24]).trackOwnBadgeDirectoryOpened("link");
      const obj2 = closure_0(inviteCode[24]);
      const result1 = closure_0(inviteCode[25]).openBadgeDirectoryScreen();
    });
    flag = true;
  } else if (tmp.INVITE === type) {
    inviteCode = payload.inviteCode;
    username = payload.username;
    deeplinkAttemptId = payload.deeplinkAttemptId;
    if (!gameId.isAuthenticated()) {
      if (null != inviteCode) {
        let obj23 = { deeplinkAttemptId, location: "Deep Link" };
        require("DisplayedInviteActionCreators").showInvite(inviteCode, username, obj23);
        flag = true;
        const obj38 = require("DisplayedInviteActionCreators");
      }
    }
    pathname(() => {
      guild_templates_GuildTemplateActionCreatorsDefault.hideModal();
      if (null != inviteCode) {
        const result = KeyboardManagerUtils.dismissGlobalKeyboard();
        const obj4 = { deeplinkAttemptId, location: "Deep Link" };
        DisplayedInviteActionCreators.showInvite(tmp3, username, obj4);
      }
    });
    flag = true;
  } else if (tmp.GUILD_TEMPLATE === type) {
    guildTemplateCode = payload.guildTemplateCode;
    pathname(() => {
      DisplayedInviteActionCreators.clearDisplayedInvite();
      if (null != guildTemplateCode) {
        const result = KeyboardManagerUtils.dismissGlobalKeyboard();
        const tmpResult = KeyboardManagerUtils;
        guild_templates_GuildTemplateActionCreatorsDefault.showModal(tmp4);
      }
    });
    flag = true;
  } else if (tmp.GIFT_CODE === type) {
    const giftCode = payload.giftCode;
    let flag5 = null != giftCode;
    if (flag5) {
      const giftCode1 = require("GiftCodeActionCreators").resolveGiftCode(giftCode, {
        withGiftSubscriptionAgreement: true,
      });
      const obj37 = require("GiftCodeActionCreators");
      giftCode1
        .then((giftCode) => {
          rootNavigationRef1(inviteCode[30]).track(rootNavigationRef3.OPEN_MODAL, {
            type: "gift_accept",
            location: null,
          });
          const obj = rootNavigationRef1(inviteCode[30]);
          const result = closure_0(inviteCode[31]).openGiftCodeRedeemModal(giftCode.giftCode.code);
        })
        .catch(() => {});
      flag5 = true;
      let nextPromise = giftCode1.then((giftCode) => {
        rootNavigationRef1(inviteCode[30]).track(rootNavigationRef3.OPEN_MODAL, {
          type: "gift_accept",
          location: null,
        });
        const obj = rootNavigationRef1(inviteCode[30]);
        const result = closure_0(inviteCode[31]).openGiftCodeRedeemModal(giftCode.giftCode.code);
      });
    }
    flag = flag5;
  } else if (tmp.ROLL_DICE === type) {
    ({ guildId: guildId2, channelId: channelId2 } = payload);
    let flag4 = null != guildId2;
    ({ diceCount, diceSides } = payload);
    if (flag4) {
      flag4 = null != channelId2;
    }
    if (flag4) {
      require("DiceRollActionCreators").startDiceRoll(channelId2, diceCount, diceSides);
      let obj25 = {
        guildId: guildId2,
        channelId: channelId2,
        messageId: "t",
        navigationSettings: "<string:297402369>",
      };
      let obj30 = { safe, navigationReplace, waitForConnection, skipMessageFetch, isAppStartupNavigation };
      obj25.navigationSettings = obj30;
      rootNavigationRef1(inviteCode[33])(obj25);
      flag4 = true;
      const obj34 = require("DiceRollActionCreators");
    }
    flag = flag4;
  } else if (tmp.SOCIAL_LAYER_STOREFRONT === type) {
    pathname(
      guildTemplateCode(function* () {
        if (dependencyMap === 2) {
          dependencyMap = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp5 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            dependencyMap = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                dependencyMap = 3;
                throw value;
              } else if (arg0 === 2) {
                dependencyMap = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_128_0 = undefined;
                closure_128_1 = undefined;
                closure_128_2 = undefined;
                tmp2(5973).popAll();
                const tmp42 = tmp3(10753);
                const openSocialLayerStorefrontUnsupportedOnMobileAlert =
                  tmp42.openSocialLayerStorefrontUnsupportedOnMobileAlert;
                closure_128_0 = openSocialLayerStorefrontUnsupportedOnMobileAlert;
                closure_128_1 = tmp42.openSocialLayerStorefrontProductDetailsModal;
                if (null != tmp3.skuId) {
                  closure_128_2 = tmp3(6794).default;
                  ({ guildId, skuId } = tmp3);
                  c2 = 1;
                  dependencyMap = 1;
                  const obj4 = {
                    value: tmp3(10626).fetchSocialLayerStorefrontSku(guildId, skuId, tmp3(10627).default()),
                    done: false,
                  };
                  return obj4;
                } else {
                  const result = openSocialLayerStorefrontUnsupportedOnMobileAlert();
                  dependencyMap = 3;
                }
                const obj7 = tmp2(5973);
              }
            } else if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else if (null != closure_128_2.get(closure_129_0.skuId)) {
              if (!closure_128_2.didFetchingSkuFail(closure_129_0.skuId)) {
                const obj = { skuId: closure_129_0.skuId, analyticsLocations: null };
                items = [tmp2(7861).URI_SCHEME];
                obj.analyticsLocations = items;
                closure_128_1(obj);
              }
            }
            closure_128_0();
            dependencyMap = 3;
            const obj6 = { value: undefined, done: true };
            return obj6;
          } catch (tmp23) {
            dependencyMap = tmp;
            throw tmp23;
          }
        }
      }),
    );
    flag = true;
  } else {
    if (tmp.CHANNEL !== type) {
      if (tmp.MESSAGE !== type) {
        if (tmp.SESSION_MANAGEMENT === type) {
          pathname(() => {
            rootNavigationRef1(inviteCode[19]).popAll();
            const obj = rootNavigationRef1(inviteCode[19]);
            closure_0(inviteCode[23]).openUserSettings({ screen: constants2.SESSIONS });
          });
          flag = true;
        } else if (tmp.FAMILY_CENTER === type) {
          let obj31 = payload;
          if (payload == null) {
            obj31 = {};
          }
          pathname = obj31.pathname;
          let tmp136 = null;
          if (undefined !== pathname) {
            tmp136 = pathname;
          }
          pathname = tmp136;
          pathname(() => {
            ModalActionCreatorsDefault.popAll();
            openUserSettings.openUserSettings({ screen: constants2.FAMILY_CENTER });
            let isMatch = null != pathname;
            if (isMatch) {
              isMatch = regex.test(pathname);
            }
            if (isMatch) {
              const result = FamilyCenterNativeUtils.handleFamilyCenterQRCodeScan(pathname, "NativeCameraScan");
              const tmp3Result = FamilyCenterNativeUtils;
            }
            const obj3 = { screen: constants2.FAMILY_CENTER };
          });
          flag = true;
        } else if (tmp.OAUTH2_AUTHORIZE === type) {
          pathname(() => {
            ModalActionCreatorsDefault.popAll();
            if (obj2.isMidjourneyOnboardingFlow()) {
              CreateGuildModalActionCreatorsDefault.openCreateGuildModal(function openOAuth2Modal(guildId) {
                if (closure_1_0.type === applicationId.OAUTH2_AUTHORIZE) {
                  rootNavigationRef1(inviteCode[19]).popAll();
                  const obj = rootNavigationRef1(inviteCode[19]);
                  const obj3 = {};
                  const obj2 = rootNavigationRef1(inviteCode[19]);
                  const merged = Object.assign(tmp.props);
                  obj3.guildId = guildId;
                  obj3.callback = rootNavigationRef1(inviteCode[44]);
                  obj3.dismissOAuthModal = function dismissOAuthModal() {
                    closure_1_1(closure_1_3[19]).popWithKey(closure_1_22);
                  };
                  obj2.pushLazy(closure_0(inviteCode[43])(inviteCode[42], inviteCode.paths), obj3, closure_2_22);
                  const tmp7 = closure_0(inviteCode[43])(inviteCode[42], inviteCode.paths);
                }
              });
              const tmpResult = CreateGuildModalActionCreatorsDefault;
            } else {
              let obj3 = {};
              let merged = Object.assign(closure_0.props);
              obj3.callback = authorizeCallbackDefault;
              ApplicationUtils.openOAuth2Modal(obj3);
              const tmp4Result = ApplicationUtils;
            }
            obj2 = MidjourneyOnboardingUtils;
          });
          flag = true;
        } else if (tmp.ONE_TIME_LOGIN === type) {
          rootNavigationRef1(inviteCode[19]).popAll();
          let obj28 = rootNavigationRef1(inviteCode[19]);
          const obj32 = { token: payload.token };
          rootNavigationRef1(inviteCode[19]).pushLazy(
            require("asyncRequireImpl")(inviteCode[46], inviteCode.paths),
            obj32,
            "ONE_TIME_LOGIN_MODAL",
          );
          flag = true;
          let obj29 = rootNavigationRef1(inviteCode[19]);
        } else if (tmp.REMOTE_AUTH === type) {
          remoteAuthFingerprint = payload.remoteAuthFingerprint;
          pathname(
            null != remoteAuthFingerprint
              ? () => {
                  ModalActionCreatorsDefault.pushLazy(
                    asyncRequireImpl(15689, dependencyMap.paths),
                    { remoteAuthFingerprint },
                    "REMOTE_AUTH_MODAL",
                  );
                }
              : () => {
                  let obj = closure_0(inviteCode[48]);
                  const tmp3 = closure_0(inviteCode[48]).isMetaQuest()
                    ? NativePermissionTypes.HEADSET_CAMERA
                    : NativePermissionTypes.CAMERA;
                  const permission = rootNavigationRef1(inviteCode[49]).requestPermission(tmp3);
                  const obj2 = rootNavigationRef1(inviteCode[49]);
                  permission
                    .then((result) => {
                      if (result) {
                        rootNavigationRef1(paths[19]).pushLazy(closure_1_0(paths[43])(paths[50], paths.paths), {
                          showHelp: true,
                        });
                        const obj = rootNavigationRef1(paths[19]);
                      }
                    })
                    .catch(() => {});
                  const nextPromise = permission.then((result) => {
                    if (result) {
                      rootNavigationRef1(paths[19]).pushLazy(closure_1_0(paths[43])(paths[50], paths.paths), {
                        showHelp: true,
                      });
                      const obj = rootNavigationRef1(paths[19]);
                    }
                  });
                },
          );
          flag = true;
        } else if (tmp.PROMOTIONS === type) {
          rootNavigationRef1(inviteCode[51]).performURLNavigation(payload.url);
          flag = true;
          let obj27 = rootNavigationRef1(inviteCode[51]);
        } else if (tmp.FEATURE_PROMO_URL === type) {
          rootNavigationRef1(inviteCode[51]).openURLExternally(payload.promoUrl);
          flag = true;
          let obj26 = rootNavigationRef1(inviteCode[51]);
        } else if (tmp.USER_PROFILE === type) {
          flag = true;
          if (null != payload.userId) {
            const obj33 = { userId: payload.userId, navigationReplace: userProfileNavigationReplace };
            const result3 = require("showUserProfileActionSheet").showUserProfileActionSheetPostConnection(obj33);
            flag = true;
            let obj24 = require("showUserProfileActionSheet");
          }
        } else if (tmp.BUILD_OVERRIDE === type) {
          rootNavigationRef1(inviteCode[19]).popAll();
          const obj21 = rootNavigationRef1(inviteCode[19]);
          const obj35 = { overrideUrl: payload.overrideUrl };
          rootNavigationRef1(inviteCode[19]).pushLazy(
            require("asyncRequireImpl")(inviteCode[52], inviteCode.paths),
            obj35,
          );
          flag = true;
          let obj22 = rootNavigationRef1(inviteCode[19]);
        } else if (tmp.GUILD_EVENT_DETAILS === type) {
          pathname(
            guildTemplateCode(function* () {
              if (c4 === 2) {
                c4 = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp5 === 3) {
                if (arg0 === 1) {
                  throw value;
                } else if (arg0 === 2) {
                  const obj4 = { value, done: true };
                  return obj4;
                } else {
                  return { value: "JSON", done: null };
                }
              } else {
                try {
                  c4 = 2;
                  if (0 === paths) {
                    if (arg0 === 1) {
                      c4 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c4 = 3;
                      const obj6 = { value, done: true };
                      return obj6;
                    } else {
                      closure_2 = tmp2;
                      closure_129_0 = undefined;
                      closure_129_1 = undefined;
                      closure_129_2 = undefined;
                      tmp3(paths[19]).popAll();
                      ({ guildId: closure_129_0, guildEventId: closure_129_1 } = closure_0);
                      paths = 1;
                      c4 = 1;
                      const obj7 = { value: closure_0(paths[43])(paths[53], paths.paths), done: false };
                      return obj7;
                    }
                  } else {
                    if (1 === tmp6) {
                      if (arg0 === 1) {
                        c4 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c4 = 3;
                        const obj8 = { value, done: true };
                        return obj8;
                      } else {
                        if (null != _default.getGuild(closure_129_0)) {
                          closure_0(paths[54]).transitionToGuild(closure_129_0);
                          const obj2 = closure_0(paths[54]);
                        }
                        guildScheduledEvent = guildScheduledEvent.getGuildScheduledEvent(closure_129_1);
                        closure_0 = guildScheduledEvent;
                        if (guildScheduledEvent == null) {
                          const guildEvent = tmp3(paths[55]).fetchGuildEvent(closure_129_0, closure_129_1, {
                            priority: "foreground",
                          });
                          paths = 2;
                          c4 = 1;
                          const obj9 = { value: guildEvent.catch(() => null), done: false };
                          return obj9;
                        }
                        _default = value.default;
                      }
                    } else if (arg0 === 1) {
                      c4 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c4 = 3;
                      const obj = { value, done: true };
                      return obj;
                    } else {
                      closure_0 = value;
                    }
                    closure_129_2 = closure_0;
                    if (null != closure_129_2) {
                      const obj10 = { eventId: closure_129_2.id, event: closure_129_2 };
                      const result = closure_0(paths[56]).openGuildEventDetails(obj10);
                      const obj3 = closure_0(paths[56]);
                    }
                    c4 = 3;
                    return { value: "JSON", done: null };
                  }
                } catch (tmp35) {
                  c4 = tmp;
                  throw tmp35;
                }
              }
            }),
          );
          flag = true;
        } else if (tmp.MOBILE_WEB_HANDOFF === type) {
          const redirectUrl = payload.redirectUrl;
          ({ nonce, fingerprint } = payload);
          const _HermesInternal = HermesInternal;
          const obj36 = { nonce, fingerprint, skipLoginRedirect: true };
          const result4 = rootNavigationRef1(inviteCode[57]).redirectWithHandoffToken(
            "" + redirectUrl.pathname + redirectUrl.search,
            obj36,
          );
          flag = true;
          let obj19 = rootNavigationRef1(inviteCode[57]);
        } else if (tmp.VOICE_CHANNEL === type) {
          pathname(
            guildTemplateCode(function* () {
              if (c2 === 2) {
                c2 = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp3 === 3) {
                if (arg0 === 1) {
                  throw value;
                } else if (arg0 === 2) {
                  const obj2 = { value, done: true };
                  return obj2;
                } else {
                  return { value: "JSON", done: null };
                }
              } else {
                try {
                  c2 = 2;
                  if (0 === v1) {
                    if (arg0 === 1) {
                      c2 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c2 = 3;
                      const obj3 = { value, done: true };
                      return obj3;
                    } else {
                      let tmp19 = null != tmp4.guildId;
                      if (tmp19) {
                        tmp19 = null != tmp4.channelId;
                      }
                      if (tmp19) {
                        tmp19 = null != tmp4.userId;
                      }
                      if (tmp19) {
                        v1(paths[19]).popAll();
                        v1 = 1;
                        c2 = 1;
                        const obj6 = { value: tmp4(paths[43])(paths[53], paths.paths), done: false };
                        return obj6;
                      }
                    }
                  } else if (arg0 === 1) {
                    c2 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c2 = 3;
                    const obj7 = { value, done: true };
                    return obj7;
                  } else {
                    if (null != _default.getGuild(closure_128_0.guildId)) {
                      tmp4(paths[54]).transitionToGuild(closure_128_0.guildId);
                      const obj = tmp4(paths[54]);
                    }
                    const obj8 = {
                      streamType: constants.GUILD,
                      ownerId: closure_128_0.userId,
                      guildId: closure_128_0.guildId,
                      channelId: closure_128_0.channelId,
                    };
                    v1(paths[58])(obj8);
                    _default = value.default;
                  }
                  let tmp23 = "transfer_cancelled" === closure_128_0.action;
                  if (tmp23) {
                    tmp23 = "xbox" === closure_128_0.via;
                  }
                  if (tmp23) {
                    tmp4(paths[59]).disconnectRemote();
                    const obj4 = tmp4(paths[59]);
                  }
                  c2 = 3;
                  return { value: "JSON", done: null };
                } catch (tmp37) {
                  c2 = tmp;
                  throw tmp37;
                }
              }
            }),
          );
          flag = true;
        } else if (tmp.ICYMI === type) {
          pathname(() => {
            closure_0(inviteCode[60]).navigateToRootTab({ screen: "icymi" });
          });
          flag = true;
        } else if (tmp.GUILD_HOME === type) {
          flag = true;
          if (null != payload.guildId) {
            let tmp91;
            if (null != payload.highlightChannelId) {
              if (null != payload.highlightMessageId) {
                const obj39 = { search: null };
                ({ highlightChannelId: obj17.highlight_channel_id, highlightMessageId: obj17.highlight_message_id } =
                  payload);
                obj39.search = require("keysSorter").stringify({
                  highlight_channel_id: null,
                  highlight_message_id: null,
                });
                tmp91 = obj39;
                const obj16 = require("keysSorter");
                const obj42 = { highlight_channel_id: null, highlight_message_id: null };
              }
            }
            require("router_utils").transitionTo(ticket.CHANNEL(payload.guildId, StaticChannelRoute.GUILD_HOME), tmp91);
            flag = true;
            let obj18 = require("router_utils");
          }
        } else if (tmp.USER_CONNECTIONS_LINK_CALLBACK === type) {
          pathname(() => {
            let hasItem =
              null != closure_0.callbackCode && null != closure_0.callbackState && null != closure_0.provider;
            if (hasItem) {
              items = [, , ,];
              ({ XBOX: arr[0], PLAYSTATION: arr[1], PLAYSTATION_STAGING: arr[2], CRUNCHYROLL: arr[3] } = constants3);
              hasItem = items.includes(closure_0.provider);
            }
            if (hasItem) {
              ({
                provider: obj2.provider,
                callbackCode: obj2.callbackCode,
                callbackState: obj2.callbackState,
              } = closure_0);
              DispatcherDefault.dispatch({
                type: "USER_CONNECTIONS_LINK_CALLBACK",
                provider: null,
                callbackCode: null,
                callbackState: null,
              });
              const obj3 = {
                type: "USER_CONNECTIONS_LINK_CALLBACK",
                provider: null,
                callbackCode: null,
                callbackState: null,
              };
            }
          });
          flag = true;
        } else if (tmp.USER_CONNECTIONS_CALLBACK === type) {
          _require = guildTemplateCode(function* () {
            if (c10 === 2) {
              c10 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp9 === 3) {
              if (arg0 === 1) {
                throw value;
              } else if (arg0 === 2) {
                const obj3 = { value, done: true };
                return obj3;
              } else {
                return { value: "JSON", done: null };
              }
            } else {
              try {
                c10 = 2;
                switch (c9) {
                  case 0:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj4 = { value, done: true };
                      return obj4;
                    } else {
                      closure_7 = tmp4;
                      closure_6 = tmp10;
                      closure_134_0 = undefined;
                      let tmp79 = userId;
                      if (userId === undefined) {
                        tmp79 = null;
                      }
                      closure_134_0 = tmp79;
                      closure_134_1 = undefined;
                      closure_134_2 = undefined;
                      let code;
                      state = undefined;
                      closure_134_5 = undefined;
                      closure_134_6 = undefined;
                      closure_134_7 = undefined;
                      closure_134_8 = undefined;
                      closure_134_9 = undefined;
                      closure_134_10 = undefined;
                      closure_134_11 = undefined;
                      closure_134_12 = undefined;
                      c9 = 1;
                      c10 = 1;
                      return { value: "formatToPlainString", done: true };
                    }
                    break;
                  case 1:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj5 = { value, done: true };
                      return obj5;
                    } else {
                      ({ provider: closure_134_1, searchParams: closure_134_2 } = userId);
                      code = closure_134_2.code;
                      state = closure_134_2.state;
                      closure_134_5 = deeplinkAttemptId(closure_134_2, username);
                      if (null == state) {
                        c10 = 3;
                        c10 = 3;
                        const obj6 = { value, done: true };
                        return obj6;
                      } else {
                        const obj7 = { code, state };
                        closure_134_7 = obj7;
                        closure_2 = closure_134_5;
                        const keys = Object.keys();
                        if (keys === undefined) {
                          closure_4 = tmp141;
                          closure_3 = tmp140;
                          closure_2 = tmp137;
                          closure_1 = keys;
                        } else {
                          closure_4 = tmp141;
                          closure_3 = tmp140;
                          closure_2 = tmp139;
                          closure_1 = keys;
                          while (closure_1[closure_3] !== undefined) {
                            closure_5 = tmp42;
                            closure_4 = tmp40;
                            closure_3 = tmp39;
                            closure_2 = tmp38;
                            closure_1 = tmp37;
                            closure_134_8 = tmp42;
                            if (!closure_134_8.startsWith("openid.")) {
                              continue;
                            } else {
                              if (null == closure_134_6) {
                                closure_134_6 = {};
                              }
                              closure_134_6[closure_134_8] = closure_134_2[closure_134_8];
                              continue;
                            }
                            continue;
                          }
                          closure_5 = tmp42;
                          closure_4 = tmp40;
                          closure_3 = tmp39;
                          closure_2 = tmp38;
                          closure_1 = tmp37;
                        }
                        if (null != closure_134_6) {
                          closure_134_7.openid_params = closure_134_6;
                        }
                        if (null == closure_134_0) {
                          rootNavigationRef1(inviteCode[19]).popAll();
                          const obj18 = rootNavigationRef1(inviteCode[19]);
                          const obj8 = { screen: constants2.CONNECTIONS };
                          userId(inviteCode[23]).openUserSettings(obj8);
                          const obj19 = userId(inviteCode[23]);
                          c9 = 2;
                          c10 = 1;
                          const obj11 = {
                            value: rootNavigationRef1(inviteCode[64]).callback(closure_134_1, closure_134_7),
                            done: false,
                          };
                          return obj11;
                        } else if (closure_134_0.userId !== gameId.getId()) {
                          c10 = 3;
                          return { value: "JSON", done: null };
                        } else {
                          closure_134_7.friend_sync = true;
                          c8 = 1;
                          c9 = 5;
                          c10 = 1;
                          const obj12 = {
                            value: rootNavigationRef1(inviteCode[64]).callback(closure_134_1, closure_134_7),
                            done: false,
                          };
                          return obj12;
                        }
                        tmp139 = closure_134_5;
                      }
                    }
                    break;
                  case 2:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 !== 2) {
                      closure_134_9 = value;
                      const body = closure_134_9.body;
                      let redirect;
                      if (body != null) {
                        redirect = body.redirect;
                      }
                      closure_134_10 = rootNavigationRef1(inviteCode[68]).toURLSafe(redirect);
                      if (null != closure_134_10) {
                        rootNavigationRef1(inviteCode[51]).openURL(closure_134_10.toString());
                        const obj29 = rootNavigationRef1(inviteCode[51]);
                      }
                      const obj28 = rootNavigationRef1(inviteCode[68]);
                    }
                    break;
                  case 3:
                    c8 = 0;
                    const onComplete2 = closure_134_0.onComplete;
                    let onComplete2Result;
                    if (onComplete2 != null) {
                      onComplete2Result = onComplete2(false);
                    }
                    c9 = 6;
                    c10 = 1;
                    const obj13 = { value: onComplete2Result, done: false };
                    return obj13;
                  case 4:
                    c8 = 0;
                    const onComplete = closure_134_0.onComplete;
                    let onCompleteResult;
                    if (onComplete != null) {
                      onCompleteResult = onComplete(true);
                    }
                    c9 = 8;
                    c10 = 1;
                    const obj14 = { value: onCompleteResult, done: false };
                    return obj14;
                  case 5:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c8 = 0;
                      c10 = 3;
                      const obj15 = { value, done: true };
                      return obj15;
                    } else if (closure_134_0.userId !== gameId.getId()) {
                      c8 = 0;
                      c10 = 3;
                      return { value: "JSON", done: null };
                    } else {
                      c8 = 0;
                      const result = userId(inviteCode[65]).setSteamContactSyncConnectionLinked(
                        closure_134_0.userId,
                        true,
                      );
                      c8 = 2;
                      const obj9 = userId(inviteCode[65]);
                      c9 = 7;
                      c10 = 1;
                      const obj17 = { value: rootNavigationRef1(inviteCode[64]).fetch(), done: false };
                      return obj17;
                    }
                    break;
                  case 6:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj20 = { value, done: true };
                      return obj20;
                    } else {
                      c10 = 3;
                      const obj22 = { value: undefined, done: true };
                      return obj22;
                    }
                    break;
                  case 7:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c8 = 0;
                      c10 = 3;
                      const obj23 = { value, done: true };
                      return obj23;
                    } else {
                      c8 = 0;
                    }
                    break;
                  case 8:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj24 = { value, done: true };
                      return obj24;
                    } else {
                      closure_134_11 = value;
                      if (true !== closure_134_11) {
                        if (!obj27.hasAppliedSteamContactSyncSettings(state)) {
                          c8 = 3;
                          c9 = 10;
                          c10 = 1;
                          const obj25 = {
                            value: userId(inviteCode[66]).saveSteamContactSyncSettings(
                              () => userId.userId === id.getId(),
                              undefined,
                              state,
                            ),
                            done: false,
                          };
                          return obj25;
                        }
                        obj27 = userId(inviteCode[65]);
                      }
                      if (true !== closure_134_11) {
                        if (null != handleConnectionCallback.getType()) {
                          c9 = 11;
                          c10 = 1;
                          const obj26 = {
                            value: userId(inviteCode[43])(inviteCode[67], inviteCode.paths),
                            done: false,
                          };
                          return obj26;
                        }
                      }
                    }
                    break;
                  case 9:
                    c8 = 0;
                    logger.info("Steam connection settings could not be saved");
                    break;
                  case 10:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c8 = 0;
                      c10 = 3;
                      const obj = { value, done: true };
                      return obj;
                    } else {
                      c8 = 0;
                    }
                    break;
                  default:
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj30 = { value, done: true };
                      return obj30;
                    } else {
                      closure_134_12 = value.default;
                      let tmp84 = closure_134_0.userId === gameId.getId();
                      if (tmp84) {
                        tmp84 = null != handleConnectionCallback.getType();
                      }
                      if (tmp84) {
                        closure_134_12.startOnboarding();
                      }
                    }
                }
              } catch (tmp90) {
                if (tmp5 === c8) {
                  c10 = tmp3;
                  throw tmp90;
                } else if (tmp2 === tmp91) {
                  c9 = tmp3;
                } else if (tmp === tmp91) {
                  c9 = tmp7;
                } else {
                  c9 = tmp6;
                }
              }
            }
          });
          function handleConnectionCallback() {
            const self = this;
            const apply = closure_0.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          }
          state = payload.searchParams.state;
          if (payload.provider === constants3.STEAM) {
            if (null != state) {
              _require = tmp82(function* () {
                if (c4 === 2) {
                  c4 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp6 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    return { value: "JSON", done: null };
                  }
                } else {
                  try {
                    c4 = 2;
                    if (0 === c3) {
                      if (arg0 === 1) {
                        c4 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c4 = 3;
                        const obj4 = { value, done: true };
                        return obj4;
                      } else {
                        closure_1 = tmp3;
                        closure_0 = tmp7;
                        closure_128_0 = undefined;
                        c3 = 1;
                        c4 = 1;
                        const obj6 = {
                          value: closure_0(inviteCode[65]).takeSteamContactSyncConnection(closure_0.provider, state),
                          done: false,
                        };
                        return obj6;
                      }
                    } else {
                      if (1 === tmp7) {
                        if (arg0 === 1) {
                          c4 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c4 = 3;
                          const obj7 = { value, done: true };
                          return obj7;
                        } else {
                          closure_128_0 = value;
                          if (null != closure_128_0) {
                            c2 = 1;
                            c3 = 3;
                            c4 = 1;
                            const obj8 = {
                              value: closure_0(inviteCode[66]).queueSteamContactSyncSave(() =>
                                handleConnectionCallback(closure_1_0),
                              ),
                              done: false,
                            };
                            return obj8;
                          } else {
                            pathname(() => closure_1_9());
                          }
                        }
                      } else {
                        if (2 === tmp7) {
                          c2 = 0;
                          logger.info("Steam connection callback could not be completed");
                        } else if (arg0 === 1) {
                          c4 = 3;
                          throw value;
                        } else if (arg0 !== 2) {
                          c2 = 0;
                        }
                        c2 = 0;
                        c4 = 3;
                        const obj = { value, done: true };
                        return obj;
                      }
                      c4 = 3;
                    }
                  } catch (tmp23) {
                    if (tmp4 === c2) {
                      c4 = tmp2;
                      throw tmp23;
                    } else {
                      c3 = tmp;
                    }
                  }
                }
              });
              (function handleSteamCallback() {
                const self = this;
                const apply = closure_0.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              })();
              flag = true;
            }
          }
          pathname(() => handleConnectionCallback());
          flag = true;
          tmp82 = guildTemplateCode;
        } else if (tmp.CONNECTIONS === type) {
          pathname(() => {
            rootNavigationRef1(inviteCode[19]).popAll();
            const obj = rootNavigationRef1(inviteCode[19]);
            closure_0(inviteCode[23]).openUserSettings({ screen: constants2.CONNECTIONS });
          });
          flag = true;
        } else if (tmp.GUILD_SETTINGS === type) {
          pathname(() => {
            if (null != closure_0.guildId) {
              const obj = GuildSettingsActionCreatorsDefault;
              obj.open(closure_0.guildId, closure_0.settingsSection, undefined, closure_0.settingsSubsection);
            }
          });
          flag = true;
        } else if (tmp.ACTIVATE_DEVICE === type) {
          rootNavigationRef1(inviteCode[70]).showModal(payload.userCode);
          flag = true;
          let obj14 = rootNavigationRef1(inviteCode[70]);
        } else if (tmp.GUILD_SETTINGS_PICKER === type) {
          pathname(() => {
            const result = GuildSettingsPickerActionCreators.openGuildSettingsPickerModal({
              section: closure_0.settingsSection,
              subsection: closure_0.settingsSubsection,
              feature: closure_0.feature,
            });
          });
          flag = true;
        } else if (tmp.SHARE === type) {
          flag = true;
          if (obj9.isIOS()) {
            rootNavigationRef1(tmp65[19]).popAll();
            let obj10 = rootNavigationRef1(tmp65[19]);
            rootNavigationRef1(tmp65[73]).closeAll();
            let obj12 = rootNavigationRef1(tmp65[19]);
            const obj43 = { text: null, channelId: null, shareId: null, attachmentManifest: null };
            ({
              text: obj13.text,
              channelId: obj13.channelId,
              shareId: obj13.shareId,
              attachmentManifest: obj13.attachmentManifest,
            } = payload);
            obj12.pushLazy(tmp64(tmp65[43])(tmp65[74], tmp65.paths), obj43, SHARE_SCREEN_MODAL_KEY, {
              presentation: "modal",
            });
            flag = true;
            let obj11 = rootNavigationRef1(tmp65[73]);
          }
          obj9 = require("PlatformUtils");
          tmp64 = _require;
        } else {
          if (tmp.CREATE_VOICE_INVITE !== type) {
            if (tmp.SEND_VOICE_HANGOUT_WAVE !== type) {
              if (tmp.ACCOUNT_STANDING === type) {
                pathname(() => {
                  rootNavigationRef1(inviteCode[19]).popAll();
                  const obj = rootNavigationRef1(inviteCode[19]);
                  closure_0(inviteCode[76]).openAccountStanding();
                });
                flag = true;
              } else if (tmp.MOBILE_NATIVE_UPDATE === type) {
                const result5 = rootNavigationRef2(inviteCode[77]).openBuildInstallerUrl(payload.url);
                flag = true;
                let obj8 = rootNavigationRef2(inviteCode[77]);
              } else if (tmp.MOBILE_WEB_REDIRECT_CHECKOUT === type) {
                deepLinkAction = payload.deepLinkAction;
                pathname(
                  guildTemplateCode(function* () {
                    if (paths === 2) {
                      paths = 3;
                      throw new TypeError("Generator functions may not be called on executing generators");
                    } else if (tmp5 === 3) {
                      if (arg0 === 1) {
                        throw value;
                      } else if (arg0 === 2) {
                        const obj2 = { value, done: true };
                        return obj2;
                      } else {
                        return { value: "JSON", done: null };
                      }
                    } else {
                      try {
                        paths = 2;
                        if (0 === c2) {
                          if (arg0 === 1) {
                            paths = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            paths = 3;
                            const obj4 = { value, done: true };
                            return obj4;
                          } else {
                            guildId = undefined;
                            let guild;
                            if (deepLinkAction === constants.PREMIUM_CHECKOUT_SUCCESS) {
                              state("succeeded");
                            } else if (deepLinkAction === constants.PREMIUM_SUBSCRIPTION_UPDATE) {
                              const subscriptions = tmp3(paths[78]).fetchSubscriptions();
                              const obj3 = tmp3(paths[78]);
                            } else if (deepLinkAction === constants.GUILD_BOOST_CHECKOUT_SUCCESS) {
                              tmp2(paths[19]).popAll();
                              guildId = tmp3.guildId;
                              c2 = 1;
                              paths = 1;
                              const obj5 = { value: tmp3(paths[43])(paths[53], paths.paths), done: false };
                              return obj5;
                            }
                            paths = 3;
                          }
                        } else if (arg0 === 1) {
                          paths = 3;
                          throw value;
                        } else if (arg0 !== 2) {
                          guild = value.default.getGuild(guildId);
                          if (null != guild) {
                            tmp3(paths[54]).transitionToGuild(guildId);
                            tmp2(paths[79])(guild);
                            const obj6 = tmp3(paths[54]);
                          }
                          const _default = value.default;
                        }
                        paths = 3;
                        const obj = { value, done: true };
                        return obj;
                      } catch (tmp16) {
                        paths = tmp;
                        throw tmp16;
                      }
                    }
                  }),
                );
                flag = true;
              } else if (tmp.SHOP === type) {
                pathname(() => {
                  const obj3 = {
                    analyticsLocations: null,
                    analyticsSource: null,
                    screen: null,
                    initialProductSkuId: null,
                  };
                  items = [AnalyticsLocationDefault.DEEPLINK];
                  obj3.analyticsLocations = items;
                  obj3.analyticsSource = AnalyticsLocationDefault.DEEPLINK;
                  ({ screen: obj2.screen, skuId: obj2.initialProductSkuId } = closure_0);
                  const result = CollectiblesActionCreators.openCollectiblesShopMobile(obj3);
                });
                flag = true;
              } else if (tmp.AUTHORIZED_APPS === type) {
                pathname(() => {
                  rootNavigationRef1(inviteCode[19]).popAll();
                  const obj = rootNavigationRef1(inviteCode[19]);
                  closure_0(inviteCode[23]).openUserSettings({ screen: constants2.AUTHORIZED_APPS });
                });
                flag = true;
              } else if (tmp.DAVE_PROTOCOL_VERIFICATION === type) {
                pathname(() => {
                  const obj2 = { userId: closure_0.userId, fingerprint: null };
                  const fingerprint = closure_0.fingerprint;
                  obj2.fingerprint = fingerprint.replaceAll(" ", "+");
                  const result = SecureFramesPlatformUtilsDefault.handleSecureFramesUserVerificationLink(obj2);
                });
                flag = true;
              } else if (tmp.AGE_VERIFICATION_AGEKEY_RETURN === type) {
                pathname(() => {
                  AgeKeyReturnHandler.handleAgeKeyReturn({
                    result: closure_0.result,
                    ageKeySaved: closure_0.ageKeySaved,
                    verificationId: closure_0.verificationId,
                  });
                });
                flag = true;
              } else if (tmp.QUESTS === type) {
                pathname(() => {
                  if (null != closure_0.questId) {
                    const obj2 = {
                      questId: closure_0.questId,
                      event: constants.QUEST_SHARE_LINK_DEEP_LINKED_INTO_MOBILE_CLIENT,
                      sourceQuestContent: QuestContent.QuestContent.QUEST_EMBED_MOBILE,
                      properties: null,
                    };
                    const obj3 = { referrer_id: closure_0.referrerId };
                    obj2.properties = obj3;
                    AnalyticsActions.trackQuestEvent(obj2);
                  }
                  let sort;
                  if (closure_0 != null) {
                    sort = closure_0.sort;
                  }
                  let filter;
                  if (closure_0 != null) {
                    filter = closure_0.filter;
                  }
                  const obj5 = { scrollToQuestId: closure_0.questId, sort: null, filter: null, fromContent: null };
                  let tmp9 = null;
                  if (null != sort) {
                    tmp9 = null;
                    if ("" !== sort) {
                      tmp9 = sort;
                    }
                  }
                  obj5.sort = tmp9;
                  let tmp10 = null;
                  if (null != filter) {
                    tmp10 = null;
                    if ("" !== filter) {
                      tmp10 = filter;
                    }
                  }
                  obj5.filter = tmp10;
                  obj5.fromContent = QuestContent.QuestContent.QUEST_SHARE_LINK;
                  QuestUtils.openQuestHome(obj5);
                });
                flag = true;
              } else if (tmp.QUEST_HOME_PREVIEW === type) {
                pathname(() => {
                  const obj2 = { screen: constants2.QUESTS, params: { previewAdCreativeIds: closure_0.adCreativeIds } };
                  openUserSettings.openUserSettings(obj2);
                });
                flag = true;
              } else if (tmp.QUEST_BAR_PREVIEW === type) {
                pathname(() => {
                  ModalActionCreatorsDefault.popAll();
                  NavigationRouteUtils.navigateToRootTab({ screen: "guilds", guildId });
                  const obj3 = { screen: "guilds", guildId };
                  const questBarCreativePreview = BountyActionCreators.fetchQuestBarCreativePreview(
                    closure_0.adCreativeId,
                    AdPlacement.AdPlacement.MOBILE_HOME_DOCK_AREA,
                  );
                });
                flag = true;
              } else if (tmp.GIFT === type) {
                pathname(() => {
                  const obj2 = { analyticsLocations: null };
                  items = [rootNavigationRef1(inviteCode[38]).DEEPLINK];
                  obj2.analyticsLocations = items;
                  closure_0(inviteCode[88]).openGiftModal(obj2);
                });
                flag = true;
              } else if (tmp.NITRO_HOME === type) {
                pathname(() => {
                  const section = closure_0.section;
                  PremiumNitroNavigationStore.setState({ scrollToSectionId: section });
                  openUserSettings.openUserSettings({ screen: constants2.PREMIUM });
                  const obj2 = { screen: constants2.PREMIUM };
                });
                flag = true;
              } else if (tmp.ACTIVITY === type) {
                ({
                  applicationId: obj7.applicationId,
                  referrerId: obj7.referrerId,
                  customId: obj7.customId,
                  linkId: obj7.linkId,
                  channelId: obj7.channelId,
                  isDeepLink: obj7.isDeepLink,
                } = payload);
                rootNavigationRef1(inviteCode[89])({
                  applicationId: null,
                  referrerId: null,
                  customId: null,
                  linkId: null,
                  channelId: null,
                  isDeepLink: null,
                });
                flag = true;
                const obj44 = {
                  applicationId: null,
                  referrerId: null,
                  customId: null,
                  linkId: null,
                  channelId: null,
                  isDeepLink: null,
                };
              } else if (tmp.CONNECTED_GAMES === type) {
                pathname(() => {
                  rootNavigationRef1(inviteCode[19]).popAll();
                  const obj = rootNavigationRef1(inviteCode[19]);
                  const obj3 = { screen: constants2.CONTENT_AND_SOCIAL, params: { tab: constants.CONNECTED_GAMES } };
                  closure_0(inviteCode[23]).openUserSettings(obj3);
                });
                flag = true;
              } else if (tmp.BOOST_MARKETING === type) {
                pathname(() => {
                  BoostingActionCreators.openApplyBoostModal(closure_0.guildId);
                });
                flag = true;
              } else if (tmp.BOOST_SETTINGS === type) {
                pathname(() => {
                  rootNavigationRef1(inviteCode[19]).popAll();
                  const obj = rootNavigationRef1(inviteCode[19]);
                  closure_0(inviteCode[23]).openUserSettings({ screen: constants2.GUILD_BOOSTING });
                });
                flag = true;
              } else if (tmp.QUEST_PREVIEW_TOOL === type) {
                pathname(() => {
                  ModalActionCreatorsDefault.popAll();
                  closeVoicePanelsDefault();
                  const timerId = setTimeout(() => {
                    const obj2 = { screen: constants2.QUEST_PREVIEW_TOOL_2, params: { questId: closure_1_0.questId } };
                    closure_0(inviteCode[23]).openUserSettings(obj2);
                  }, 1);
                });
                flag = true;
              } else if (tmp.SUBSCRIPTION_SETTINGS === type) {
                pathname(() => {
                  rootNavigationRef1(inviteCode[19]).popAll();
                  const obj = rootNavigationRef1(inviteCode[19]);
                  const result = closure_0(inviteCode[92]).openSubscriptionSettingsFromDeepLink();
                });
                flag = true;
              } else if (tmp.GAME_PROFILE === type) {
                gameId = payload.gameId;
                pathname(() => {
                  ModalActionCreatorsDefault.popAll();
                  const _default = GameProfileActionCreators.default;
                  _default.openGameProfileModal({
                    gameId,
                    source: GameProfileAnalyticUtils.GameProfileSources.Deeplink,
                    gameProfileModalChecks: { shouldOpenGameProfile: true, gameId },
                  });
                });
                flag = true;
              } else if (tmp.MESSAGE_REQUESTS === type) {
                rootNavigationRef1(inviteCode[19]).popAll();
                let obj4 = rootNavigationRef1(inviteCode[19]);
                rootNavigationRef3 = require("RootNavigationRef").getRootNavigationRef();
                flag = true;
                if (null != rootNavigationRef3) {
                  if (rootNavigationRef3.isReady()) {
                    rootNavigationRef3.navigate("message-requests");
                    flag = true;
                  } else {
                    pathname(() => {
                      rootNavigationRef3.navigate("message-requests");
                    });
                    flag = true;
                  }
                }
                let obj5 = require("RootNavigationRef");
              } else if (tmp.CONJURE === type) {
                rootNavigationRef1(inviteCode[19]).popAll();
                let obj2 = rootNavigationRef1(inviteCode[19]);
                const result6 = require("openConjureHomeScreen").openConjureHomeScreenWhenReady(payload.projectId);
                flag = true;
                let obj3 = require("openConjureHomeScreen");
              } else if (tmp.CONJURE_PROJECT_LINK === type) {
                applicationId = payload.applicationId;
                ticket = payload.ticket;
                if (true === isAppStartupNavigation) {
                  pathname(() => {
                    if (obj.hasConjureGuildWithoutExposure("handleSupportedURL")) {
                      openConjureProjectLinkSheetDefault(applicationId, ticket);
                    }
                    obj = ConjureGuildExperiment;
                  });
                  let flag3 = true;
                } else {
                  flag3 = require("ConjureGuildExperiment").hasConjureGuildWithoutExposure("handleSupportedURL");
                  if (flag3) {
                    rootNavigationRef1(tmp3[97])(applicationId, ticket);
                    flag3 = true;
                  }
                  let obj = require("ConjureGuildExperiment");
                  tmp3 = inviteCode;
                }
                flag = flag3;
              } else {
                flag = false;
                if (tmp.CHECKPOINT === type) {
                  const result7 = require("openCheckpointFromLink").openCheckpointFromLink();
                  flag = true;
                  const obj56 = require("openCheckpointFromLink");
                }
              }
            }
          }
          pathname(() => {
            const result = instant_invite_InstantInviteUtils.showInstantInviteActionSheetForChannel(
              closure_0.channelId,
            );
          });
          flag = true;
        }
      }
    }
    ({ guildId, channelId } = payload);
    conversationId = null;
    if (payload.type === tmp.MESSAGE) {
      ({ messageId, summaryId, conversationId } = payload);
    }
    flag = true;
    if (tmp142) {
      const obj47 = { guildId, channelId, messageId, navigationSettings: null, summaryId: null, conversationId: null };
      const obj48 = { safe, navigationReplace, waitForConnection, skipMessageFetch, isAppStartupNavigation };
      obj47.navigationSettings = obj48;
      obj47.summaryId = summaryId;
      obj47.conversationId = conversationId;
      rootNavigationRef1(inviteCode[33])(obj47);
      flag = true;
    }
    tmp142 = null != guildId && null != channelId;
  }
  if (flag) {
    const result8 = require("BrowserManager").browserManagerCloseBrowser();
    const obj55 = require("BrowserManager");
  }
  return flag;
}
