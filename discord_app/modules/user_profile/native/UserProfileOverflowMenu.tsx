// discord_app/modules/user_profile/native/UserProfileOverflowMenu.tsx
import asyncRequireImpl from "../../../../_runtime/02128_asyncRequireImpl.js";
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import showUserProfileActionSheetDefault from "showUserProfileActionSheet.tsx";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import ClipboardUtils from "../../../utils/ClipboardUtils.native.tsx";
import ChannelActionCreatorsDefault from "../../../actions/ChannelActionCreators.tsx";
import CallActionCreatorsDefault from "../../../actions/CallActionCreators.tsx";
import isGameOrganizationInviteRecipientDefault from "../../game_organization_invites/isGameOrganizationInviteRecipient.tsx";
import openGameOrganizationInvitePickerDefault from "../../game_organization_invites/native/openGameOrganizationInvitePicker.tsx";
import getApplicationInstallURL from "../../applications/getApplicationInstallURL.tsx";
import GuildInviteUtils from "../../instant_invite/native/GuildInviteUtils.tsx";
import openShopThisLookActionSheet from "../../collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx";
import ShopThisLookAnalyticsUtils from "../../collectibles/shop_this_look/ShopThisLookAnalyticsUtils.tsx";
import openShareUserProfileModal from "openShareUserProfileModal.tsx";
import openUserContextMenuCommandsDefault from "openUserContextMenuCommands.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelRTCStore from "../../calls/ChannelRTCStore.tsx";
import GameOrganizationApplicationConfigStore from "../../game_organizations/GameOrganizationApplicationConfigStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";

require = fn;
const View = fn(17).View;
const UserProfileThemeTypes = fn(7888).UserProfileThemeTypes;
const Constants = fn(1071);
({ AVATAR_MAX_SIZE: closure_12, ChannelTypesSets: map1, RelationshipTypes: closure_14 } = Constants);
const ParticipantTypes = fn(5593).ParticipantTypes;
let closure_16 = fn(12014).GameOrganizationInviteSources;
const jsxProd = fn(21);
({ jsx: closure_17, jsxs: closure_18 } = jsxProd);
let closure_19 = [];
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileOverflowMenu.tsx");

