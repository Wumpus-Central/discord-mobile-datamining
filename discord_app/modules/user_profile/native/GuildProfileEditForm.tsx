// discord_app/modules/user_profile/native/GuildProfileEditForm.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import PremiumUtilsDefault from "../../../utils/PremiumUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useAnalyticsLocationsDefault from "../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import UserProfileSettingsActionCreators from "../UserProfileSettingsActionCreators.tsx";
import ProfileCustomizationUtils from "../../profile_customization/ProfileCustomizationUtils.tsx";
import BadgeDirectoryActionCreators from "../../badges/BadgeDirectoryActionCreators.tsx";
import PremiumUpsellUtilsDefault from "../../../utils/native/PremiumUpsellUtils.tsx";
import PremiumFeaturesCards from "../../user_settings/premium/native/PremiumFeaturesCards.tsx";
import openPremiumModalDefault from "../../premium/native/openPremiumModal.tsx";
import UserProfilePremiumTryItOutMobileRefreshExperiment from "../experiments/UserProfilePremiumTryItOutMobileRefreshExperiment.tsx";
import UserProfileEditBannerButtonDefault from "UserProfileEditBannerButton.tsx";
import UserProfileUpsellCardDefault from "UserProfileUpsellCard.tsx";
import UserProfileFloatingUpsellDefault from "UserProfileFloatingUpsell.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../_runtime/metro/00019__.js";
import BadgeDirectoryStore from "../../badges/BadgeDirectoryStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

