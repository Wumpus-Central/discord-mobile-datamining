// discord_app/modules/user_profile/native/UserProfilePrimaryInfo.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import ToastActionCreatorsDefault from "../../toast/native/ToastActionCreators.tsx";
import QuestTypes from "../../quests/QuestTypes.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import openUserSettings from "../../user_settings/core/native/openUserSettings.tsx";
import GuildTagUtils from "../../guild_tag/GuildTagUtils.tsx";
import BadgeId from "../../../../discord_common/js/shared/shared-constants/BadgeId.tsx";
import ClipView from "../../../design/components/Icon/native/ClipView.tsx";
import useBadges from "../hooks/useBadges.tsx";
import BotTagDefault from "../../applications/native/BotTag.tsx";
import GuildTagDefault from "../../guild_tag/native/GuildTag.tsx";
import captureAdUserAction from "../../ads/analytics/captureAdUserAction.tsx";
import captureAdUserActionTypes from "../../ads/analytics/captureAdUserActionTypes.tsx";
import UsernameWithEffectsDefault from "../../display_name_styles/native/UsernameWithEffects.tsx";
import types from "../../display_name_styles/types.tsx";
import openBadgeDirectoryScreen from "../../badges/native/openBadgeDirectoryScreen.tsx";
import BadgeUtils from "../../badges/BadgeUtils.tsx";
import trackBadgeDirectoryActionDefault from "../../badges/trackBadgeDirectoryAction.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import BadgeDirectoryStore from "../../badges/BadgeDirectoryStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
class DisplayName {
  constructor(arg0) {
    ({ user, guildId, name } = global);
    ({ themeType, onPress, showChevron } = global);
    if (showChevron === undefined) {
      showChevron = false;
    }
    ({ pendingDisplayNameStyles, displayNameAccessibilityRole: closure_4, stableHeight } = global);
    if (stableHeight === undefined) {
      stableHeight = false;
    }
    c5 = stableHeight;
    closure_6 = undefined;
    headingVariant = undefined;
    closure_8 = undefined;
    tmp = closure_19();
    closure_6 = tmp;
    tmp2 = undefined;
    if (null != themeType) {
      tmp3 = closure_21;
      tmp2 = closure_21[themeType];
    }
    if (tmp2 == null) {
      tmp2 = closure_20;
    }
    headingVariant = tmp2.headingVariant;
    tmp4 = user;
    tmp5 = name;
    tmp6 = user(name[14]).TextStyleSheet[headingVariant];
    tmp7 = closure_22;
    obj = user(name[15]);
    num = tmp6.fontSize;
    if (num == null) {
      num = 0;
    }
    renderDisplayName = function renderDisplayName() {
      const obj = {
        userId: systemUser.id,
        guildId,
        userName: name,
        variant: headingVariant,
        effectDisplayType: types.EffectDisplayType.STATIC,
        lineClamp: 2,
        pendingDisplayNameStyles,
        defaultColor: "mobile-text-heading-primary",
        accessibilityRole,
        style: null,
        containerStyle: null,
      };
      ({ displayNameText: obj.style, displayNameText: obj.containerStyle } = closure_6);
      const tmp3 = gesture(UsernameWithEffectsDefault, obj);
      let tmpResult = tmp3;
      if (stableHeight) {
        const obj2 = { style: container.container, children: tmp3 };
        tmpResult = gesture(timestampProducer, obj2);
      }
      return tmpResult;
    };
    renderBotTag = function renderBotTag() {
      if (systemUser.isSystemUser()) {
        const obj2 = {
          style: closure_6.botTag,
          type: BotTagDefault.Types.SYSTEM_DM,
          verified: systemUser.isVerifiedBot(),
        };
        let tmp = gesture(BotTagDefault, obj2);
      } else {
        tmp = null;
        if (systemUser.bot) {
          const obj3 = { style: closure_6.botTag, type: BotTagDefault.Types.BOT, verified: systemUser.isVerifiedBot() };
          tmp = gesture(BotTagDefault, obj3);
        }
      }
      return tmp;
    };
    closure_8 = tmp7(obj.getMaxDisplayNameLineHeight(num, tmp6.lineHeight));
    if (null == onPress) {
      tmp10 = jsxs;
      tmp11 = closure_6;
      obj1 = { children: null };
      num2 = 0;
      items = [,];
      items[0] = renderDisplayName();
      items[1] = renderBotTag();
      obj1.children = items;
      tmp12Result = jsxs(closure_6, obj1);
    } else {
      tmp12 = jsxs;
      obj4 = {
        onPress: null,
        accessibilityRole: "button",
        accessibilityLabel: null,
        accessibilityHint: null,
        style: null,
        children: null,
      };
      obj4.onPress = onPress;
      obj4.accessibilityLabel = name;
      obj4.accessibilityHint = global.accessibilityHint;
      obj4.style = tmp.displayName;
      num3 = 0;
      items1 = [, ,];
      items1[0] = renderDisplayName();
      items1[1] = renderBotTag();
      if (showChevron) {
        tmp8 = jsx;
        showChevron = jsx(tmp4(tmp5[19]).ChevronSmallDownIcon, { size: "sm", color: "icon-muted" });
      }
      items1[2] = showChevron;
      obj4.children = items1;
      tmp12Result = tmp12(tmp4(tmp5[18]).PressableOpacity, obj4);
    }
    return tmp12Result;
  }
}
class UserTagAndPronouns {
  constructor(arg0) {
    userTag = global.userTag;
    ({ pronouns, themeType, onPressUserTag } = global);
    userTagAccessibilityHint = global.userTagAccessibilityHint;
    textVariant = undefined;
    closure_4 = undefined;
    ({ onPressPronouns, pronounsAccessibilityHint } = global);
    tmp2 = null != pronouns;
    tmp = closure_19();
    if (tmp2) {
      num = 0;
      tmp2 = pronouns.length > 0;
    }
    tmp3 = undefined;
    if (null != themeType) {
      tmp4 = closure_21;
      tmp3 = closure_21[themeType];
    }
    if (tmp3 == null) {
      tmp3 = closure_20;
    }
    textVariant = tmp3.textVariant;
    Text = userTag;
    tmp9Result = userTagAccessibilityHint;
    text = closure_23(userTag(userTagAccessibilityHint[14]).TextStyleSheet[textVariant].lineHeight);
    closure_4 = text;
    items = [, , , ,];
    items[0] = onPressUserTag;
    items[1] = text.text;
    items[2] = textVariant;
    items[3] = userTag;
    items[4] = userTagAccessibilityHint;
    tmp6 = jsxs;
    tmp7 = View;
    obj = { style: tmp.detailsText, children: null };
    items1 = [,];
    items1[0] = closure_4.useCallback(() => {
      if (null == userTag) {
        return null;
      } else {
        const obj2 = {
          variant: textVariant,
          color: "mobile-text-heading-primary",
          lineClamp: 2,
          style: _undefined.text,
          children: userTag,
        };
        const tmp10 = gesture(Text_Text.Text, obj2);
        if (null != onPressUserTag) {
          const obj3 = {
            onPress: tmp11,
            accessibilityRole: "button",
            accessibilityLabel: userTag,
            accessibilityHint: userTagAccessibilityHint,
            children: tmp10,
          };
          let tmp5Result = gesture(Pressables.PressableOpacity, obj3);
        } else {
          const obj = { children: tmp10 };
          tmp5Result = gesture(timestampProducer, obj);
        }
        return tmp5Result;
      }
    }, items)();
    if (!tmp2) {
      items1[1] = tmp2;
      obj.children = items1;
      return tmp6(tmp7, obj);
    } else {
      tmp9 = jsx;
      tmp8 = Fragment;
      obj1 = {
        variant: null,
        color: "mobile-text-heading-primary",
        style: null,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
        children: null,
      };
      obj1.variant = textVariant;
      obj1.style = text.text;
      tmp10 = DIVIDER_DOT;
      obj1.children = DIVIDER_DOT;
      items2 = [,];
      items2[0] = jsx(Text(tmp9Result[14]).Text, obj1);
      if (null != onPressUserTag) {
        obj8 = {
          onPress: null,
          accessibilityRole: "button",
          accessibilityLabel: null,
          accessibilityHint: null,
          children: null,
        };
        obj8.onPress = onPressPronouns;
        obj8.accessibilityLabel = pronouns;
        obj8.accessibilityHint = pronounsAccessibilityHint;
        Text = Text(tmp9Result[14]).Text;
        obj9 = { variant: null, color: "mobile-text-heading-primary", lineClamp: 1, style: null, children: null };
        obj9.variant = textVariant;
        text = text.text;
        obj9.style = text;
        obj9.children = pronouns;
        tmp9Result = tmp9(Text, obj9);
        obj8.children = tmp9Result;
        tmp9Result1 = tmp9(Text(tmp9Result[18]).PressableOpacity, obj8);
      } else {
        obj10 = { children: null };
        obj11 = { variant: null, color: "mobile-text-heading-primary", lineClamp: 1, style: null, children: null };
        obj11.variant = textVariant;
        obj11.style = text.text;
        obj11.children = pronouns;
        obj10.children = tmp9(Text(tmp9Result[14]).Text, obj11);
        tmp9Result1 = tmp9(tmp7, obj10);
      }
      obj12 = { children: null };
      items2[1] = tmp9Result1;
      obj12.children = items2;
      tmp6Result = tmp6(tmp8, obj12);
    }
    return;
  }
}
function ProfileBadge(source) {
  source = source.source;
  ({ catalogBadge, id } = source);
  const label = source.label;
  ({ badgeSize, themeType, showToastOnPress } = source);
  if (showToastOnPress === undefined) {
    showToastOnPress = true;
  }
  closure_3 = undefined;
  items = closure_19();
  if (null != badgeSize) {
    const size = { width: badgeSize, height: badgeSize };
  }
  const ref = noop.useRef(null);
  let obj8 = label;
  closure_3 = source(label[20]).useTieredTenureBadgeClickHandler(id, source.userId, themeType);
  let obj3 = source(label[20]);
  const rootNavigationRef = source(label[21]).getRootNavigationRef();
  let currentRoute;
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      currentRoute = rootNavigationRef.getCurrentRoute();
    }
  }
  let flag;
  if (currentRoute != null) {
    const params = currentRoute.params;
    if (params != null) {
      flag = params.showOrbsBadgeCoachmark;
    }
  }
  if (flag == null) {
    flag = false;
  }
  let obj4 = source(label[21]);
  const orbsBadgeCoachmark = source(obj8[22]).useOrbsBadgeCoachmark({ disabled: !flag });
  const intl = tmp3(obj8[23]).intl;
  const formatToPlainStringResult = intl.formatToPlainString(source(obj8[23]).t.A0LN9t, { badgeLabel: label });
  let tmp8 = themeType === UserProfileThemeTypes.YOU_SCREEN;
  if (tmp8) {
    tmp8 = typeof id === "string";
  }
  let tmp9 = null;
  if (tmp8) {
    let obj2 = { targetRef: ref, badgeId: id };
    tmp9 = closure_14(id(obj8[24]), obj2);
  }
  let tmp12 = themeType !== UserProfileThemeTypes.YOU_SCREEN || typeof id !== "string";
  if (!tmp12) {
    let tmp13 = "orb_profile_badge" !== id;
    if (tmp13) {
      tmp13 = id !== getBadgeName(tmp3(obj8[25]).BadgeId.ORB_PROFILE);
    }
    tmp12 = tmp13;
  }
  if (!tmp12) {
    tmp12 = null == orbsBadgeCoachmark;
  }
  let tmp15 = null;
  if (!tmp12) {
    let obj5 = { badgeRef: ref };
    const merged = Object.assign(orbsBadgeCoachmark.props);
    tmp15 = closure_14(id(obj8[22]), obj5);
    let tmp18 = id(obj8[22]);
  }
  const obj6 = { children: null };
  if (showToastOnPress) {
    let PressableOpacity = tmp3(obj8[18]).PressableOpacity;
    let obj7 = {
      accessibilityRole: "image",
      accessibilityLabel: formatToPlainStringResult,
      onPress: function showToast() {
        if (null == closure_3) {
          if (id !== getBadgeName(BadgeId.BadgeId.GIFTING)) {
            let tmp10;
            if (null != source) {
              const assetSource = hasOwnProperty.resolveAssetSource(tmp9);
              let uri;
              if (assetSource != null) {
                uri = assetSource.uri;
              }
              tmp10 = uri;
            }
            const _HermesInternal = HermesInternal;
            const obj = { text: label, icon: null };
            let tmp18;
            const combined = "PROFILE_BADGE-" + label;
            if (null != tmp10) {
              if ("" !== tmp10) {
                const obj2 = { type: "image", src: tmp10, alt: label };
                tmp18 = obj2;
              }
            }
            obj.icon = tmp18;
            ToastActionCreatorsDefault.open(combined, obj);
            if (id === useBadges.QUEST_COMPLETED_BADGE) {
              const obj4 = {
                type: captureAdUserActionTypes.AdUserActionType.VIEW_INTERNAL_SURFACE_IMPRESSION,
                surfaceId: QuestTypes.QuestContent.QUEST_BADGE,
                isTargeted: false,
              };
              captureAdUserAction.captureAdUserAction(obj4);
              const tmp5Result = captureAdUserAction;
            }
          } else {
            const obj5 = { screen: UserSettingsSections.PREMIUM_GIFTING, params: {} };
            openUserSettings.openUserSettings(obj5);
            const tmp5Result2 = openUserSettings;
          }
        } else {
          tmp();
        }
      },
      ref,
      children: null,
    };
    if (null != source) {
      obj8 = { style: null, source: null };
      items = [,];
      items[0] = items.badge;
      items[1] = tmp;
      obj8.style = items;
      obj8.source = source;
      let tmp23Result = closure_14(id(obj8[26]), obj8);
      const tmp32 = id(obj8[26]);
    } else {
      tmp23Result = null;
      if (null != catalogBadge) {
        const obj9 = { badge: catalogBadge, size: badgeSize };
        tmp23Result = closure_14(id(obj8[27]), obj9);
      }
    }
    obj7.children = tmp23Result;
    PressableOpacity = closure_14(PressableOpacity, obj7);
    obj7 = [PressableOpacity, tmp9, tmp15];
    obj6.children = obj7;
  } else {
    const obj10 = {
      accessible: true,
      accessibilityRole: "image",
      accessibilityLabel: formatToPlainStringResult,
      ref,
      children: null,
    };
    if (null != source) {
      const obj11 = { style: null, source: null };
      const items1 = [items.badge, tmp];
      obj11.style = items1;
      obj11.source = source;
      let tmp23Result2 = closure_14(id(obj8[26]), obj11);
    } else {
      tmp23Result2 = null;
      if (null != catalogBadge) {
        const obj12 = { badge: catalogBadge, size: badgeSize };
        tmp23Result2 = closure_14(id(obj8[27]), obj12);
      }
    }
    obj10.children = tmp23Result2;
    const items2 = [closure_14(closure_6, obj10), tmp9, tmp15];
    obj6.children = items2;
    return tmp21(tmp22, obj6);
  }
  let obj = { disabled: !flag };
  const tmp3Result = source(obj8[22]);
}
function UnreadDotCutoutLayer(showDot) {
  showDot = showDot.showDot;
  first = undefined;
  dependencyMap = undefined;
  let tmp = closure_19();
  [first, dependencyMap] = noop.useState(null);
  items = [showDot, first];
  const callback = noop.useCallback((nativeEvent) => closure_2(nativeEvent.nativeEvent.layout.width), []);
  const memo = noop.useMemo(() => {
    let tmp;
    if (showDot) {
      if (null != first) {
        const point = { shape: ClipView.CutoutShape.Circle, x: tmp2 - 1 - PX_6 - 2, y: -1, size };
        items = [point];
        tmp = items;
      }
    }
    return tmp;
  }, items);
  const obj = { style: tmp.cutoutLayer, cutouts: memo, onLayout: callback, pointerEvents: "none", children: null };
  const obj2 = { style: null };
  const items1 = [tmp.cutoutLayerFill, showDot.style];
  obj2.style = items1;
  obj.children = closure_14(closure_6, obj2);
  return closure_14(first(8842), obj);
}
class ProfileBadgeRows {
  constructor(arg0) {
    userId = global.userId;
    badges = global.badges;
    ({ catalogBadges, isTryItOut, canOpenBadgeDirectory } = global);
    if (canOpenBadgeDirectory === undefined) {
      canOpenBadgeDirectory = false;
    }
    ({ badgeDirectoryEntryPointRef, onOpenBadgeDirectory } = global);
    flag = global.showsUnreadDot;
    if (flag === undefined) {
      flag = false;
    }
    ({ style, themeType } = global);
    flag2 = global.showToastOnPress;
    if (flag2 === undefined) {
      flag2 = true;
    }
    badgeSize = undefined;
    c5 = undefined;
    closure_6 = undefined;
    c7 = undefined;
    closure_8 = undefined;
    trackUserProfileAction = undefined;
    closure_10 = undefined;
    closure_11 = undefined;
    closure_12 = undefined;
    tmp = closure_19();
    tmp2 = undefined;
    if (null != themeType) {
      tmp3 = closure_21;
      tmp2 = closure_21[themeType];
    }
    if (tmp2 == null) {
      tmp2 = closure_20;
    }
    badgeSize = tmp2.badgeSize;
    ({ badgeRowHorizontalPadding, textVariant } = tmp2);
    if (canOpenBadgeDirectory) {
      canOpenBadgeDirectory = flag2;
    }
    tmp4 = !canOpenBadgeDirectory;
    if (!canOpenBadgeDirectory) {
      tmp4 = flag2;
    }
    c5 = tmp4;
    currentUser = closure_8.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    tmp7 = userId === id;
    closure_6 = tmp7;
    tmp8 = tmp7;
    if (tmp7) {
      tmp9 = canOpenBadgeDirectory;
      if (!canOpenBadgeDirectory) {
        tmp9 = flag;
      }
      tmp8 = tmp9;
    }
    c7 = tmp8;
    tmp10 = userId;
    stringResult2 = onOpenBadgeDirectory;
    obj = userId(onOpenBadgeDirectory[35]);
    items = [];
    items[0] = c7;
    items1 = [,];
    items1[0] = tmp8;
    items1[1] = userId;
    intl = obj.useStateFromStores(
      items,
      () => {
        let tmp = flag;
        if (flag) {
          tmp = BadgeDirectoryStore.getUnreadBadges(userId).length > 0;
        }
        return tmp;
      },
      items1,
    );
    obj2 = userId(onOpenBadgeDirectory[36]);
    if (intl) {
      intl = obj2.useIsBadgeUnreadStateEnabled({ location: "ProfileBadgeRows", hasUnread: intl });
    }
    closure_8 = intl;
    tmp10Result = tmp10(stringResult2[37]);
    trackUserProfileAction = tmp10Result.useUserProfileAnalyticsContext().trackUserProfileAction;
    closure_10 = badgeSize.useRef(false);
    items2 = [,];
    items2[0] = intl;
    items2[1] = trackUserProfileAction;
    effect = badgeSize.useEffect(() => {
      let tmp = intl;
      if (intl) {
        tmp = !ref.current;
      }
      if (tmp) {
        ref.current = true;
        trackUserProfileAction({ action: "VIEW_BADGES_UNREAD_INDICATOR" });
      }
    }, items2);
    items3 = [, , ,];
    items3[0] = intl;
    items3[1] = tmp7;
    items3[2] = userId;
    items3[3] = onOpenBadgeDirectory;
    callback = badgeSize.useCallback(() => {
      if (onOpenBadgeDirectory != null) {
        tmp();
      }
      trackBadgeDirectoryActionDefault({
        actionName: "badge_directory_opened",
        displayedUserId: userId,
        isSociallyNavigated: !closure_6,
        hasUnreadIndicator: intl,
        source: "profile_badge_row",
      });
      const result = openBadgeDirectoryScreen.openBadgeDirectoryScreen({ targetUserId: userId });
    }, items3);
    items4 = [];
    items4[0] = badges;
    closure_11 = badgeSize.useMemo(() => BadgeUtils.getLegacyIconUrlByBadgeId(badges), items4);
    items5 = [];
    items5[0] = badges;
    closure_12 = badgeSize.useMemo(() => BadgeUtils.getLegacyDescriptionByBadgeId(badges), items5);
    mapped = badges.map((id) => {
      const obj = {
        id: id.id,
        userId,
        source: null,
        label: null,
        badgeSize: null,
        themeType: null,
        showToastOnPress: null,
      };
      const obj2 = { uri: BadgeUtils.getProfileBadgeIconUrl(id) };
      obj.source = obj2;
      obj.label = BadgeUtils.getProfileBadgeLabel(id.description);
      obj.badgeSize = badgeSize;
      obj.themeType = themeType;
      obj.showToastOnPress = flag2;
      return gesture(ProfileBadge, obj, id.id);
    });
    if (isTryItOut) {
      isTryItOut = null == badges.find((id) => "premium" === id.id);
    }
    if (isTryItOut) {
      tmp13 = jsx;
      tmp14 = ProfileBadge;
      obj1 = { source: null, id: "premium", userId: null, label: null, badgeSize: null, showToastOnPress: null };
      tmp15 = badges;
      obj1.source = badges(stringResult2[41]);
      obj1.userId = userId;
      intl2 = tmp10(stringResult2[23]).intl;
      obj19 = { date: null };
      tmp16 = globalThis;
      _Date = Date;
      tmp17 = new.target;
      tmp18 = new.target;
      date = new Date();
      tmp20 = date;
      obj19.date = date;
      obj1.label = intl2.formatToPlainString(tmp10(stringResult2[23]).t["8zbGNR"], obj19);
      obj1.badgeSize = badgeSize;
      obj1.showToastOnPress = tmp4;
      arr1 = mapped.push(jsx(ProfileBadge, obj1));
    }
    mapped1 = undefined;
    if (catalogBadges != null) {
      num = 0;
      substr = catalogBadges.slice(0, tmp10(stringResult2[40]).MAX_DISPLAYED_PROFILE_BADGES);
      mapped1 = substr.map((badge_id) => {
        value = closure_11.get(badge_id.badge_id);
        let obj = getBadgeName(badge_id.badge_id);
        if (obj.startsWith(DEFAULT_PREMIUM_BADGE_ID)) {
          obj = DEFAULT_PREMIUM_BADGE_ID;
        }
        const obj2 = {
          id: obj,
          userId,
          catalogBadge: badge_id,
          source: null,
          label: null,
          badgeSize: null,
          themeType: null,
          showToastOnPress: null,
        };
        let tmp5;
        if (null != value) {
          const obj3 = { uri: value };
          tmp5 = obj3;
        }
        obj2.source = tmp5;
        obj2.label = BadgeUtils.getProfileBadgeLabel(closure_12.get(badge_id.badge_id), badge_id);
        obj2.badgeSize = badgeSize;
        obj2.themeType = themeType;
        obj2.showToastOnPress = flag2;
        return gesture(ProfileBadge, obj2, badge_id.badge_id);
      });
    }
    if (mapped1 == null) {
      num2 = 0;
      mapped1 = mapped.slice(0, tmp10(stringResult2[40]).MAX_DISPLAYED_PROFILE_BADGES);
    }
    length = undefined;
    if (catalogBadges != null) {
      length = catalogBadges.length;
    }
    if (length == null) {
      length = mapped.length;
    }
    diff = length - mapped1.length;
    tmp26Result = null;
    if (intl) {
      tmp26 = jsx;
      obj20 = { style: null, pointerEvents: "none", accessible: null, accessibilityLabel: null, children: null };
      obj20.style = tmp.unreadDot;
      obj20.accessible = !canOpenBadgeDirectory;
      combined = undefined;
      tmp27 = closure_6;
      if (!canOpenBadgeDirectory) {
        intl3 = tmp10(stringResult2[23]).intl;
        stringResult = intl3.string(tmp10(stringResult2[23]).t.l6w3Vj);
        intl4 = tmp10(stringResult2[23]).intl;
        tmp30 = globalThis;
        _HermesInternal = HermesInternal;
        str = ", ";
        str2 = "";
        combined = "" + stringResult + ", " + intl4.string(tmp10(stringResult2[23]).t.y2b7CA);
      }
      obj20.accessibilityLabel = combined;
      obj20.children = tmp26(tmp10(stringResult2[42]).IndicatorDot, { size: "sm" });
      tmp26Result = tmp26(tmp27, obj20);
    }
    if (0 === mapped1.length) {
      tmp39 = null;
      if (canOpenBadgeDirectory) {
        tmp39 = null;
        if (tmp7) {
          tmp40 = jsxs;
          obj21 = {
            ref: null,
            accessibilityRole: "button",
            accessibilityLabel: null,
            onPress: null,
            style: null,
            children: null,
          };
          obj21.ref = badgeDirectoryEntryPointRef;
          intl8 = tmp10(stringResult2[23]).intl;
          stringResult1 = intl8.string(tmp10(stringResult2[23]).t.l6w3Vj);
          if (intl) {
            intl9 = tmp10(stringResult2[23]).intl;
            tmp43 = globalThis;
            _HermesInternal4 = HermesInternal;
            str6 = ", ";
            str7 = "";
            combined1 = "" + stringResult1 + ", " + intl9.string(tmp10(stringResult2[23]).t.y2b7CA);
          } else {
            combined1 = stringResult1;
          }
          obj21.accessibilityLabel = combined1;
          obj21.onPress = callback;
          items6 = [, ,];
          ({ addBadgesChip: arr11[0], cutoutEntry: arr11[1] } = tmp);
          obj22 = { minHeight: null };
          num3 = 6;
          obj22.minHeight = badgeSize + 6;
          items6[2] = obj22;
          obj21.style = items6;
          badgeSize = jsx;
          tmp44 = UnreadDotCutoutLayer;
          obj23 = { showDot: null, style: null };
          obj23.showDot = intl;
          obj23.style = style;
          callback = [, , ,];
          callback[0] = jsx(UnreadDotCutoutLayer, obj23);
          obj24 = { size: "xs", color: null };
          tmp45 = badges;
          obj24.color = badges(stringResult2[11]).colors.TEXT_STRONG;
          callback[1] = jsx(tmp10(stringResult2[43]).PlusMediumIcon, obj24);
          style = tmp10(stringResult2[14]).Text;
          obj25 = { variant: "body-xs/normal", color: "text-strong", children: null };
          intl = tmp10(stringResult2[23]).intl;
          stringResult2 = intl.string(tmp10(stringResult2[23]).t.l6w3Vj);
          obj25.children = stringResult2;
          tmp = jsx(style, obj25);
          callback[2] = tmp;
          callback[3] = tmp26Result;
          obj21.children = callback;
          tmp40Result = tmp40(tmp10(stringResult2[18]).PressableOpacity, obj21);
        }
      }
      return tmp39;
    } else {
      tmp48 = closure_6;
      obj26 = { style: null, children: null };
      items7 = [, , ,];
      ({ badgeRow: arr12[0], limitedBadgeRow: arr12[1], cutoutEntry: arr12[2] } = tmp);
      obj27 = { paddingHorizontal: null };
      obj27.paddingHorizontal = badgeRowHorizontalPadding;
      items7[3] = obj27;
      obj26.style = items7;
      tmp49 = jsx;
      tmp50 = UnreadDotCutoutLayer;
      obj28 = { showDot: null, style: null };
      obj28.showDot = intl;
      obj28.style = style;
      tmp47 = jsxs;
      items8 = [, , ,];
      items8[0] = jsx(UnreadDotCutoutLayer, obj28);
      items8[1] = mapped1;
      tmp49Result = diff > 0;
      if (tmp49Result) {
        obj29 = { variant: null, color: "mobile-text-heading-primary", accessibilityLabel: null, children: null };
        obj29.variant = textVariant;
        intl5 = tmp10(stringResult2[23]).intl;
        obj30 = { overflow_count: null };
        obj30.overflow_count = diff;
        obj29.accessibilityLabel = intl5.formatToPlainString(tmp10(stringResult2[23]).t.eIHfGZ, obj30);
        tmp31 = globalThis;
        _HermesInternal2 = HermesInternal;
        str3 = "+";
        obj29.children = "+" + diff;
        tmp49Result = tmp49(tmp10(stringResult2[14]).Text, obj29);
      }
      items8[2] = tmp49Result;
      items8[3] = tmp26Result;
      obj26.children = items8;
      tmp47Result = tmp47(tmp48, obj26);
      obj31 = { style: null, ref: null, collapsable: false, children: null };
      obj31.style = tmp.badges;
      obj31.ref = badgeDirectoryEntryPointRef;
      tmp34 = tmp47Result;
      if (!canOpenBadgeDirectory) {
        obj31.children = tmp47Result;
        return tmp49(tmp48, obj31);
      } else {
        intl6 = tmp10(stringResult2[23]).intl;
        stringResult3 = intl6.string(tmp10(stringResult2[23]).t.PEjP4L);
        if (intl) {
          intl7 = tmp10(stringResult2[23]).intl;
          tmp37 = globalThis;
          _HermesInternal3 = HermesInternal;
          str4 = ", ";
          str5 = "";
          combined2 = "" + stringResult3 + ", " + intl7.string(tmp10(stringResult2[23]).t.y2b7CA);
        } else {
          combined2 = stringResult3;
        }
        obj32 = { accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null };
        obj32.accessibilityLabel = combined2;
        obj32.onPress = callback;
        obj32.children = tmp47Result;
        tmp49Result1 = tmp49(tmp10(stringResult2[18]).PressableOpacity, obj32);
      }
    }
    return;
  }
}
function GuildTag(primaryGuildOverride) {
  ({ user, themeType, showToastOnPress } = primaryGuildOverride);
  if (showToastOnPress === undefined) {
    showToastOnPress = false;
  }
  primaryGuildOverride = primaryGuildOverride.primaryGuildOverride;
  const tmp = closure_19();
  if (undefined === primaryGuildOverride) {
    let primaryGuild;
    if (user != null) {
      primaryGuild = user.primaryGuild;
    }
    primaryGuildOverride = primaryGuild;
  }
  const userPrimaryGuild = GuildTagUtils.getUserPrimaryGuild(primaryGuildOverride);
  let tmp7;
  ({ tag, guildId } = userPrimaryGuild);
  if (null != themeType) {
    tmp7 = dependencyMap2[themeType];
  }
  if (tmp7 == null) {
    tmp7 = closure_20;
  }
  ({ guildTagTextVariant, badgeSize, guildTagBadgeSize, guildTagHorizontalPadding } = tmp7);
  let tmp10 = null;
  if (null != tag) {
    tmp10 = null;
    if (null != guildId) {
      const obj2 = { style: null, children: null };
      items = [tmp.guildTag, ,];
      const obj3 = { minHeight: badgeSize + 6, paddingHorizontal: guildTagHorizontalPadding };
      items[1] = obj3;
      items[2] = primaryGuildOverride.style;
      obj2.style = items;
      const obj4 = {
        primaryGuild: primaryGuildOverride,
        disabledTooltip: !showToastOnPress,
        containerStyles: tmp.transparentBackground,
        textStyle: null,
        badgeSize: null,
        textVariant: null,
      };
      const obj5 = { lineHeight: tmp9 };
      obj4.textStyle = obj5;
      obj4.badgeSize = guildTagBadgeSize;
      obj4.textVariant = guildTagTextVariant;
      obj2.children = gesture(GuildTagDefault, obj4);
      tmp10 = gesture(timestampProducer, obj2);
    }
  }
  return tmp10;
}
get_ActivityIndicator = fn(17);
({ Image: hasOwnProperty, View: closure_6, StyleSheet } = get_ActivityIndicator);
const getBadgeName = fn(8790).getBadgeName;
const Constants = fn(7719);
({ DIVIDER_DOT: closure_10, UserProfileThemeTypes } = Constants);
const UserSettingsSections = fn(1071).UserSettingsSections;
const GuildTagBadgeSize = fn(8443).GuildTagBadgeSize;
const DEFAULT_PREMIUM_BADGE_ID = fn(8908).DEFAULT_PREMIUM_BADGE_ID;
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = jsxProd);
const PX_6 = nativeDefault.space.PX_6;
let closure_18 = PX_6 + 4;
let createStyles = fn(5244);
let obj2 = {
  container: { flexDirection: "column" },
  displayName: { flexDirection: "row", alignItems: "center", columnGap: 4 },
  displayNameText: { flexShrink: 1, minWidth: 0 },
  details: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  detailsText: { flexDirection: "row", flexWrap: "wrap", alignContent: "center", paddingVertical: 2 },
  botTag: { marginLeft: 4 },
  guildTag: {
    alignSelf: "center",
    justifyContent: "center",
    borderRadius: nativeDefault.radii.sm,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_MUTED,
    columnGap: 4,
  },
  transparentBackground: { backgroundColor: "transparent" },
  badge: { resizeMode: "contain" },
  badges: { alignSelf: "center", flexDirection: "column", justifyContent: "flex-start", rowGap: 8 },
  badgeRow: null,
  limitedBadgeRow: null,
  unreadDot: null,
  cutoutEntry: null,
  cutoutLayer: null,
  cutoutLayerFill: null,
  addBadgesChip: null,
};
let obj3 = {
  alignSelf: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  columnGap: 4,
};
obj2.badgeRow = {
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  paddingVertical: 2,
  justifyContent: "flex-start",
  flexDirection: "row",
  marginRight: "auto",
  columnGap: 4,
};
obj2.limitedBadgeRow = { alignItems: "center" };
obj2.unreadDot = { position: "absolute", top: 0, right: 0 };
obj2.cutoutEntry = { borderColor: "transparent" };
obj2.cutoutLayer = { position: "absolute", top: -1, right: -1, bottom: -1, left: -1 };
let obj5 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj5.borderRadius = nativeDefault.radii.sm;
obj5.borderWidth = 1;
obj5.borderColor = nativeDefault.colors.BORDER_MUTED;
obj2.cutoutLayerFill = obj5;
let obj4 = {
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  paddingVertical: 2,
  justifyContent: "flex-start",
  flexDirection: "row",
  marginRight: "auto",
  columnGap: 4,
};
obj2.addBadgesChip = {
  flexDirection: "row",
  alignItems: "center",
  alignSelf: "center",
  columnGap: 2,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
};
let closure_19 = createStyles.createStyles(obj2);
let closure_20 = {
  headingVariant: "heading-xl/semibold",
  textVariant: "body-md/normal",
  badgeSize: 20,
  badgeRowHorizontalPadding: 7,
  guildTagBadgeSize: GuildTagBadgeSize.SIZE_16,
  guildTagTextVariant: "body-sm/medium",
  guildTagHorizontalPadding: 8,
};
const nativeID2 = {
  [UserProfileThemeTypes.PREVIEW]: {
    headingVariant: "heading-lg/semibold",
    textVariant: "body-sm/normal",
    badgeSize: 16,
    badgeRowHorizontalPadding: 6,
    guildTagBadgeSize: GuildTagBadgeSize.SIZE_12,
    guildTagTextVariant: "body-xs/medium",
    guildTagHorizontalPadding: 6,
  },
};
createStyles = fn(5244);
let closure_22 = createStyles.createStyles((minHeight) => {
  const obj = { container: { flexShrink: 1, minWidth: 0, minHeight } };
  return obj;
});
createStyles = fn(5244);
const dependencyMap = createStyles.createStyles((arg0) => {
  let sum = arg0;
  if (obj.isIOS()) {
    sum = arg0 + 2;
  }
  return { text: { lineHeight: sum } };
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfilePrimaryInfo.tsx");

export default function UserProfilePrimaryInfo(stableDisplayNameHeight) {
  ({ user, displayName, themeType, showBadgeToastOnPress, hideBadges } = stableDisplayNameHeight);
  ({
    guildId,
    pronouns,
    style,
    badges,
    catalogBadges,
    badgeContainerBackground,
    onPressDisplayName,
    displayNameAccessibilityHint,
    displayNameAccessibilityRole,
    onPressUserTag,
    userTagAccessibilityHint,
    onPressPronouns,
    pronounsAccessibilityHint,
    showChevron,
    canOpenBadgeDirectory,
    badgeDirectoryEntryPointRef,
    onOpenBadgeDirectory,
    showsBadgeUnreadDot,
    pendingDisplayNameStyles,
    primaryGuildOverride,
  } = stableDisplayNameHeight);
  if (hideBadges === undefined) {
    hideBadges = false;
  }
  let flag = stableDisplayNameHeight.stableDisplayNameHeight;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_19();
  const obj = { backgroundColor: badgeContainerBackground };
  const name = UserUtilsDefault.useName(user);
  const obj4 = { style: null, children: null };
  items = [tmp.container, style];
  obj4.style = items;
  const obj5 = {
    user,
    guildId,
    name: null,
    themeType: null,
    onPress: null,
    accessibilityHint: null,
    displayNameAccessibilityRole: null,
    showChevron: null,
    pendingDisplayNameStyles: null,
    stableHeight: null,
  };
  let tmp8 = name;
  const userTag = UserUtilsDefault.useUserTag(user);
  if ("" !== displayName) {
    if (displayName == null) {
      displayName = name;
    }
    tmp8 = displayName;
  }
  obj5.name = tmp8;
  obj5.themeType = themeType;
  obj5.onPress = onPressDisplayName;
  obj5.accessibilityHint = displayNameAccessibilityHint;
  obj5.displayNameAccessibilityRole = displayNameAccessibilityRole;
  obj5.showChevron = showChevron;
  obj5.pendingDisplayNameStyles = pendingDisplayNameStyles;
  obj5.stableHeight = flag;
  const items1 = [gesture(DisplayName, obj5)];
  const obj6 = { style: tmp.details, children: null };
  let tmp11 = null;
  if (!user.isProvisional) {
    tmp11 = userTag;
  }
  const items2 = [
    gesture(UserTagAndPronouns, {
      userTag: tmp11,
      pronouns,
      themeType,
      onPressUserTag,
      userTagAccessibilityHint,
      onPressPronouns,
      pronounsAccessibilityHint,
    }),
    gesture(GuildTag, { user, themeType, style: obj, showToastOnPress: showBadgeToastOnPress, primaryGuildOverride }),
  ];
  let tmp6Result = !hideBadges;
  if (!hideBadges) {
    const obj7 = {
      userId: user.id,
      badges,
      catalogBadges,
      canOpenBadgeDirectory,
      badgeDirectoryEntryPointRef,
      onOpenBadgeDirectory,
      showsUnreadDot: showsBadgeUnreadDot,
      style: obj,
      themeType,
      showToastOnPress: showBadgeToastOnPress,
    };
    tmp6Result = gesture(ProfileBadgeRows, obj7);
  }
  items2[2] = tmp6Result;
  obj6.children = items2;
  items1[1] = colors(timestampProducer, obj6);
  obj4.children = items1;
  return colors(timestampProducer, obj4);
}
export { DisplayName };
export { UserTagAndPronouns };
export { ProfileBadgeRows };