export default function UserProfileOverflowMenu(user) {
  user = user.user;
  const currentUser = user.currentUser;
  const application = user.application;
  ({ displayProfile, channel } = user);
  let context;
  let trackUserProfileAction;
  let analyticsLocations;
  let newestAnalyticsLocation;
  let guildId;
  let canRing;
  let userIsInCall;
  let callback1;
  let id;
  closure_15 = undefined;
  constants = undefined;
  let installAppPropsFromProfileApplication;
  const tmp2 = application;
  items = [newestAnalyticsLocation];
  const stateFromStoresObject = user(application[13]).useStateFromStoresObject(items, () => ({
    relationshipType: RelationshipStore.getRelationshipType(user.id),
    isIgnored: RelationshipStore.isIgnored(user.id),
    isLinkedGameOrganizationInviteRecipient: isGameOrganizationInviteRecipientDefault(
      user,
      currentUser.id,
      RelationshipStore,
    ),
  }));
  ({ relationshipType, isLinkedGameOrganizationInviteRecipient, isIgnored } = stateFromStoresObject);
  let obj = user(application[13]);
  let items1 = [guildId, analyticsLocations];
  const stateFromStoresObject1 = user(application[13]).useStateFromStoresObject(items1, () => ({
    selectedChannel: analyticsLocations.getChannel(guildId.getChannelId()),
    selectedVoiceChannelId: guildId.getVoiceChannelId(),
  }));
  const selectedChannel = stateFromStoresObject1.selectedChannel;
  const selectedVoiceChannelId = stateFromStoresObject1.selectedVoiceChannelId;
  let obj2 = user(application[13]);
  let obj3 = user(application[15]);
  [arr3, arr4] = channel(user(application[15]).useServerInviteRows(user.id), 2);
  const tmp5 = channel(user(application[15]).useServerInviteRows(user.id), 2);
  const tmp8 = currentUser(application[16])(user.id);
  let tmp9 = tmp8;
  if (tmp8) {
    tmp9 = arr3.length + arr4.length > 0;
  }
  let arr5 = tmp7(tmp2[17])("user_profile_overflow_menu");
  if (isLinkedGameOrganizationInviteRecipient) {
    isLinkedGameOrganizationInviteRecipient = tmp8;
  }
  if (isLinkedGameOrganizationInviteRecipient) {
    isLinkedGameOrganizationInviteRecipient = arr5.length > 0;
  }
  const tmp6 = null != newestAnalyticsLocation.getNickname(user.id);
  if (!isLinkedGameOrganizationInviteRecipient) {
    arr5 = closure_19;
  }
  const data = user(tmp2[18]).useInvitableGameOrganizationsFetch(arr5).data;
  if (isLinkedGameOrganizationInviteRecipient) {
    let length;
    if (data != null) {
      length = data.length;
    }
    isLinkedGameOrganizationInviteRecipient = 0 !== length;
  }
  const tmpResult = user(tmp2[18]);
  const items2 = [trackUserProfileAction];
  const stateFromStores = user(tmp2[13]).useStateFromStores(items2, () => trackUserProfileAction.getConfigs());
  const tmpResult17 = user(tmp2[13]);
  const invitableGameOrganizationsFullSubLabel = user(tmp2[19]).getInvitableGameOrganizationsFullSubLabel(
    tmp7(tmp2[19])(data),
    stateFromStores,
  );
  const tmpResult18 = user(tmp2[19]);
  let result = user(tmp2[20]).isIarUserReportingEnabled("User Profile Options - Mobile");
  const tmpResult19 = user(tmp2[20]);
  const isProfileEmbedShareButtonMobileEnabled = user(tmp2[21]).useIsProfileEmbedShareButtonMobileEnabled(
    "UserProfileOverflowMenu",
  );
  const tmpResult20 = user(tmp2[21]);
  const userProfileAnalyticsContext = user(tmp2[22]).useUserProfileAnalyticsContext();
  context = userProfileAnalyticsContext.context;
  trackUserProfileAction = userProfileAnalyticsContext.trackUserProfileAction;
  const tmpResult21 = user(tmp2[22]);
  const tmp7ResultResult = currentUser(tmp2[23])(currentUser(tmp2[24]).USER_PROFILE_OVERFLOW_MENU);
  analyticsLocations = tmp7ResultResult.analyticsLocations;
  newestAnalyticsLocation = tmp7ResultResult.newestAnalyticsLocation;
  let guild_id;
  const tmp7Result = currentUser(tmp2[23]);
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  const tmp7Result1Result = currentUser(tmp2[25])(user.id, guild_id);
  guildId = undefined;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  const tmp7Result4 = currentUser(tmp2[25]);
  const isShopThisLookMobileEnabled = user(tmp2[26]).useIsShopThisLookMobileEnabled("UserProfileOverflowMenu");
  const tmpResult22 = user(tmp2[26]);
  const equippedCollectibleSkuIds = user(tmp2[27]).useEquippedCollectibleSkuIds(user.id, guildId);
  const ref = selectedChannel.useRef(null);
  const tmpResult23 = user(tmp2[27]);
  const tmp25 = currentUser(tmp2[28])();
  const shopThisLookMarketing = user(tmp2[29]).useShopThisLookMarketing(user.id, guildId, isShopThisLookMobileEnabled);
  const items3 = [user.id, guildId];
  ({ isVisible, markAsDismissed } = shopThisLookMarketing);
  const callback = selectedChannel.useCallback(() => {
    const result = openShopThisLookActionSheet.openShopThisLookActionSheet({ userId: user.id, guildId });
  }, items3);
  const tmpResult24 = user(tmp2[29]);
  canRing = user(tmp2[31]).useCanRing(user, selectedVoiceChannelId);
  const tmpResult25 = user(tmp2[31]);
  const items4 = [context];
  const stateFromStoresObject2 = user(tmp2[13]).useStateFromStoresObject(items4, () => {
    let tmp = canRing;
    if (canRing) {
      tmp = null != selectedVoiceChannelId;
    }
    let participant = null;
    if (tmp) {
      participant = ChannelRTCStore.getParticipant(selectedVoiceChannelId, user.id);
    }
    const obj = { userIsInCall: null != participant, isUserRinging: null };
    let ringing = null != participant;
    if (ringing) {
      ringing = participant.type === ParticipantTypes.USER;
    }
    if (ringing) {
      ringing = participant.ringing;
    }
    obj.isUserRinging = ringing;
    return obj;
  });
  userIsInCall = stateFromStoresObject2.userIsInCall;
  const items5 = [user.id, , ,];
  let id1;
  if (channel != null) {
    id1 = channel.id;
  }
  items5[1] = id1;
  items5[2] = context;
  items5[3] = analyticsLocations;
  callback1 = selectedChannel.useCallback((showGuildProfile) => {
    const obj = {};
    const merged = Object.assign(context);
    obj.showGuildProfile = showGuildProfile;
    obj.userId = user.id;
    id = undefined;
    if (channel != null) {
      id = channel.id;
    }
    obj.channelId = id;
    obj.sourceAnalyticsLocations = analyticsLocations;
    obj.ignoreBlockedSpeedBump = true;
    showUserProfileActionSheetDefault(obj);
  }, items5);
  id = user.id;
  if (channel != null) {
    const guildId1 = channel.getGuildId();
  }
  let obj4 = {
    user,
    channelId: null,
    location: null,
    analyticsLocations: null,
    trackUserProfileAction: null,
    showUserProfile: null,
  };
  let id2;
  if (channel != null) {
    id2 = channel.id;
  }
  obj4.channelId = id2;
  obj4.location = newestAnalyticsLocation;
  obj4.analyticsLocations = analyticsLocations;
  obj4.trackUserProfileAction = trackUserProfileAction;
  obj4.showUserProfile = callback1;
  let tmp35 = isShopThisLookMobileEnabled;
  if (isShopThisLookMobileEnabled) {
    tmp35 = equippedCollectibleSkuIds.length > 0;
  }
  closure_15 = tmp35;
  let obj5 = {
    botUser: user,
    applicationId: null,
    shouldFetch: null,
    entryPoint: "bot_profile",
    location: "UserProfileOverflowMenu",
  };
  let id3;
  const tmp33 = id;
  const tmpResult26 = user(tmp2[13]);
  if (application != null) {
    id3 = application.id;
  }
  obj5.applicationId = id3;
  obj5.shouldFetch = user.bot;
  const tmp7Result2Result = currentUser(tmp2[33])(obj5);
  let id4;
  const tmp7Result5 = currentUser(tmp2[33]);
  if (application != null) {
    id4 = application.id;
  }
  let guildId2;
  if (displayProfile != null) {
    guildId2 = displayProfile.guildId;
  }
  const tmp7Result3Result = currentUser(tmp2[34])(user, id4, guildId2);
  let guildId3;
  if (displayProfile != null) {
    guildId3 = displayProfile.guildId;
  }
  const items6 = [];
  if (null != guildId3) {
    let obj6 = { label: null, action: null };
    let intl = tmp(tmp2[35]).intl;
    obj6.label = intl.string(tmp(tmp2[35]).t.GISTta);
    obj6.action = function action() {
      trackUserProfileAction({ action: "PRESS_VIEW_MAIN_PROFILE", analyticsLocations });
      callback1(false);
    };
    items6.push(obj6);
  }
  let guildId4;
  if (tmp7Result1Result != null) {
    guildId4 = tmp7Result1Result.guildId;
  }
  let tmp46 = null != guildId4;
  if (tmp46) {
    let guildId5;
    if (displayProfile != null) {
      guildId5 = displayProfile.guildId;
    }
    tmp46 = null == guildId5;
  }
  if (tmp46) {
    const obj7 = { label: null, action: null };
    const intl2 = tmp(tmp2[35]).intl;
    obj7.label = intl2.string(tmp(tmp2[35]).t.DisZzB);
    obj7.action = function action() {
      trackUserProfileAction({ action: "PRESS_VIEW_SERVER_PROFILE", analyticsLocations });
      callback1();
    };
    items6.push(obj7);
  }
  if (isProfileEmbedShareButtonMobileEnabled) {
    const obj8 = { label: null, action: null };
    const intl3 = tmp(tmp2[35]).intl;
    obj8.label = intl3.string(tmp(tmp2[35]).t["sFN1/M"]);
    obj8.action = function action() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      const result = openShareUserProfileModal.openShareUserProfileModal({ userId: id });
    };
    items6.push(obj8);
  }
  const items7 = [];
  if (currentUser.id !== id) {
    let tmp50 = null != channel && !channel.isThread() && channel.isOwner(currentUser.id);
    if (tmp50) {
      const recipients = channel.recipients;
      let hasItem;
      if (recipients != null) {
        hasItem = recipients.includes(id);
      }
      tmp50 = hasItem;
    }
    if (tmp50) {
      const obj9 = { label: null, variant: "destructive", action: null };
      const intl4 = tmp(tmp2[35]).intl;
      obj9.label = intl4.string(tmp(tmp2[35]).t["n5zMI+"]);
      obj9.action = function action() {
        ChannelActionCreatorsDefault.removeRecipient(channel.id, id);
        ActionSheetActionCreatorsDefault.hideActionSheet();
      };
      items7.push(obj9);
    }
    if (relationshipType !== tmp33.FRIEND) {
      if (tmp35) {
        const obj10 = { label: null, action: null };
        const intl6 = tmp(tmp2[35]).intl;
        obj10.label = intl6.string(tmp(tmp2[35]).t.xNdRDO);
        obj10.action = function action() {
          const result = openShopThisLookActionSheet.openShopThisLookActionSheet({ userId: id, guildId });
        };
        items6.push(obj10);
      }
      const obj11 = { isIgnored, isBlocked: relationshipType === id.BLOCKED };
      const ignoreMenuItem = tmp(tmp2[42]).getIgnoreMenuItem(obj4, obj11);
      if (null != ignoreMenuItem) {
        items7.push(ignoreMenuItem);
      }
      const tmpResult27 = tmp(tmp2[42]);
      const obj12 = { isBlocked: relationshipType === id.BLOCKED };
      items7.push(tmp(tmp2[42]).getBlockMenuItem(obj4, obj12));
      if (relationshipType !== id.BLOCKED) {
        const obj13 = {
          isInIarUserReportingExperiment: result,
          guildId: guildId1,
          reportEntrypoint: "UserProfileOverflowMenu",
        };
        const reportMenuItem = tmp(tmp2[42]).getReportMenuItem(obj4, obj13);
        if (null != reportMenuItem) {
          items7.push(reportMenuItem);
        }
        const bot = user.bot;
        let tmp61 = !bot;
        if (!bot) {
          tmp61 = tmp9;
        }
        if (tmp61) {
          const obj14 = { label: null, action: null };
          const intl7 = tmp(tmp2[35]).intl;
          obj14.label = intl7.string(tmp(tmp2[35]).t.Sd8Ixw);
          obj14.action = function action() {
            trackUserProfileAction({ action: "PRESS_INVITE_TO_SERVER", analyticsLocations });
            const result = GuildInviteUtils.showGuildInviteActionSheet(id, newestAnalyticsLocation);
          };
          items6.push(obj14);
        }
        if (isLinkedGameOrganizationInviteRecipient) {
          const obj15 = { label: null, subLabel: null, disabled: null, action: null };
          const intl8 = tmp(tmp2[35]).intl;
          obj15.label = intl8.string(tmp7(tmp2[43])["wkSug+"]);
          obj15.subLabel = invitableGameOrganizationsFullSubLabel;
          obj15.disabled = null != invitableGameOrganizationsFullSubLabel;
          obj15.action = function action() {
            return openGameOrganizationInvitePickerDefault(id, constants.USER_PROFILE);
          };
          items6.push(obj15);
        }
        const tmpResult29 = tmp(tmp2[42]);
      }
      const tmpResult28 = tmp(tmp2[42]);
    } else {
      const intl5 = tmp(tmp2[35]).intl;
      const string = intl5.string;
      let t = tmp(tmp2[35]).t;
      if (tmp6) {
        let stringResult = string(t["8pOYUE"]);
      } else {
        stringResult = string(t.BGYkaH);
      }
      const obj16 = {
        label: stringResult,
        action() {
          trackUserProfileAction({ action: "PRESS_SET_FRIEND_NICKNAME", analyticsLocations });
          ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(16309, dependencyMap.paths), {
            userId: id,
            showUserProfile: callback1,
          });
          const obj = { action: "PRESS_SET_FRIEND_NICKNAME", analyticsLocations };
          const obj3 = { userId: id, showUserProfile: callback1 };
          ActionSheetActionCreatorsDefault.hideActionSheet();
        },
      };
      t = items6.push(obj16);
    }
  }
  let tmp64 = !canRing;
  if (canRing) {
    tmp64 = null == selectedVoiceChannelId;
  }
  if (!tmp64) {
    let tmp65 = userIsInCall;
    if (userIsInCall) {
      tmp65 = !stateFromStoresObject2.isUserRinging;
    }
    tmp64 = tmp65;
  }
  if (tmp64) {
    const DeveloperMode = tmp(tmp2[46]).DeveloperMode;
    const setting = DeveloperMode.getSetting();
    if (!setting) {
      const obj17 = { label: null, action: null };
      const intl10 = tmp(tmp2[35]).intl;
      obj17.label = intl10.string(tmp(tmp2[35]).t.y5MwJy);
      obj17.action = function action() {
        trackUserProfileAction({ action: "COPY_USERNAME", analyticsLocations });
        const obj = { action: "COPY_USERNAME", analyticsLocations };
        const obj2 = ClipboardUtils;
        obj2.copy(UserUtilsDefault.getUserTag(user, { decoration: "never", identifiable: "always" }));
        const result = ToastUtils.presentUsernameCopied();
      };
      items6.push(obj17);
    }
    if (user.bot) {
      if (null != application) {
        constants = tmp(tmp2[50]).supportsEmbeddedSurface(application, tmp(tmp2[51]).EmbeddedSurfaceType.MAIN);
        const tmpResult30 = tmp(tmp2[50]);
        installAppPropsFromProfileApplication = tmp(tmp2[52]).getInstallAppPropsFromProfileApplication(application);
        const obj18 = { label: null, action: null };
        const intl12 = tmp(tmp2[35]).intl;
        obj18.label = intl12.string(tmp(tmp2[35]).t.WqhZss);
        obj18.action = function action() {
          trackUserProfileAction({ action: "COPY_APP_LINK", analyticsLocations });
          const obj2 = getApplicationInstallURL;
          if (closure_16) {
            const obj3 = { applicationId: application.id, referrerId: currentUser.id };
            let activityLaunchURL = obj2.getActivityLaunchURL(obj3);
          } else {
            const obj4 = { id: application.id };
            const merged = Object.assign(closure_17);
            activityLaunchURL = obj2.getApplicationInstallURL(obj4);
          }
          ClipboardUtils.copy(activityLaunchURL);
          const obj = { action: "COPY_APP_LINK", analyticsLocations };
          ToastUtils.presentLinkCopied();
        };
        items6.push(obj18);
        const tmpResult31 = tmp(tmp2[52]);
      }
    }
    if (setting) {
      let guildId6;
      if (displayProfile != null) {
        guildId6 = displayProfile.guildId;
      }
      const obj19 = { avatarGuildId: guildId6, bannerUrl: null };
      let bannerURL;
      if (displayProfile != null) {
        const obj20 = { canAnimate: true, size: userIsInCall };
        bannerURL = displayProfile.getBannerURL(obj20);
      }
      obj19.bannerUrl = bannerURL;
      items6.push(tmp(tmp2[42]).getDeveloperCopyMenuItem(obj4, obj19));
      const tmpResult32 = tmp(tmp2[42]);
    }
    let hasItem1 = null != channel && null != selectedChannel;
    if (hasItem1) {
      const TEXTUAL = callback1.TEXTUAL;
      hasItem1 = TEXTUAL.has(selectedChannel.type);
    }
    if (hasItem1) {
      const obj21 = { label: null, action: null };
      const intl11 = tmp(tmp2[35]).intl;
      obj21.label = intl11.string(tmp(tmp2[35]).t.PHjkRE);
      obj21.action = function action() {
        return openUserContextMenuCommandsDefault({
          userId: id,
          selectedChannel,
          showUserProfile: callback1,
          analyticsLocations,
        });
      };
      items6.push(obj21);
    }
    if (null != tmp7Result2Result) {
      const obj22 = {
        label: tmp7Result2Result.label,
        IconComponent: tmp(tmp2[55]).MagicWandIcon,
        action: tmp7Result2Result.onEdit,
      };
      items6.push(obj22);
    }
    if (null != tmp7Result3Result) {
      items6.push(tmp7Result3Result);
    }
    if (0 !== items6.length) {
      const obj23 = { value: analyticsLocations, children: null };
      const obj24 = { ref, children: null };
      const obj25 = { style: tmp25, children: null };
      const obj26 = { items: null, onOpen: null, children: null };
      const items8 = [items6, items7];
      obj26.items = items8;
      obj26.onOpen = function onOpen() {
        if (closure_15) {
          const result = ShopThisLookAnalyticsUtils.trackShopThisLookMenuAction(
            ShopThisLookAnalyticsUtils.ShopThisLookMenuAction.MENU_VIEWED,
            UserProfileThemeTypes.ACTION_SHEET,
          );
        }
      };
      obj26.children = function children(ref) {
        const merged = Object.assign(ref, Object.assign({ ref: 0 }));
        const obj = { ref: ref.ref };
        const merged1 = Object.assign(merged);
        obj.size = "sm";
        obj.variant = "secondary-overlay";
        const intl = user(application[35]).intl;
        obj.accessibilityLabel = intl.string(user(application[35]).t["+zofAD"]);
        obj.icon = closure_17(user(application[60]).MoreHorizontalIcon, {
          size: "sm",
          color: currentUser(application[61]).colors.WHITE,
        });
        return closure_17(user(application[59]).IconButton, obj);
      };
      obj25.children = installAppPropsFromProfileApplication(tmp(tmp2[57]).ContextMenu, obj26);
      obj24.children = installAppPropsFromProfileApplication(tmp7(tmp2[56]).View, obj25);
      const items9 = [installAppPropsFromProfileApplication(selectedVoiceChannelId, obj24)];
      const obj27 = { targetRef: ref, visible: isVisible, onDismiss: markAsDismissed, onPress: callback };
      items9[1] = installAppPropsFromProfileApplication(tmp7(tmp2[62]), obj27);
      obj23.children = items9;
      let tmp78 = closure_18(tmp(tmp2[23]).AnalyticsLocationProvider, obj23);
    } else {
      tmp78 = null;
    }
    return tmp78;
  } else {
    const intl9 = tmp(tmp2[35]).intl;
    const string2 = intl9.string;
    let t2 = tmp(tmp2[35]).t;
    if (userIsInCall) {
      let string2Result = string2(t2.ygslb0);
    } else {
      string2Result = string2(t2.bHa9kN);
    }
    const obj28 = {
      label: string2Result,
      action() {
        let str = "RING";
        if (userIsInCall) {
          str = "STOP_RINGING";
        }
        trackUserProfileAction({ action: str, analyticsLocations });
        const obj2 = CallActionCreatorsDefault;
        if (userIsInCall) {
          items = [user.id];
          obj2.stopRinging(selectedVoiceChannelId, items);
        } else {
          const items1 = [user.id];
          obj2.ring(selectedVoiceChannelId, items1, "user_profile_overflow_menu");
        }
        const obj = { action: str, analyticsLocations };
      },
    };
    t2 = items6.push(obj28);
  }
  const tmp7Result6 = currentUser(tmp2[34]);
}