require = fn;
function EditGuildProfileBanner(user) {
  user = user.user;
  ({ guildId: importDefault, guildMemberProfile: dependencyMap, pendingBanner } = user);
  ({ displayProfile, guildMember, pendingAvatarSrc, pendingThemeColors, disabled } = user);
  let result = PremiumUtilsDefault.canUsePremiumGuildMemberProfile(user);
  c4 = result;
  const analyticsLocations = useAnalyticsLocationsDefault(AnalyticsLocationDefault.EDIT_BANNER).analyticsLocations;
  let obj2 = { value: analyticsLocations, children: null };
  let obj3 = {
    user,
    displayProfile,
    pendingBanner,
    pendingAvatarSrc,
    pendingThemeColors,
    showProfilePreviewButton: false,
    showEditButton: null,
    onPressEdit: null,
    editButtonAccessibilityLabel: null,
    editDisabled: null,
  };
  if (result) {
    result = null != guildMember;
  }
  obj3.showEditButton = result;
  obj3.onPressEdit = function handleEditBanner() {
    if (c4) {
      let obj = {
        user,
        analyticsLocations,
        guildId,
        showRemoveBanner: null,
        onBannerChange: null,
        onGifBannerSelect: null,
      };
      const tmpResult = ActionSheetActionCreatorsDefault;
      const tmp13 = asyncRequireImpl(16479, dependencyMap.paths);
      banner = undefined;
      if (banner != null) {
        banner = banner.banner;
      }
      obj.showRemoveBanner = ProfileCustomizationUtils.showRemoveBanner(pendingBanner, banner);
      obj.onBannerChange = function onBannerChange(banner) {
        return user(dependencyMap[17]).setPendingChanges({ guildId, banner });
      };
      obj.onGifBannerSelect = function openGifPicker() {
        guildId(dependencyMap[13]).hideActionSheet();
        const obj = guildId(dependencyMap[13]);
        const obj3 = { profileAssetType: null, selectionContext: null, guildId: null };
        const obj2 = guildId(dependencyMap[13]);
        obj3.profileAssetType = user(dependencyMap[19]).ProfileAssetType.BANNER;
        obj3.selectionContext = user(dependencyMap[19]).GIFSelectionContext.PROFILE_EDIT;
        obj3.guildId = guildId;
        obj2.openLazy(user(dependencyMap[15])(dependencyMap[18], dependencyMap.paths), "Select GIF Banner", obj3);
      };
      tmpResult.openLazy(tmp13, "Change Banner", obj);
    } else {
      let obj2 = {
        initialUpsellKey: constants2.PREMIUM_GUILD_PROFILE,
        analyticsLocation: null,
        analyticsLocations: null,
        analyticsProperties: null,
      };
      let obj3 = {
        section: AnalyticsSections.PREMIUM_GUILD_MEMBER_PROFILE,
        object: constants.EDIT_GUILD_PROFILE_BANNER,
      };
      obj2.analyticsLocation = obj3;
      obj2.analyticsLocations = analyticsLocations;
      const obj4 = { type: PremiumUpsellTypes.PREMIUM_GUILD_IDENTITY_MODAL };
      obj2.analyticsProperties = obj4;
      const result = PremiumUpsellUtilsDefault.handleShowUpsellAlert(obj2);
      const tmpResult2 = PremiumUpsellUtilsDefault;
    }
  };
  const intl = tmp5(1113).intl;
  obj3.editButtonAccessibilityLabel = intl.string(user(1113).t["95hPAe"]);
  obj3.editDisabled = disabled;
  obj2.children = closure_17(UserProfileEditBannerButtonDefault, obj3);
  return closure_17(user(7627).AnalyticsLocationProvider, obj2);
}
function GuildProfileTryItOutUpsellExperimentWrapper(onButtonPress) {
  onButtonPress = onButtonPress.onButtonPress;
  const obj = UserProfilePremiumTryItOutMobileRefreshExperiment;
  if (obj.useTryItOutMobileRefreshConfig("GuildProfileEditForm").enabled) {
    const obj2 = {
      text: null,
      buttonText: null,
      buttonVariant: "experimental_premium-primary",
      onButtonPress: null,
      onLayout: null,
    };
    const intl3 = util.intl;
    obj2.text = intl3.string(util.t.YIZS5B);
    const intl4 = util.intl;
    obj2.buttonText = intl4.string(util.t.pj0XBN);
    obj2.onButtonPress = onButtonPress;
    obj2.onLayout = onButtonPress.onLayout;
    let tmp6Result = closure_1_17(UserProfileFloatingUpsellDefault, obj2);
    const tmp3Result = UserProfileFloatingUpsellDefault;
  } else {
    const obj3 = { style: null, ctaText: null, onPress: null, children: null };
    items = [tmp4.floatingUpsell];
    const obj4 = { bottom: nativeDefault.space.PX_16 + tmp5.bottom };
    items[1] = obj4;
    obj3.style = items;
    const intl = util.intl;
    obj3.ctaText = intl.string(util.t.pj0XBN);
    obj3.onPress = onButtonPress;
    const obj5 = { variant: "body-sm/normal", children: null };
    const intl2 = util.intl;
    obj5.children = intl2.string(util.t.YIZS5B);
    obj3.children = closure_1_17(Text_Text.Text, obj5);
    tmp6Result = closure_1_17(UserProfileUpsellCardDefault, obj3);
    const tmp3Result2 = UserProfileUpsellCardDefault;
  }
  return tmp6Result;
}
let closure_3 = ["nick", "bio", "guild_tag"];
get_ActivityIndicator = fn(17);
({ ScrollView: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const Constants = fn(1071);
({ AnalyticsObjects: closure_11, AnalyticsSections } = Constants);
({
  DISPLAY_NAME_MAX_LENGTH: map1,
  PRONOUNS_MAX_LENGTH: closure_14,
  UpsellTypes: closure_15,
  AnalyticsPages,
} = Constants);
const PremiumUpsellTypes = fn(1391).PremiumUpsellTypes;
const jsxProd = fn(21);
({ jsx: closure_17, jsxs: closure_18 } = jsxProd);
let closure_19 = [1];
let closure_20 = { page: AnalyticsPages.USER_SETTINGS, section: AnalyticsSections.SETTINGS_CUSTOMIZE_PROFILE };
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/GuildProfileEditForm.tsx");

export default function GuildProfileEditForm(currentUser) {
  currentUser = currentUser.currentUser;
  const header = currentUser.header;
  let guild;
  let analyticsLocations;
  const tmp3 = guild(analyticsLocations[29])();
  const tmp4 = guild(analyticsLocations[23])();
  const bioMaxLength = currentUser(analyticsLocations[30]).useBioMaxLength({ location: "guild_profile_edit_form" });
  let obj = currentUser(analyticsLocations[30]);
  const ref = noop.useRef(null);
  const ref1 = noop.useRef(null);
  const ref2 = noop.useRef(null);
  const ref3 = noop.useRef(null);
  const insets = guild(analyticsLocations[24])({ includeKeyboardHeight: true }).insets;
  const PX_16 = guild(analyticsLocations[27]).space.PX_16;
  const obj3 = { insets, inputs: null, scrollViewRef: null };
  items = [
    { ref: ref1, offset: { type: "toRef", ref: ref2, extraOffset: PX_16 } },
    { ref: ref2, offset: { type: "toRef", ref: ref3, extraOffset: PX_16 } },
  ];
  const obj6 = { ref: ref3, offset: null };
  const obj7 = { type: "toValue", value: null };
  const obj4 = { ref: ref1, offset: { type: "toRef", ref: ref2, extraOffset: PX_16 } };
  const obj5 = { ref: ref2, offset: { type: "toRef", ref: ref3, extraOffset: PX_16 } };
  const tmp7 = guild(analyticsLocations[31])();
  obj7.value = guild(analyticsLocations[27]).space.PX_64;
  obj6.offset = obj7;
  items[2] = obj6;
  obj3.inputs = items;
  obj3.scrollViewRef = ref;
  const onFocus = guild(analyticsLocations[32])(obj3).onFocus;
  const tmp13 = guild(analyticsLocations[33])();
  guild = tmp13.guild;
  ({
    errors,
    isDisabled,
    pendingNickname,
    pendingThemeColors,
    pendingPronouns,
    pendingBio,
    pendingAvatar,
    pendingBanner,
    pendingAvatarDecoration,
    pendingProfileEffect,
    pendingProfileFrame,
    pendingNameplate,
    pendingDisplayNameStyles,
  } = tmp13);
  const tmp12 = guild(analyticsLocations[32]);
  const items1 = [GuildMemberStore];
  const stateFromStores = currentUser(analyticsLocations[34]).useStateFromStores(items1, () => {
    let member = null;
    if (null != guild) {
      member = GuildMemberStore.getMember(tmp.id, currentUser.id);
    }
    return member;
  });
  const obj8 = currentUser(analyticsLocations[34]);
  const items2 = [UserProfileStore];
  const stateFromStores1 = currentUser(analyticsLocations[34]).useStateFromStores(items2, () => {
    let guildMemberProfile = null;
    if (null != guild) {
      let id;
      if (guild != null) {
        id = guild.id;
      }
      guildMemberProfile = UserProfileStore.getGuildMemberProfile(currentUser.id, id);
    }
    return guildMemberProfile;
  });
  let id;
  const obj9 = currentUser(analyticsLocations[34]);
  if (guild != null) {
    id = guild.id;
  }
  const tmp16Result = guild(analyticsLocations[35])(currentUser.id, id);
  const tmp16 = guild(analyticsLocations[35]);
  const customStatusActivity = currentUser(analyticsLocations[36]).useCustomStatusActivity();
  const items3 = [currentUser.id];
  const tmp5Result = currentUser(analyticsLocations[36]);
  const effect = noop.useEffect(() => {
    if (!tmp2) {
      const badgeDirectory = BadgeDirectoryActionCreators.fetchBadgeDirectory(currentUser.id);
    }
    tmp2 = BadgeDirectoryStore.hasCatalogFor(currentUser.id) && !BadgeDirectoryStore.isCatalogStaleFor(currentUser.id);
  }, items3);
  const tmp20 = guild(analyticsLocations[37])(tmp16Result);
  const pendingAvatarSrc = currentUser(analyticsLocations[39]).getPendingAvatarSrc({
    userId: currentUser.id,
    image: pendingAvatar,
  });
  const obj10 = { userId: currentUser.id, image: pendingAvatar };
  const tmp5Result6 = currentUser(analyticsLocations[39]);
  const canEditNickname = currentUser(analyticsLocations[40]).useGuildActionSheetPermissions(guild).canEditNickname;
  const tmp5Result7 = currentUser(analyticsLocations[40]);
  const result = guild(analyticsLocations[9]).canUsePremiumGuildMemberProfile(currentUser);
  const tmpResult = guild(analyticsLocations[9]);
  let themeColors;
  if (stateFromStores1 != null) {
    themeColors = stateFromStores1.themeColors;
  }
  let tmp62Result8 = !result;
  const tmp5Result8 = currentUser(analyticsLocations[41]);
  if (!result) {
    tmp62Result8 = !tmp7;
  }
  const canResetThemeColorsResult = currentUser(analyticsLocations[41]).canResetThemeColors(
    pendingThemeColors,
    themeColors,
  );
  const floatingUpsellHeight = currentUser(analyticsLocations[25]).useFloatingUpsellHeight();
  let str;
  ({ height, onLayout } = floatingUpsellHeight);
  if (stateFromStores != null) {
    str = stateFromStores.nick;
  }
  if (str == null) {
    str = "";
  }
  let str2;
  if (stateFromStores1 != null) {
    str2 = stateFromStores1.pronouns;
  }
  if (str2 == null) {
    str2 = "";
  }
  let str3;
  if (tmp16Result != null) {
    str3 = tmp16Result._userProfile.pronouns;
  }
  if (str3 == null) {
    str3 = "";
  }
  if (pendingPronouns == null) {
    pendingPronouns = str2;
  }
  let str4;
  if (stateFromStores1 != null) {
    str4 = stateFromStores1.bio;
  }
  if (str4 == null) {
    str4 = "";
  }
  let str5;
  if (tmp16Result != null) {
    str5 = tmp16Result._userProfile.bio;
  }
  if (str5 == null) {
    str5 = "";
  }
  const tmp5Result9 = currentUser(analyticsLocations[25]);
  const items4 = [guild(analyticsLocations[11]).USER_SETTINGS];
  analyticsLocations = guild(analyticsLocations[10])(items4).analyticsLocations;
  const tmpResult9 = guild(analyticsLocations[10]);
  ({ theme, primaryColor, secondaryColor } = guild(analyticsLocations[42])({
    user: currentUser,
    displayProfile: tmp16Result,
    pendingThemeColors,
  }));
  const tmp29 = guild(analyticsLocations[42])({ user: currentUser, displayProfile: tmp16Result, pendingThemeColors });
  const userProfileColors = currentUser(analyticsLocations[43]).useUserProfileColors({
    theme,
    primaryColor,
    secondaryColor,
  });
  ({ gradientSecondaryBackground, containerBackground } = userProfileColors);
  let num = 0;
  ({ gradientFallbackBackground, avatarBackground } = userProfileColors);
  if (tmp62Result8) {
    num = height;
  }
  const sum = insets.bottom + num;
  const obj11 = { backgroundColor: avatarBackground };
  ({ nick, bio, guild_tag } = errors);
  const sum1 = sum + tmp(tmp2[27]).space.PX_16;
  const tmp5Result10 = currentUser(analyticsLocations[43]);
  if (nick != null) {
    const first = nick[0];
  }
  const pronouns = errors.pronouns;
  if (pronouns != null) {
    const first1 = pronouns[0];
  }
  if (bio != null) {
    const first2 = bio[0];
  }
  if (guild_tag != null) {
    let first3 = guild_tag[0];
  }
  if (null == guild) {
    return null;
  } else {
    const obj12 = { theme, primaryColor, secondaryColor, children: null };
    const obj13 = { style: null, children: null };
    const items5 = [tmp4.container];
    const obj14 = { backgroundColor: gradientSecondaryBackground };
    items5[1] = obj14;
    obj13.style = items5;
    const obj15 = {
      ref,
      stickyHeaderIndices: null,
      stickyHeaderHiddenOnScroll: null,
      keyboardShouldPersistTaps: null,
      children: null,
    };
    let tmp38;
    if (null != header) {
      tmp38 = closure_19;
    }
    obj15.stickyHeaderIndices = tmp38;
    obj15.stickyHeaderHiddenOnScroll = null != header;
    let str6;
    if (null != header) {
      str6 = "handled";
    }
    obj15.keyboardShouldPersistTaps = str6;
    const obj16 = { style: tmp4.bounceOffset };
    const items6 = [closure_17(closure_7, obj16), header];
    const obj17 = { style: null, children: null };
    const obj18 = { backgroundColor: gradientSecondaryBackground };
    obj17.style = obj18;
    const obj19 = {
      user: currentUser,
      displayProfile: tmp16Result,
      guildId: guild.id,
      guildMember: stateFromStores,
      guildMemberProfile: stateFromStores1,
      pendingAvatarSrc,
      pendingBanner,
      pendingThemeColors,
      disabled: isDisabled,
    };
    const items7 = [closure_17(EditGuildProfileBanner, obj19)];
    let tmp62Result = null;
    if (null != guild) {
      const obj20 = { style: null, children: null };
      const items8 = [, , ,];
      ({ avatarBackground: arr8[0], avatarPosition: arr8[1] } = tmp3);
      items8[2] = tmp4.avatarContainer;
      items8[3] = obj11;
      obj20.style = items8;
      const obj21 = { userId: currentUser.id, disabled: null, disableStatus: false, guildId: null, statusStyle: null };
      let tmp42 = isDisabled;
      if (!isDisabled) {
        tmp42 = !result;
      }
      obj21.disabled = tmp42;
      let id1;
      if (guild != null) {
        id1 = guild.id;
      }
      obj21.guildId = id1;
      obj21.statusStyle = obj11;
      obj20.children = closure_17(tmp(tmp2[45]), obj21);
      tmp62Result = closure_17(closure_7, obj20);
      const tmpResult10 = tmp(tmp2[45]);
    }
    const items9 = [tmp62Result];
    const obj22 = {
      fallbackBackground: gradientFallbackBackground,
      primaryColor,
      secondaryColor,
      containerStyle: null,
      children: null,
    };
    const items10 = [, ,];
    ({ profileContentWrapper: arr10[0], profileContent: arr10[1] } = tmp3);
    const obj23 = { paddingTop: 0, paddingBottom: sum1 };
    items10[2] = obj23;
    obj22.containerStyle = items10;
    const obj24 = {
      customStatusActivity,
      hasCustomProfileTheme: null != primaryColor,
      style: null,
      emojiOnlyStyle: null,
      editEnabled: true,
    };
    ({ customStatusBubble: obj27.style, emojiOnlyCustomStatusBubble: obj27.emojiOnlyStyle } = tmp3);
    const items11 = [closure_17(tmp(tmp2[47]), obj24), ,];
    const obj25 = {
      user: currentUser,
      displayName: null,
      pronouns: null,
      badges: null,
      badgeContainerBackground: null,
      displayNameAccessibilityRole: "header",
      showsBadgeUnreadDot: true,
      guildId: null,
      pendingDisplayNameStyles: null,
    };
    let tmp46 = pendingNickname;
    const tmpResult11 = tmp(tmp2[46]);
    if (pendingNickname == null) {
      tmp46 = str;
    }
    obj25.displayName = tmp46;
    let tmp47 = str3;
    if ("" !== pendingPronouns) {
      tmp47 = pendingPronouns;
    }
    obj25.pronouns = tmp47;
    obj25.badges = tmp20;
    obj25.badgeContainerBackground = containerBackground;
    obj25.guildId = guild.id;
    obj25.pendingDisplayNameStyles = pendingDisplayNameStyles;
    items11[1] = closure_17(tmp(tmp2[48]), obj25);
    let tmp63Result = null;
    if (null != guild) {
      const obj26 = { style: null, children: null };
      const items12 = [tmp4.formContainer];
      const obj28 = { backgroundColor: containerBackground, paddingBottom: 20 };
      items12[1] = obj28;
      obj26.style = items12;
      let tmp49 = null;
      if (null == first2) {
        tmp49 = null;
        if (null == first) {
          if (null == first3) {
            const _Object = Object;
            let stringResult = null;
            if (Object.keys(tmp33).length > 0) {
              const intl = tmp5(tmp2[21]).intl;
              stringResult = intl.string(tmp5(tmp2[21]).t.s35OuK);
            }
            first3 = stringResult;
          }
          let tmp62Result5 = null;
          if (null != first3) {
            tmp62Result5 = null;
            if ("" !== first3) {
              const obj29 = { style: tmp4.errorContainer, children: null };
              const obj30 = { variant: "body-sm/semibold", color: "text-feedback-critical", children: first3 };
              obj29.children = closure_17(tmp5(tmp2[28]).Text, obj30);
              tmp62Result5 = closure_17(closure_7, obj29);
            }
          }
          tmp49 = tmp62Result5;
        }
      }
      const items13 = [tmp49, , , , , , , , ,];
      const obj31 = {
        inputRef: ref1,
        label: null,
        errorMessage: null,
        value: null,
        onFocus: null,
        onChange: null,
        placeholder: null,
        maxLength: null,
        disabled: null,
      };
      const intl2 = tmp5(tmp2[21]).intl;
      obj31.label = intl2.string(tmp5(tmp2[21]).t.me1lRk);
      obj31.errorMessage = first;
      if (pendingNickname == null) {
        pendingNickname = str;
      }
      obj31.value = pendingNickname;
      obj31.onFocus = onFocus;
      obj31.onChange = function onChange(nickname) {
        return UserProfileSettingsActionCreators.setPendingChanges({ guildId: guild.id, nickname });
      };
      const tmpResult13 = tmp(tmp2[49]);
      obj31.placeholder = tmp(tmp2[50]).getName(currentUser);
      obj31.maxLength = maxLength;
      let tmp55 = !canEditNickname;
      if (canEditNickname) {
        tmp55 = isDisabled;
      }
      obj31.disabled = tmp55;
      items13[1] = closure_17(tmpResult13, obj31);
      let tmp62Result6 = result;
      if (result) {
        const obj32 = { user: currentUser, guildId: guild.id };
        tmp62Result6 = closure_17(tmp(tmp2[51]), obj32);
      }
      items13[2] = tmp62Result6;
      const obj33 = {
        inputRef: ref2,
        label: null,
        errorMessage: null,
        description: null,
        value: null,
        onFocus: null,
        onChange: null,
        placeholder: null,
        maxLength: null,
        spellCheck: false,
        autoCorrect: false,
        disabled: null,
      };
      const tmpResult14 = tmp(tmp2[50]);
      const intl3 = tmp5(tmp2[21]).intl;
      obj33.label = intl3.string(tmp5(tmp2[21]).t["+T3RI/"]);
      obj33.errorMessage = first1;
      const intl4 = tmp5(tmp2[21]).intl;
      obj33.description = intl4.string(tmp5(tmp2[21]).t.NZqtIp);
      obj33.value = pendingPronouns;
      obj33.onFocus = onFocus;
      obj33.onChange = function onChange(pronouns) {
        return UserProfileSettingsActionCreators.setPendingChanges({ guildId: guild.id, pronouns });
      };
      obj33.placeholder = str3;
      obj33.maxLength = maxLength2;
      obj33.disabled = isDisabled;
      items13[3] = closure_17(tmp(tmp2[49]), obj33);
      let tmp62Result7 = null;
      if (result) {
        const obj34 = {
          inputRef: ref3,
          label: null,
          errorMessage: null,
          description: null,
          value: null,
          onFocus: null,
          onChange: null,
          placeholder: null,
          maxLength: null,
          numberOfLines: 5,
          disabled: null,
        };
        const intl5 = tmp5(tmp2[21]).intl;
        obj34.label = intl5.string(tmp5(tmp2[21]).t.ZzAR2Y);
        obj34.errorMessage = first2;
        const intl6 = tmp5(tmp2[21]).intl;
        obj34.description = intl6.string(tmp5(tmp2[21]).t.S5O8U2);
        if (pendingBio == null) {
          pendingBio = str4;
        }
        obj34.value = pendingBio;
        obj34.onFocus = onFocus;
        obj34.onChange = function onChange(bio) {
          return UserProfileSettingsActionCreators.setPendingChanges({ guildId: guild.id, bio });
        };
        obj34.placeholder = str5;
        obj34.maxLength = bioMaxLength;
        obj34.disabled = isDisabled;
        tmp62Result7 = closure_17(tmp(tmp2[49]), obj34);
        const tmpResult16 = tmp(tmp2[49]);
      }
      items13[4] = tmp62Result7;
      const obj35 = {
        pendingAvatarSrc,
        pendingThemeColors,
        user: currentUser,
        guildId: guild.id,
        onProfileThemeColorsChanged(callback) {
          return UserProfileSettingsActionCreators.setPendingChanges({ guildId: guild.id, themeColors: callback });
        },
        showResetMenu: canResetThemeColorsResult,
      };
      items13[5] = closure_17(tmp(tmp2[52]), obj35);
      const obj36 = { user: currentUser, guildId: guild.id, pendingAvatarDecoration };
      items13[6] = closure_17(tmp(tmp2[53]), obj36);
      const obj37 = { user: currentUser, guildId: guild.id, pendingProfileEffect, displayProfile: tmp16Result };
      items13[7] = closure_17(tmp(tmp2[54]), obj37);
      const obj38 = { user: currentUser, guildId: guild.id, pendingProfileFrame, displayProfile: tmp16Result };
      items13[8] = closure_17(tmp(tmp2[55]), obj38);
      const obj39 = { user: currentUser, pendingNameplate, guildId: guild.id };
      items13[9] = closure_17(tmp(tmp2[56]), obj39);
      obj26.children = items13;
      tmp63Result = closure_18(closure_7, obj26);
      const tmpResult15 = tmp(tmp2[49]);
    }
    const obj40 = { children: null };
    items11[2] = tmp63Result;
    obj22.children = items11;
    items9[1] = closure_18(tmpResult11, obj22);
    obj40.children = items9;
    items7[1] = closure_18(closure_7, obj40);
    obj17.children = items7;
    items6[2] = closure_18(closure_7, obj17);
    obj15.children = items6;
    const items14 = [closure_18(closure_6, obj15)];
    if (tmp62Result8) {
      const obj41 = {
        onButtonPress: function handleUpsellPress() {
          const obj = { analyticsLocation: null, analyticsLocations: null, premiumFeatureCardOrder: null };
          const obj2 = {};
          const merged = Object.assign(closure_20);
          obj2.object = constants.BUTTON_CTA;
          obj.analyticsLocation = obj2;
          obj.analyticsLocations = analyticsLocations;
          obj.premiumFeatureCardOrder = PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_2_LEADING;
          openPremiumModalDefault(obj);
        },
        onLayout,
      };
      tmp62Result8 = closure_17(GuildProfileTryItOutUpsellExperimentWrapper, obj41);
    }
    items14[1] = tmp62Result8;
    obj13.children = items14;
    obj12.children = closure_18(closure_7, obj13);
    return closure_17(tmp5(tmp2[44]).ThemeContextProvider, obj12);
  }
  tmp33 = _objectWithoutProperties(errors, closure_3);
}
