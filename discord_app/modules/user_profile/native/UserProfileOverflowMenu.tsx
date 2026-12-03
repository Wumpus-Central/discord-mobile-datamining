// discord_app/modules/user_profile/native/UserProfileOverflowMenu.tsx
import asyncRequireImpl from "../../../../_runtime/02122_asyncRequireImpl.js";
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
import openUserContextMenuCommandsDefault from "openUserContextMenuCommands.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelRTCStore from "../../calls/ChannelRTCStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";

require = fn;
const View = fn(17).View;
const UserProfileThemeTypes = fn(7617).UserProfileThemeTypes;
const Constants = fn(1071);
({ AVATAR_MAX_SIZE: closure_11, ChannelTypesSets: closure_12, RelationshipTypes: map1 } = Constants);
const ParticipantTypes = fn(5359).ParticipantTypes;
let closure_15 = fn(11329).GameOrganizationInviteSources;
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17 } = jsxProd);
let closure_18 = [];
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
  constants = undefined;
  closure_16 = undefined;
  let installAppPropsFromProfileApplication;
  const tmp2 = application;
  items = [analyticsLocations];
  const stateFromStoresObject = user(application[12]).useStateFromStoresObject(items, () => ({
    relationshipType: RelationshipStore.getRelationshipType(user.id),
    isIgnored: RelationshipStore.isIgnored(user.id),
    isLinkedGameOrganizationInviteRecipient: isGameOrganizationInviteRecipientDefault(
      user,
      currentUser.id,
      RelationshipStore,
    ),
  }));
  ({ relationshipType, isLinkedGameOrganizationInviteRecipient, isIgnored } = stateFromStoresObject);
  let obj = user(application[12]);
  let items1 = [newestAnalyticsLocation, trackUserProfileAction];
  const stateFromStoresObject1 = user(application[12]).useStateFromStoresObject(items1, () => ({
    selectedChannel: trackUserProfileAction.getChannel(newestAnalyticsLocation.getChannelId()),
    selectedVoiceChannelId: newestAnalyticsLocation.getVoiceChannelId(),
  }));
  const selectedChannel = stateFromStoresObject1.selectedChannel;
  const selectedVoiceChannelId = stateFromStoresObject1.selectedVoiceChannelId;
  let obj2 = user(application[12]);
  let obj3 = user(application[14]);
  [arr3, arr4] = channel(user(application[14]).useServerInviteRows(user.id), 2);
  const tmp5 = channel(user(application[14]).useServerInviteRows(user.id), 2);
  const tmp8 = currentUser(application[15])(user.id);
  let tmp9 = tmp8;
  if (tmp8) {
    tmp9 = arr3.length + arr4.length > 0;
  }
  let arr5 = tmp7(tmp2[16])("user_profile_overflow_menu");
  if (isLinkedGameOrganizationInviteRecipient) {
    isLinkedGameOrganizationInviteRecipient = tmp8;
  }
  if (isLinkedGameOrganizationInviteRecipient) {
    isLinkedGameOrganizationInviteRecipient = arr5.length > 0;
  }
  const tmp6 = null != analyticsLocations.getNickname(user.id);
  if (!isLinkedGameOrganizationInviteRecipient) {
    arr5 = closure_18;
  }
  const tmpResult = user(tmp2[17]);
  const invitableGameOrganizationsFullSubLabel = user(tmp2[18]).getInvitableGameOrganizationsFullSubLabel(
    tmp7(tmp2[18])(tmpResult.useInvitableGameOrganizationsFetch(arr5).data),
  );
  const tmpResult15 = user(tmp2[18]);
  let result = user(tmp2[19]).isIarUserReportingEnabled("User Profile Options - Mobile");
  const tmpResult16 = user(tmp2[19]);
  const userProfileAnalyticsContext = user(tmp2[20]).useUserProfileAnalyticsContext();
  context = userProfileAnalyticsContext.context;
  trackUserProfileAction = userProfileAnalyticsContext.trackUserProfileAction;
  const tmpResult17 = user(tmp2[20]);
  const tmp7ResultResult = currentUser(tmp2[21])(currentUser(tmp2[22]).USER_PROFILE_OVERFLOW_MENU);
  analyticsLocations = tmp7ResultResult.analyticsLocations;
  newestAnalyticsLocation = tmp7ResultResult.newestAnalyticsLocation;
  let guild_id;
  const tmp7Result = currentUser(tmp2[21]);
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  const tmp7Result1Result = currentUser(tmp2[23])(user.id, guild_id);
  guildId = undefined;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  const tmp7Result3 = currentUser(tmp2[23]);
  const isShopThisLookMobileEnabled = user(tmp2[24]).useIsShopThisLookMobileEnabled("UserProfileOverflowMenu");
  const tmpResult18 = user(tmp2[24]);
  const equippedCollectibleSkuIds = user(tmp2[25]).useEquippedCollectibleSkuIds(user.id, guildId);
  const ref = selectedChannel.useRef(null);
  const tmpResult19 = user(tmp2[25]);
  const tmp22 = currentUser(tmp2[26])();
  const shopThisLookMarketing = user(tmp2[27]).useShopThisLookMarketing(user.id, guildId, isShopThisLookMobileEnabled);
  const items2 = [user.id, guildId];
  ({ isVisible, markAsDismissed } = shopThisLookMarketing);
  const callback = selectedChannel.useCallback(() => {
    const result = openShopThisLookActionSheet.openShopThisLookActionSheet({ userId: user.id, guildId });
  }, items2);
  const tmpResult20 = user(tmp2[27]);
  canRing = user(tmp2[29]).useCanRing(user, selectedVoiceChannelId);
  const tmpResult21 = user(tmp2[29]);
  const items3 = [context];
  const stateFromStoresObject2 = user(tmp2[12]).useStateFromStoresObject(items3, () => {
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
  const items4 = [user.id, , ,];
  let id1;
  if (channel != null) {
    id1 = channel.id;
  }
  items4[1] = id1;
  items4[2] = context;
  items4[3] = analyticsLocations;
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
  }, items4);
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
  let tmp32 = isShopThisLookMobileEnabled;
  if (isShopThisLookMobileEnabled) {
    tmp32 = equippedCollectibleSkuIds.length > 0;
  }
  constants = tmp32;
  let id3;
  const tmp30 = callback1;
  const tmpResult22 = user(tmp2[12]);
  if (application != null) {
    id3 = application.id;
  }
  let guildId2;
  if (displayProfile != null) {
    guildId2 = displayProfile.guildId;
  }
  const tmp7Result2Result = currentUser(tmp2[31])(user, id3, guildId2);
  let guildId3;
  if (displayProfile != null) {
    guildId3 = displayProfile.guildId;
  }
  const items5 = [];
  if (null != guildId3) {
    let obj5 = { label: null, action: null };
    let intl = tmp(tmp2[32]).intl;
    obj5.label = intl.string(tmp(tmp2[32]).t.GISTta);
    obj5.action = function action() {
      trackUserProfileAction({ action: "PRESS_VIEW_MAIN_PROFILE", analyticsLocations });
      callback1(false);
    };
    items5.push(obj5);
  }
  let guildId4;
  if (tmp7Result1Result != null) {
    guildId4 = tmp7Result1Result.guildId;
  }
  let tmp40 = null != guildId4;
  if (tmp40) {
    let guildId5;
    if (displayProfile != null) {
      guildId5 = displayProfile.guildId;
    }
    tmp40 = null == guildId5;
  }
  if (tmp40) {
    let obj6 = { label: null, action: null };
    const intl2 = tmp(tmp2[32]).intl;
    obj6.label = intl2.string(tmp(tmp2[32]).t.DisZzB);
    obj6.action = function action() {
      trackUserProfileAction({ action: "PRESS_VIEW_SERVER_PROFILE", analyticsLocations });
      callback1();
    };
    items5.push(obj6);
  }
  const items6 = [];
  if (currentUser.id !== id) {
    let tmp43 = null != channel && !channel.isThread() && channel.isOwner(currentUser.id);
    if (tmp43) {
      const recipients = channel.recipients;
      let hasItem;
      if (recipients != null) {
        hasItem = recipients.includes(id);
      }
      tmp43 = hasItem;
    }
    if (tmp43) {
      const obj7 = { label: null, variant: "destructive", action: null };
      const intl3 = tmp(tmp2[32]).intl;
      obj7.label = intl3.string(tmp(tmp2[32]).t["n5zMI+"]);
      obj7.action = function action() {
        ChannelActionCreatorsDefault.removeRecipient(channel.id, id);
        ActionSheetActionCreatorsDefault.hideActionSheet();
      };
      items6.push(obj7);
    }
    if (relationshipType !== tmp30.FRIEND) {
      if (tmp32) {
        const obj8 = { label: null, action: null };
        const intl5 = tmp(tmp2[32]).intl;
        obj8.label = intl5.string(tmp(tmp2[32]).t.xNdRDO);
        obj8.action = function action() {
          const result = openShopThisLookActionSheet.openShopThisLookActionSheet({ userId: id, guildId });
        };
        items5.push(obj8);
      }
      const obj9 = { isIgnored, isBlocked: relationshipType === callback1.BLOCKED };
      const ignoreMenuItem = tmp(tmp2[38]).getIgnoreMenuItem(obj4, obj9);
      if (null != ignoreMenuItem) {
        items6.push(ignoreMenuItem);
      }
      const tmpResult23 = tmp(tmp2[38]);
      const obj10 = { isBlocked: relationshipType === callback1.BLOCKED };
      items6.push(tmp(tmp2[38]).getBlockMenuItem(obj4, obj10));
      if (relationshipType !== callback1.BLOCKED) {
        const obj11 = {
          isInIarUserReportingExperiment: result,
          guildId: guildId1,
          reportEntrypoint: "UserProfileOverflowMenu",
        };
        const reportMenuItem = tmp(tmp2[38]).getReportMenuItem(obj4, obj11);
        if (null != reportMenuItem) {
          items6.push(reportMenuItem);
        }
        const bot = user.bot;
        let tmp54 = !bot;
        if (!bot) {
          tmp54 = tmp9;
        }
        if (tmp54) {
          const obj12 = { label: null, action: null };
          const intl6 = tmp(tmp2[32]).intl;
          obj12.label = intl6.string(tmp(tmp2[32]).t.Sd8Ixw);
          obj12.action = function action() {
            trackUserProfileAction({ action: "PRESS_INVITE_TO_SERVER", analyticsLocations });
            const result = GuildInviteUtils.showGuildInviteActionSheet(id, newestAnalyticsLocation);
          };
          items5.push(obj12);
        }
        if (isLinkedGameOrganizationInviteRecipient) {
          const obj13 = { label: null, subLabel: null, disabled: null, action: null };
          const intl7 = tmp(tmp2[32]).intl;
          obj13.label = intl7.string(tmp7(tmp2[39])["wkSug+"]);
          obj13.subLabel = invitableGameOrganizationsFullSubLabel;
          obj13.disabled = null != invitableGameOrganizationsFullSubLabel;
          obj13.action = function action() {
            return openGameOrganizationInvitePickerDefault(id, constants.USER_PROFILE);
          };
          items5.push(obj13);
        }
        const tmpResult25 = tmp(tmp2[38]);
      }
      const tmpResult24 = tmp(tmp2[38]);
    } else {
      const intl4 = tmp(tmp2[32]).intl;
      const string = intl4.string;
      let t = tmp(tmp2[32]).t;
      if (tmp6) {
        let stringResult = string(t["8pOYUE"]);
      } else {
        stringResult = string(t.BGYkaH);
      }
      const obj14 = {
        label: stringResult,
        action() {
          trackUserProfileAction({ action: "PRESS_SET_FRIEND_NICKNAME", analyticsLocations });
          ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(15411, dependencyMap.paths), {
            userId: id,
            showUserProfile: callback1,
          });
          const obj = { action: "PRESS_SET_FRIEND_NICKNAME", analyticsLocations };
          const obj3 = { userId: id, showUserProfile: callback1 };
          ActionSheetActionCreatorsDefault.hideActionSheet();
        },
      };
      t = items5.push(obj14);
    }
  }
  let tmp57 = !canRing;
  if (canRing) {
    tmp57 = null == selectedVoiceChannelId;
  }
  if (!tmp57) {
    let tmp58 = userIsInCall;
    if (userIsInCall) {
      tmp58 = !stateFromStoresObject2.isUserRinging;
    }
    tmp57 = tmp58;
  }
  if (tmp57) {
    const DeveloperMode = tmp(tmp2[42]).DeveloperMode;
    const setting = DeveloperMode.getSetting();
    if (!setting) {
      const obj15 = { label: null, action: null };
      const intl9 = tmp(tmp2[32]).intl;
      obj15.label = intl9.string(tmp(tmp2[32]).t.y5MwJy);
      obj15.action = function action() {
        trackUserProfileAction({ action: "COPY_USERNAME", analyticsLocations });
        const obj = { action: "COPY_USERNAME", analyticsLocations };
        const obj2 = ClipboardUtils;
        obj2.copy(UserUtilsDefault.getUserTag(user, { decoration: "never", identifiable: "always" }));
        const result = ToastUtils.presentUsernameCopied();
      };
      items5.push(obj15);
    }
    if (user.bot) {
      if (null != application) {
        closure_16 = tmp(tmp2[46]).supportsEmbeddedSurface(application, tmp(tmp2[47]).EmbeddedSurfaceType.MAIN);
        const tmpResult26 = tmp(tmp2[46]);
        installAppPropsFromProfileApplication = tmp(tmp2[48]).getInstallAppPropsFromProfileApplication(application);
        const obj16 = { label: null, action: null };
        const intl11 = tmp(tmp2[32]).intl;
        obj16.label = intl11.string(tmp(tmp2[32]).t.WqhZss);
        obj16.action = function action() {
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
        items5.push(obj16);
        const tmpResult27 = tmp(tmp2[48]);
      }
    }
    if (setting) {
      let guildId6;
      if (displayProfile != null) {
        guildId6 = displayProfile.guildId;
      }
      const obj17 = { avatarGuildId: guildId6, bannerUrl: null };
      let bannerURL;
      if (displayProfile != null) {
        const obj18 = { canAnimate: true, size: canRing };
        bannerURL = displayProfile.getBannerURL(obj18);
      }
      obj17.bannerUrl = bannerURL;
      items5.push(tmp(tmp2[38]).getDeveloperCopyMenuItem(obj4, obj17));
      const tmpResult28 = tmp(tmp2[38]);
    }
    let hasItem1 = null != channel && null != selectedChannel;
    if (hasItem1) {
      const TEXTUAL = userIsInCall.TEXTUAL;
      hasItem1 = TEXTUAL.has(selectedChannel.type);
    }
    if (hasItem1) {
      const obj19 = { label: null, action: null };
      const intl10 = tmp(tmp2[32]).intl;
      obj19.label = intl10.string(tmp(tmp2[32]).t.PHjkRE);
      obj19.action = function action() {
        return openUserContextMenuCommandsDefault({
          userId: id,
          selectedChannel,
          showUserProfile: callback1,
          analyticsLocations,
        });
      };
      items5.push(obj19);
    }
    if (null != tmp7Result2Result) {
      items5.push(tmp7Result2Result);
    }
    if (0 !== items5.length) {
      const obj20 = { value: analyticsLocations, children: null };
      const obj21 = { ref, children: null };
      const obj22 = { style: tmp22, children: null };
      const obj23 = { items: null, onOpen: null, children: null };
      const items7 = [items5, items6];
      obj23.items = items7;
      obj23.onOpen = function onOpen() {
        if (closure_15) {
          const result = ShopThisLookAnalyticsUtils.trackShopThisLookMenuAction(
            ShopThisLookAnalyticsUtils.ShopThisLookMenuAction.MENU_VIEWED,
            UserProfileThemeTypes.ACTION_SHEET,
          );
        }
      };
      obj23.children = function children(ref) {
        const merged = Object.assign(ref, Object.assign({ ref: 0 }));
        const obj = { ref: ref.ref };
        const merged1 = Object.assign(merged);
        obj.size = "sm";
        obj.variant = "secondary-overlay";
        const intl = user(application[32]).intl;
        obj.accessibilityLabel = intl.string(user(application[32]).t["+zofAD"]);
        obj.icon = closure_16(user(application[55]).MoreHorizontalIcon, {
          size: "sm",
          color: currentUser(application[56]).colors.WHITE,
        });
        return closure_16(user(application[54]).IconButton, obj);
      };
      obj22.children = closure_16(tmp(tmp2[52]).ContextMenu, obj23);
      obj21.children = closure_16(tmp7(tmp2[51]).View, obj22);
      const items8 = [closure_16(selectedVoiceChannelId, obj21)];
      const obj24 = { targetRef: ref, visible: isVisible, onDismiss: markAsDismissed, onPress: callback };
      items8[1] = closure_16(tmp7(tmp2[57]), obj24);
      obj20.children = items8;
      let tmp70 = installAppPropsFromProfileApplication(tmp(tmp2[21]).AnalyticsLocationProvider, obj20);
    } else {
      tmp70 = null;
    }
    return tmp70;
  } else {
    const intl8 = tmp(tmp2[32]).intl;
    const string2 = intl8.string;
    let t2 = tmp(tmp2[32]).t;
    if (userIsInCall) {
      let string2Result = string2(t2.ygslb0);
    } else {
      string2Result = string2(t2.bHa9kN);
    }
    const obj25 = {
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
    t2 = items5.push(obj25);
  }
}
