// discord_app/modules/user_profile/native/BotUserProfileContent.tsx
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import ClipboardUtils from "../../../utils/ClipboardUtils.native.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const View = fn(17).View;
const Constants = fn(7679);
({ PROFILE_CONTENT_BOTTOM_PADDING: metroImportDefault, PROFILE_CONTENT_WITHOUT_STATUS_TOP_PADDING: closure_8 } =
  Constants);
const ACTION_SHEET_MAX_WIDTH = fn(7614).ACTION_SHEET_MAX_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11, Fragment: closure_12 } = jsxProd);
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/BotUserProfileContent.tsx");

export default noop.memo(function BotUserProfileContent(user) {
  user = user.user;
  const channel = user.channel;
  ({ displayProfile, showUserProfileActionSheet, navigationReplace: dependencyMap } = user);
  noop = undefined;
  let guild_id;
  ({ disableMessage, scrollPosition } = user);
  const tmp3 = channel(8833)();
  const tmp5 = channel(15670)(ACTION_SHEET_MAX_WIDTH);
  ({ bannerAnimatedStyle, bannerImageAnimatedStyle, contentAnimatedStyle, blurAnimatedProps, showBlur } = channel(
    15676,
  )({ scrollPosition, bannerHeight: tmp5 }));
  const tmp6 = channel(15676)({ scrollPosition, bannerHeight: tmp5 });
  const trackUserProfileAction = user(8852).useUserProfileAnalyticsContext().trackUserProfileAction;
  let obj = user(8852);
  items = [UserStore];
  const stateFromStores = user(504).useStateFromStores(items, () => currentUser.getCurrentUser());
  let obj2 = user(504);
  let guildId;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  let id;
  if (channel != null) {
    id = channel.id;
  }
  const name = channel(5820).useName(guildId, id, user);
  const obj3 = channel(5820);
  noop = channel(5259).useUserTag(user);
  let application;
  if (displayProfile != null) {
    application = displayProfile.application;
  }
  channel(15679)(user, "BotUserProfileContent");
  let result = tmp(13053)(application);
  const tmp16 = channel;
  const tmpResult = channel(5259);
  guild_id = undefined;
  const tmpResult7 = channel(13069);
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  const items1 = [guild_id, user];
  const memo = noop.useMemo(() => {
    if (null != guild_id) {
      if (null != user) {
        const obj = {};
        items = [tmp2.id];
        obj[tmp] = items;
      }
      return {};
    }
  }, items1);
  const tmpResult1Result = channel(13069)(tmp16);
  const subscribeGuildMembers = user(12414).useSubscribeGuildMembers(memo, "BotUserProfileContent");
  const tmp7Result = user(12414);
  const tmp22 = channel(14752)(user.id);
  const tmp21 = channel(8838)(displayProfile);
  ({ primaryColor, theme, secondaryColor } = channel(8831)({ user, displayProfile }));
  const tmp23 = channel(8831)({ user, displayProfile });
  const userProfileColors = user(8742).useUserProfileColors({ theme, primaryColor, secondaryColor });
  const containerBackground = userProfileColors.containerBackground;
  if (null != user) {
    if (null != stateFromStores) {
      const obj4 = {
        user,
        displayProfile,
        bannerHeight: tmp5,
        bannerAnimatedStyle,
        bannerImageAnimatedStyle,
        blurAnimatedProps,
        showBlur,
      };
      const items2 = [closure_10(tmp(15677), obj4), ,];
      const obj5 = { style: null, children: null };
      const items3 = [tmp3.bannerButtons, bannerAnimatedStyle];
      obj5.style = items3;
      const obj6 = { user, currentUser: stateFromStores, application, displayProfile, channel };
      obj5.children = closure_10(tmp(15680), obj6);
      items2[1] = closure_10(tmp(1659).View, obj5);
      const obj7 = { style: contentAnimatedStyle, children: null };
      const obj8 = { user, guildId: null, backgroundColor: null, statusStyle: null };
      let guildId1;
      if (displayProfile != null) {
        guildId1 = displayProfile.guildId;
      }
      obj8.guildId = guildId1;
      obj8.backgroundColor = tmp25;
      const obj9 = { backgroundColor: tmp26 };
      obj8.statusStyle = obj9;
      const items4 = [closure_10(tmp7(8848).OpenableUserProfileAvatar, obj8)];
      const items5 = [, ,];
      ({ profileContentWrapper: arr4[0], profileContent: arr4[1] } = tmp3);
      let num = 0;
      if (null == tmp22) {
        num = closure_8;
      }
      const obj11 = { style: null, children: null };
      const obj12 = { paddingTop: num, paddingBottom: channel(1634)().bottom + closure_7 };
      items5[2] = obj12;
      obj11.style = items5;
      const obj13 = {
        customStatusActivity: tmp22,
        hasCustomProfileTheme: null != primaryColor,
        onPressTruncatedStatus: function handlePressTruncatedStatus() {
          const obj = ActionSheetActionCreatorsDefault;
          const obj2 = { user, guildId: guild_id, channelId: null };
          let id;
          if (channel != null) {
            id = channel.id;
          }
          obj2.channelId = id;
          obj.openLazy(
            asyncRequireImpl(14751, dependencyMap.paths),
            "UserProfileCustomStatusActionSheet",
            obj2,
            "stack",
          );
        },
        style: null,
        emojiOnlyStyle: null,
      };
      ({ customStatusBubble: obj10.style, emojiOnlyCustomStatusBubble: obj10.emojiOnlyStyle } = tmp3);
      const items6 = [closure_10(tmp(14740), obj13), ,];
      const obj14 = { style: tmp3.primaryInfo, children: null };
      const obj15 = {
        user,
        guildId: guild_id,
        displayName: name,
        pronouns: null,
        badges: null,
        badgeContainerBackground: null,
        displayNameAccessibilityHint: null,
        onPressDisplayName: null,
        onPressUserTag: null,
        onPressPronouns: null,
        showBadgeToastOnPress: true,
      };
      let pronouns;
      if (displayProfile != null) {
        pronouns = displayProfile.pronouns;
      }
      function handleCopyUsername() {
        trackUserProfileAction({ action: "COPY_USERNAME" });
        ClipboardUtils.copy(closure_4);
        const result = ToastUtils.presentUsernameCopied();
      }
      obj15.pronouns = pronouns;
      obj15.badges = tmp21;
      obj15.badgeContainerBackground = containerBackground;
      function handlePressPronouns() {
        trackUserProfileAction({ action: "PRESS_PRONOUNS" });
        ToastUtils.presentUserPronouns();
      }
      const intl = tmp7(1113).intl;
      obj15.displayNameAccessibilityHint = intl.string(tmp7(1113).t.y5MwJy);
      obj15.onPressDisplayName = handleCopyUsername;
      obj15.onPressUserTag = handleCopyUsername;
      obj15.onPressPronouns = handlePressPronouns;
      const items7 = [closure_10(tmp(14753), obj15), ,];
      const obj16 = { user };
      items7[1] = closure_10(tmp(15711), obj16);
      const obj17 = {
        style: tmp3.primaryButtons,
        maxWidth: ACTION_SHEET_MAX_WIDTH,
        primaryButton: null,
        secondaryButton: null,
      };
      let tmp44Result;
      const tmpResult8 = tmp(14753);
      if (null != application) {
        if (tmpResult1Result) {
          result = tmp7(12197).hasInstallConfiguration(application);
          const tmp7Result4 = tmp7(12197);
        }
        if (result) {
          const obj18 = { application, botUserId: user.id, channel, guildId: guild_id };
          tmp44Result = closure_10(tmp(15715), obj18);
          const tmpResult10 = tmp(15715);
        }
      }
      obj17.primaryButton = tmp44Result;
      const obj19 = {
        icon: null,
        text: null,
        variant: "secondary",
        disabled: null,
        grow: true,
        accessibilityHint: null,
        onPress: null,
      };
      const obj20 = { size: "sm", color: tmp(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
      obj19.icon = closure_10(tmp7(6756).ChatIcon, obj20);
      const intl2 = tmp7(1113).intl;
      obj19.text = intl2.string(tmp7(1113).t.zROXEV);
      obj19.disabled = disableMessage;
      const intl3 = tmp7(1113).intl;
      const obj21 = { name: null };
      const tmpResult9 = tmp(15714);
      obj21.name = tmp(5259).getName(user);
      obj19.accessibilityHint = intl3.formatToPlainString(tmp7(1113).t.zFfSFQ, obj21);
      obj19.onPress = trackUserProfileAction(function* () {
        trackUserProfileAction({ action: "SEND_MESSAGE" });
        tmp3(tmp16[30]).hideAllActionSheets();
        tmp3(tmp16[30]);
        tmp3(tmp16[42]).popAll();
        tmp3(tmp16[42]);
        yield tmp3(tmp16[43]).openPrivateChannel({ recipientIds: user.id, navigationReplace });
        if (1 === tmp7) {
          c3 = 0;
          closure_128_0 = tmp16;
          const result = user(tmp16[24]).presentPrivateChannelOpenFailed(closure_128_0);
          c5 = 3;
          user(tmp16[24]);
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c3 = 0;
        }
        return value;
      });
      obj17.secondaryButton = closure_10(tmp7(5739).Button, obj19);
      items7[2] = closure_10(tmpResult9, obj17);
      obj14.children = items7;
      items6[1] = closure_11(guild_id, obj14);
      let tmp42Result2 = null;
      if (null != stateFromStores) {
        const obj22 = { style: tmp3.cards, children: null };
        const obj23 = { user, currentUser: stateFromStores, guildId: guild_id, style: null };
        const items8 = [tmp3.card];
        const obj24 = { backgroundColor: containerBackground };
        items8[1] = obj24;
        obj23.style = items8;
        const items9 = [closure_10(tmp(15716), obj23), , ,];
        const obj25 = { userId: user.id, displayProfile, channel };
        items9[1] = closure_10(tmp(14763), obj25);
        let tmp42Result = null != guild_id;
        if (tmp42Result) {
          const obj26 = { userId: user.id, guildId: guild_id };
          const items10 = [closure_10(tmp(7657), obj26)];
          const obj27 = {
            user,
            currentUser: stateFromStores,
            guildId: guild_id,
            channelId: null,
            showUserProfile: null,
          };
          let id1;
          if (channel != null) {
            id1 = channel.id;
          }
          const obj28 = { children: null };
          obj27.channelId = id1;
          obj27.showUserProfile = showUserProfileActionSheet;
          items10[1] = closure_10(tmp(15772), obj27);
          obj28.children = items10;
          tmp42Result = closure_11(closure_12, obj28);
          const tmpResult12 = tmp(15772);
        }
        items9[2] = tmp42Result;
        const obj29 = { userId: user.id, onBack: showUserProfileActionSheet };
        items9[3] = closure_10(tmp(15775), obj29);
        obj22.children = items9;
        tmp42Result2 = closure_11(tmp28, obj22);
      }
      const obj30 = { children: null };
      items6[2] = tmp42Result2;
      obj11.children = items6;
      items4[1] = closure_11(guild_id, obj11);
      obj7.children = items4;
      items2[2] = closure_11(tmp(1659).View, obj7);
      obj30.children = items2;
      return closure_11(closure_12, obj30);
    }
  }
  return null;
});
