// discord_app/modules/main_tabs_v2/native/tabs/you/YouScreen.tsx
import useStateFromStores from "../../../../../../discord_common/js/packages/flux/useStateFromStores.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../../_runtime/metro/00671__.js";
import util from "../../../../../intl/index.native.tsx";
import utils_PlatformUtils from "../../../../../../discord_common/js/shared/utils/PlatformUtils.tsx";
import RootNavigationRef from "../../../RootNavigationRef.native.tsx";
import Pressables from "../../../../../design/void/Pressables/native/Pressables.tsx";
import maybeFetchUserProfileDefault from "../../../../user_profile/maybeFetchUserProfile.tsx";
import YouBannerDecorations from "YouBannerDecorations.tsx";
import VisualEffectViewThemedDefault from "../../../../visual_effect_view/native/VisualEffectViewThemed.tsx";
import UserProfileOverflowMenuDefault from "../../../../user_profile/native/UserProfileOverflowMenu.tsx";
import BackIconWithBadge from "../../shared_components/BackIconWithBadge.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserProfileStore from "../../../../user_profile/UserProfileStore.tsx";
import LocaleStore from "../../../../user_settings/LocaleStore.tsx";
import UserSettingSearchStore from "../../../../user_settings/UserSettingSearchStore.tsx";
import GuildReadStateStore from "../../../../../stores/GuildReadStateStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";
import module_1658_mod from "../../../../../../_runtime/metro/01658__.js";

require = fn;
function handleBackButtonPress() {
  const navigation = RootNavigationRef.getRootNavigationRef();
  if (null != navigation) {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate("guilds");
    }
  }
}
function BackButton(paddingTop) {
  const tmp = closure_26();
  items = [GuildReadStateStore];
  const stateFromStores = useStateFromStores.useStateFromStores(items, () => totalMentionCount.getTotalMentionCount());
  if (stateFromStores > 0) {
    const intl2 = util.intl;
    const obj2 = { mentionCount: stateFromStores };
    let formatToPlainStringResult = intl2.formatToPlainString(util.t.vxFYaM, obj2);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(util.t["13/7kX"]);
  }
  const obj3 = {
    style: null,
    accessibilityRole: "button",
    accessibilityLabel: formatToPlainStringResult,
    onPress: handleBackButtonPress,
    children: nativeID2(BackIconWithBadge.CloseIconWithBadgeOnSide, { count: stateFromStores }),
  };
  const items1 = [tmp.backButton, { top: paddingTop.paddingTop }];
  obj3.style = items1;
  return nativeID2(Pressables.PressableOpacity, obj3);
}
function OverflowMenuButton(user) {
  user = user.user;
  ({ displayProfile, paddingTop } = user);
  const tmp = closure_27();
  let tmp3 = null;
  if (obj.useIsProfileEmbedShareButtonMobileEnabled("YouScreen")) {
    const obj2 = { style: null, children: null };
    items = [tmp.overflowMenuButton];
    const obj3 = { top: paddingTop };
    items[1] = obj3;
    obj2.style = items;
    const obj4 = { user, currentUser: user, displayProfile };
    obj2.children = nativeID2(UserProfileOverflowMenuDefault, obj4);
    tmp3 = nativeID2(timestampProducer, obj2);
  }
  return tmp3;
}
function UnconnectedYouScreen(isCard) {
  ({ user, navigateToSettings } = isCard);
  _require = navigateToSettings;
  ({ navigateToPremium, navigateToShop } = isCard);
  let flag = isCard.isCard;
  ({ navigateToProfileCustomization, navigateToCustomStatus, navigateToFriends, initialTab } = isCard);
  if (flag === undefined) {
    flag = false;
  }
  let rect;
  let first;
  noop = undefined;
  let num3;
  closure_6 = undefined;
  closure_7 = undefined;
  let youSettingsCoachmark;
  closure_9 = undefined;
  closure_10 = undefined;
  closure_11 = undefined;
  closure_12 = undefined;
  let tmp2 = rect;
  const tmp3 = navigateToShop(rect[27])();
  ({ ref, width } = tmp3);
  let num = 0;
  if (undefined !== width) {
    num = width;
  }
  let tmp5;
  if (num > 0) {
    tmp5 = num;
  }
  const tmpResultResult = navigateToShop(tmp2[28])(tmp5);
  const tmp7 = closure_25();
  let obj = { type: null, name: null };
  const tmpResult = navigateToShop(tmp2[28]);
  obj.type = require("discord_common/AnalyticsUtils").ImpressionTypes.VIEW;
  obj.name = require("discord_common/AnalyticsUtils").ImpressionNames.USER_YOU_SCREEN;
  navigateToShop(tmp2[29])(obj);
  let obj2 = navigateToShop(tmp2[31])(user.id);
  rect = navigateToShop(tmp2[32])();
  const tmpResult9 = navigateToShop(tmp2[29]);
  ({ theme, primaryColor, secondaryColor } = navigateToShop(tmp2[33])({ user, displayProfile: obj2 }));
  const tmp11 = navigateToShop(tmp2[33])({ user, displayProfile: obj2 });
  const tmp12 = navigateToShop(tmp2[34])();
  const sharedValue = require("../../../../../../_runtime/metro/01658__.js").useSharedValue(0);
  const obj3 = require("../../../../../../_runtime/metro/01658__.js");
  items = [closure_32, sharedValue];
  _require = undefined;
  [tmp14, tmp15] = items;
  class YouScreenTsx1 {
    constructor(arg0) {
      result = closure_0.set(isCard.contentOffset.y);
      return;
    }
  }
  const items1 = [tmp15];
  YouScreenTsx1.__closure = items1;
  YouScreenTsx1.__workletHash = 11467832296045;
  YouScreenTsx1.__initData = tmp14;
  const obj4 = require("../../../../../../_runtime/metro/01658__.js");
  const animatedScrollHandler = require("../../../../../../_runtime/metro/01658__.js").useAnimatedScrollHandler(
    YouScreenTsx1,
  );
  ({ bannerAnimatedStyle, bannerImageAnimatedStyle, contentAnimatedStyle, blurAnimatedProps, showBlur } =
    navigateToShop(tmp2[35])({ scrollPosition: sharedValue, bannerHeight: tmpResultResult }));
  const size = navigateToShop(tmp2[37])();
  let num2 = 0;
  const diff = size.width - rect.right - rect.left;
  if (navigateToShop(tmp2[36])().isChatBesideChannelList) {
    num2 = 16;
  }
  const diff1 = diff - num2;
  let bound = diff1;
  if (num > 0) {
    const _Math = Math;
    bound = Math.min(diff1, num);
  }
  const tmp23 = first(noop.useState(false), 2);
  first = tmp23[0];
  noop = tmp23[1];
  const GifAutoPlay = tmp9(tmp2[38]).GifAutoPlay;
  const setting = GifAutoPlay.getSetting();
  const tmp17 = navigateToShop(tmp2[35])({ scrollPosition: sharedValue, bannerHeight: tmpResultResult });
  const isFocused = require("Link").useIsFocused();
  const tmp9Result = require("Link");
  let tmp27 = !isFocused;
  if (!isFocused) {
    tmp27 = !tmp9Result15.useIsProfileModalTransitioning();
  }
  tmp9Result15 = require("profileModalTransition");
  const ref2 = noop.useRef(undefined);
  const ref3 = noop.useRef(false);
  if (isFocused) {
    if (!ref3.current) {
      ref3.current = true;
      const _Date = Date;
      ref2.current = Date.now();
    }
    let obj42 = setting;
    if (!setting) {
      obj42 = first;
    }
    let bannerURL;
    if (obj2 != null) {
      const obj6 = { canAnimate: obj42, size: bound };
      bannerURL = obj2.getBannerURL(obj6);
    }
    let source = null;
    if (null != bannerURL) {
      source = tmp9(tmp2[41]).makeSource(bannerURL);
      const tmp9Result16 = tmp9(tmp2[41]);
    }
    const tmp9Result17 = tmp9(tmp2[41]);
    let intl = tmp9(tmp2[22]).intl;
    const obj7 = { username: user.username };
    const formatToPlainStringResult = intl.formatToPlainString(tmp9(tmp2[22]).t.gVn4uJ, obj7);
    const isAnimatedImageURLResult = tmp9(tmp2[41]).isAnimatedImageURL(bannerURL);
    const obj8 = { user, displayProfile: obj2 };
    const userProfileBannerBackgroundColor = tmp9(tmp2[42]).useUserProfileBannerBackgroundColor(obj8);
    const items2 = [rect.bottom];
    const tmp9Result18 = tmp9(tmp2[42]);
    const memo = obj5.useMemo(() => {
      const obj = { dimensionStyle: hasOwnProperty.absoluteFill, contentContainerStyle: null };
      const obj2 = { paddingBottom: null };
      const floatingNavBottomMargin = YouBannerDecorations.getFloatingNavBottomMargin(rect.bottom);
      obj2.paddingBottom = floatingNavBottomMargin + nativeDefault.space.PX_64;
      obj.contentContainerStyle = obj2;
      return obj;
    }, items2);
    ({ dimensionStyle, contentContainerStyle } = memo);
    const tmp37 = navigateToShop(tmp2[43])();
    const obj9 = { layout: "YOU_SCREEN", userId: user.id };
    const createUserProfileAnalyticsContext = tmp9(tmp2[45]).useCreateUserProfileAnalyticsContext(obj9);
    const tmp9Result19 = tmp9(tmp2[45]);
    const isScreenLandscape = tmp9(tmp2[46]).useIsScreenLandscape();
    let tmp42;
    const tmp9Result20 = tmp9(tmp2[46]);
    if (!isScreenLandscape) {
      let skuId;
      if (obj2 != null) {
        const profileFrame = obj2.profileFrame;
        if (profileFrame != null) {
          skuId = profileFrame.skuId;
        }
      }
      tmp42 = skuId;
    }
    const tmpResult2Result = navigateToShop(tmp2[47])(tmp42);
    let tmp46;
    const tmpResult10 = navigateToShop(tmp2[47]);
    if (!isScreenLandscape) {
      let skuId1;
      if (obj2 != null) {
        const profileFrame2 = obj2.profileFrame;
        if (profileFrame2 != null) {
          skuId1 = profileFrame2.skuId;
        }
      }
      tmp46 = skuId1;
    }
    const obj10 = { skuId: tmp46, openedAt: ref2.current, analyticsLocations: null, context: null };
    const items3 = [navigateToShop(tmp2[49]).YOU_SCREEN];
    obj10.analyticsLocations = items3;
    obj10.context = createUserProfileAnalyticsContext;
    navigateToShop(tmp2[48])(obj10);
    num3 = 0;
    if (null != tmpResult2Result) {
      num3 = navigateToShop(tmp2[50])(tmpResult2Result, bound).overflowTop;
    }
    const items4 = [num3];
    if (tmp37) {
      if (!tmp9Result21.isDuo()) {
        let bound1 = closure_12;
      }
      let skuId2;
      if (obj2 != null) {
        const profileEffect = obj2.profileEffect;
        if (profileEffect != null) {
          skuId2 = profileEffect.skuId;
        }
      }
      let tmp88Result3 = null != skuId2;
      const memo1 = obj5.useMemo(() => {
        items = [_undefined(rect[52]).DismissibleContent.WISHLIST_MOBILE_YOU_SCREEN_COACHMARK];
        return items;
      }, []);
      tmp9Result21 = tmp9(tmp2[51]);
      const tmp22Result = tmp22(tmp9(tmp2[53]).useSelectedDismissibleContent(memo1), 2);
      closure_6 = tmp57;
      const items5 = [null != tmp22Result[0]];
      const memo2 = obj5.useMemo(() => {
        let tmp = null;
        if (closure_6) {
          const obj = {
            title: null,
            description: null,
            avatarSrc: null,
            decorationAsset: "",
            renderImgComponent: null,
          };
          const intl = util.intl;
          obj.title = intl.string(util.t.epBu6F);
          const intl2 = util.intl;
          obj.description = intl2.string(util.t["o8+3AX"]);
          obj.avatarSrc = {};
          obj.renderImgComponent = function renderImgComponent() {
            return closure_1_21(navigateToShop(rect[54]), {
              source: {
                uri: "https://cdn.discordapp.com/assets/content/1979309f7455b06e0bc1e8f5da89de9934155a0a9a74bfff5b680c82fb45d53f.png",
              },
              style: { width: 80, height: 80 },
            });
          };
          tmp = obj;
        }
        return tmp;
      }, items5);
      const ref4 = obj5.useRef(null);
      const ref5 = obj5.useRef(null);
      closure_7 = tmp56;
      const items6 = [tmp22Result[1], navigateToShop];
      const callback = obj5.useCallback(() => {
        navigateToShop();
        closure_7(ContentDismissActionType.TAKE_ACTION);
      }, items6);
      let tmp62 = null != memo2;
      const tmp9Result22 = tmp9(tmp2[53]);
      const obj11 = { disabled: tmp62 };
      youSettingsCoachmark = tmp9(tmp2[55]).useYouSettingsCoachmark(obj11);
      let tmp64 = null != youSettingsCoachmark;
      const tmp9Result23 = tmp9(tmp2[55]);
      const customTypingIndicatorConfig = tmp9(tmp2[56]).useCustomTypingIndicatorConfig("YouScreen");
      if ("settings" === customTypingIndicatorConfig.entryPoint) {
        if (customTypingIndicatorConfig.canSet) {
          if (null != obj2) {
            if (!tmp62) {
              if (!tmp64) {
                let items7 = [tmp9(tmp2[52]).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_PROFILE_COACHMARK];
              }
              const tmp22Result3 = tmp22(tmp9(tmp2[53]).useSelectedDismissibleContent(items7), 2);
              closure_9 = tmp67;
              const tmp68 =
                tmp22Result3[0] === tmp9(tmp2[52]).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_PROFILE_COACHMARK;
              closure_10 = tmp68;
              let tmp69 = tmp62;
              if (!tmp62) {
                tmp69 = tmp64;
              }
              if (!tmp69) {
                tmp69 = tmp68;
              }
              closure_11 = tmp69;
              const tmp9Result25 = tmp9(tmp2[53]);
              closure_12 = tmp22(obj5.useState(false), 2)[1];
              let tmp73Result = null;
              if (tmp69) {
                tmp73Result = null;
                if (tmp71) {
                  if (tmp62) {
                    const obj12 = {
                      buttonRef: ref4,
                      markAsDismissed: tmp56,
                      visible: tmp57,
                      title: null,
                      description: null,
                      avatarSrc: null,
                      decorationAsset: null,
                      renderImgComponent: null,
                      navigateToShop: null,
                    };
                    ({
                      title: obj26.title,
                      description: obj26.description,
                      avatarSrc: obj26.avatarSrc,
                      decorationAsset: obj26.decorationAsset,
                      renderImgComponent: obj26.renderImgComponent,
                    } = memo2);
                    obj12.navigateToShop = callback;
                    tmp62 = closure_21(navigateToShop(tmp2[58]), obj12);
                  }
                  const items8 = [tmp62, ,];
                  if (tmp64) {
                    const obj13 = { buttonRef: ref5 };
                    const merged = Object.assign(youSettingsCoachmark.props);
                    tmp64 = closure_21(navigateToShop(tmp2[55]), obj13);
                    const tmpResult12 = navigateToShop(tmp2[55]);
                  }
                  items8[1] = tmp64;
                  let tmp79 = tmp68;
                  if (tmp68) {
                    const obj14 = { targetRef: ref5, visible: tmp68, markAsDismissed: tmp67, position: "top" };
                    tmp79 = closure_21(navigateToShop(tmp2[59]), obj14);
                  }
                  const obj15 = { zIndex: 1, children: null };
                  items8[2] = tmp79;
                  obj15.children = items8;
                  tmp73Result = closure_22(tmp9(tmp2[57]).LayerScope, obj15);
                }
              }
              const items9 = [tmp69];
              const effect = obj5.useEffect(() => {
                if (closure_11) {
                  const _setTimeout = setTimeout;
                  const timeout = setTimeout(() => closure_1_12(true), 500);
                  return () => clearTimeout(closure_0);
                }
              }, items9);
              const items10 = [navigateToSettings, youSettingsCoachmark, tmp68, tmp22Result3[1]];
              const callback1 = obj5.useCallback(() => {
                if (youSettingsCoachmark != null) {
                  const trackSettingsPress = youSettingsCoachmark.trackSettingsPress;
                  if (trackSettingsPress != null) {
                    trackSettingsPress();
                  }
                }
                if (closure_10) {
                  closure_9(ContentDismissActionType.TAKE_ACTION);
                }
                _undefined();
              }, items10);
              const obj16 = {
                navigateToPremium,
                navigateToSettings: callback1,
                navigateToShop: callback,
                shopButtonRef: ref4,
                settingsButtonRef: ref5,
                paddingBottom: rect.bottom,
              };
              const tmp84 = closure_21(navigateToShop(tmp2[44]), obj16);
              const obj17 = { theme, primaryColor, secondaryColor, children: null };
              const obj18 = {
                value: createUserProfileAnalyticsContext,
                openedAt: ref1.current,
                fetchStartedAt: null,
                fetchEndedAt: null,
                isLoaded: null,
                children: null,
              };
              let fetchStartedAt;
              if (obj2 != null) {
                fetchStartedAt = obj2.fetchStartedAt;
              }
              obj18.fetchStartedAt = fetchStartedAt;
              let fetchEndedAt;
              if (obj2 != null) {
                fetchEndedAt = obj2.fetchEndedAt;
              }
              obj18.fetchEndedAt = fetchEndedAt;
              let isLoaded;
              if (obj2 != null) {
                isLoaded = obj2.isLoaded;
              }
              obj18.isLoaded = isLoaded;
              const obj19 = { style: null, nativeID: null, children: null };
              const items11 = [tmp7.container, tmp49];
              obj19.style = items11;
              obj19.nativeID = nativeID;
              let tmp83Result = null != tmpResult2Result;
              const tmp22Result4 = tmp22(obj5.useState(false), 2);
              if (tmp83Result) {
                const obj20 = {
                  frame: tmpResult2Result,
                  profileThemeType: constants.YOU_SCREEN,
                  frameOrder: tmp9(tmp2[63]).ProfileFrameLayerOrder.BACK,
                  containerWidth: bound,
                };
                tmp83Result = closure_21(navigateToShop(tmp2[62]), obj20);
                const tmpResult14 = navigateToShop(tmp2[62]);
              }
              const items12 = [tmp83Result, , , , ,];
              const obj21 = { gradientHeight: null, bannerHeight: null, style: null };
              class YouScreenTsx1 {
                constructor(arg0) {
                  result = closure_0.set(isCard.contentOffset.y);
                  return;
                }
              }
              obj21.bannerHeight = tmpResultResult;
              const items13 = [tmp7.background];
              let card = flag;
              const tmpResult13 = navigateToShop(tmp2[61]);
              if (flag) {
                card = tmp7.card;
              }
              items13[1] = card;
              obj21.style = items13;
              items12[1] = closure_21(navigateToShop(tmp2[64]), obj21);
              const obj22 = {
                contentContainerStyle,
                ref,
                onScroll: animatedScrollHandler,
                onLayout: tmp3.onLayout,
                scrollEventThrottle,
                style: null,
                children: null,
              };
              const items14 = [tmp7.scrollView];
              let card2 = flag;
              if (flag) {
                card2 = tmp7.card;
              }
              items14[1] = card2;
              obj22.style = items14;
              const obj23 = { style: null, children: null };
              const items15 = [tmp7.banner, bannerAnimatedStyle];
              obj23.style = items15;
              let tmp88Result = !tmp88Result3;
              if (!tmp88Result3) {
                const obj24 = { children: null };
                const obj25 = { paddingTop: bound1 };
                const items16 = [closure_21(BackButton, obj25)];
                const obj27 = { user, displayProfile: obj2, paddingTop: bound1 };
                items16[1] = closure_21(OverflowMenuButton, obj27);
                obj24.children = items16;
                tmp88Result = closure_22(closure_23, obj24);
              }
              const items17 = [tmp88Result];
              const obj28 = { style: null, children: null };
              const items18 = [dimensionStyle, bannerImageAnimatedStyle];
              obj28.style = items18;
              const obj29 = { style: null };
              const items19 = [num3.absoluteFill];
              const obj30 = { backgroundColor: null };
              const tmp101 = closure_6;
              const tmp102 = num3;
              const tmpResult15 = navigateToShop(tmp2[64]);
              obj30.backgroundColor = tmp9(tmp2[65]).int2hex(userProfileBannerBackgroundColor);
              items19[1] = obj30;
              obj29.style = items19;
              const items20 = [closure_21(closure_6, obj29), ,];
              if (null == source) {
                items20[1] = tmp103;
                let tmp83Result5 = tmp9(tmp2[17]).isIOS() && showBlur;
                if (tmp83Result5) {
                  const obj31 = { animatedProps: blurAnimatedProps, style: tmp102.absoluteFillObject };
                  tmp83Result5 = closure_21(VisualEffectViewThemed, obj31);
                }
                items20[2] = tmp83Result5;
                obj28.children = items20;
                items17[1] = closure_22(navigateToShop(tmp2[14]).View, obj28);
                obj23.children = items17;
                const items21 = [closure_22(navigateToShop(tmp2[14]).View, obj23), , ,];
                if (tmp88Result3) {
                  const obj32 = { pointerEvents: "box-none", style: null, children: null };
                  const items22 = [tmp7.profileEffectLayer, ,];
                  const size1 = { width: "100%", height: size.height };
                  items22[1] = size1;
                  items22[2] = bannerAnimatedStyle;
                  obj32.style = items22;
                  const obj33 = { skuId: skuId2, bannerAdjustment: 0, replayOnNavigationFocus: true, paused: tmp27 };
                  const items23 = [closure_21(navigateToShop(tmp2[67]), obj33), ,];
                  const obj34 = { paddingTop: bound1 };
                  items23[1] = closure_21(BackButton, obj34);
                  const obj35 = { user, displayProfile: obj2, paddingTop: bound1 };
                  items23[2] = closure_21(OverflowMenuButton, obj35);
                  obj32.children = items23;
                  tmp88Result3 = closure_22(navigateToShop(tmp2[14]).View, obj32);
                }
                items21[1] = tmp88Result3;
                const obj36 = {
                  user,
                  userTheme: tmp12,
                  scrollViewRef: ref,
                  scrollPosition: sharedValue,
                  style: null,
                  navigateToProfileCustomization: null,
                  navigateToCustomStatus: null,
                  navigateToFriends: null,
                  navigateToPremium: null,
                  navigateToShop: null,
                  initialTab: null,
                  animateAvatar: null,
                };
                const items24 = [tmp7.content, contentAnimatedStyle];
                obj36.style = items24;
                obj36.navigateToProfileCustomization = navigateToProfileCustomization;
                obj36.navigateToCustomStatus = navigateToCustomStatus;
                obj36.navigateToFriends = navigateToFriends;
                obj36.navigateToPremium = navigateToPremium;
                obj36.navigateToShop = navigateToShop;
                obj36.initialTab = initialTab;
                obj36.animateAvatar = !tmp27;
                items21[2] = closure_21(navigateToShop(tmp2[68]), obj36);
                items21[3] = closure_21(tmp9(tmp2[69]).TTIFirstContentfulPaint, { label: "you_screen" });
                obj22.children = items21;
                items12[2] = closure_22(closure_28, obj22);
                let tmp83Result6 = null != tmpResult2Result;
                if (tmp83Result6) {
                  const obj37 = {
                    frame: tmpResult2Result,
                    profileThemeType: constants.YOU_SCREEN,
                    frameOrder: tmp9(tmp2[63]).ProfileFrameLayerOrder.FRONT,
                    containerWidth: bound,
                  };
                  tmp83Result6 = closure_21(navigateToShop(tmp2[62]), obj37);
                  const tmpResult16 = navigateToShop(tmp2[62]);
                }
                items12[3] = tmp83Result6;
                let tmp83Result7 = tmp84;
                if (flag) {
                  const obj38 = { style: tmp7.cardDecorations, pointerEvents: "box-none", children: tmp84 };
                  tmp83Result7 = closure_21(tmp101, obj38);
                }
                const obj39 = { children: null };
                items12[4] = tmp83Result7;
                items12[5] = tmp73Result;
                obj19.children = items12;
                obj18.children = closure_22(tmpResult13, obj19);
                obj17.children = closure_21(tmp9(tmp2[45]).UserProfileAnalyticsProvider, obj18);
                obj39.children = closure_21(tmp9(tmp2[60]).ThemeContextProvider, obj17);
                return closure_21(tmp9(tmp2[57]).LayerScope, obj39);
              } else if (isAnimatedImageURLResult) {
                const obj40 = {
                  style: dimensionStyle,
                  onPress() {
                    return closure_4(!first);
                  },
                  accessibilityRole: "image",
                  accessibilityLabel: null,
                  children: null,
                };
                let intl2 = tmp9(tmp2[22]).intl;
                obj40.accessibilityLabel = intl2.string(tmp9(tmp2[22]).t["3fzj/l"]);
                const obj41 = {
                  style: dimensionStyle,
                  accessibilityRole: "image",
                  accessibilityLabel: formatToPlainStringResult,
                  source,
                  paused: tmp27,
                };
                const items25 = [closure_21(navigateToShop(tmp2[54]), obj41)];
                let tmp83Result8 = !obj42;
                if (!obj42) {
                  obj42 = { label: null, style: null, textStyle: null };
                  const intl3 = tmp9(tmp2[22]).intl;
                  obj42.label = intl3.string(tmp9(tmp2[22]).t.I5gL2H);
                  const items26 = [tmp7.gifTag];
                  dimensionStyle = { top: bound1 };
                  items26[1] = dimensionStyle;
                  obj42.style = items26;
                  obj42.textStyle = tmp7.gifTagText;
                  tmp83Result8 = closure_21(tmp9(tmp2[66]).Caption, obj42);
                }
                items25[1] = tmp83Result8;
                obj40.children = items25;
                let tmp88Result4 = closure_22(tmp9(tmp2[23]).PressableOpacity, obj40);
              } else {
                const obj43 = {
                  style: dimensionStyle,
                  accessibilityRole: "image",
                  accessibilityLabel: formatToPlainStringResult,
                  source,
                  paused: tmp27,
                };
                tmp88Result4 = closure_21(navigateToShop(tmp2[54]), obj43);
              }
              const tmp9Result26 = tmp9(tmp2[65]);
            }
          }
        }
      }
      items7 = [];
      const tmp9Result24 = tmp9(tmp2[56]);
    } else {
      tmp9(tmp2[17]);
    }
    const _Math2 = Math;
    bound1 = Math.max(rect.top - num3, closure_12);
    const tmpResult11 = navigateToShop(tmp2[48]);
  }
  if (!isFocused) {
    ref3.current = false;
  }
  ref1 = noop.useRef(Date.now());
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6, ScrollView } = get_ActivityIndicator);
const YouConstants = fn(18795);
({
  YOU_ACTION_SHEET_TOP_INSET: closure_12,
  YOU_AVATAR_SIZE: map1,
  YOU_SCREEN_ID: closure_14,
  YOU_SCROLL_EVENT_THROTTLE: closure_15,
} = YouConstants);
const UserSettingsSections = fn(1071).UserSettingsSections;
let closure_17 = fn(1073).CollectiblesMobileShopScreen;
const ContentDismissActionType = fn(5064).ContentDismissActionType;
const Constants = fn(7687);
({ BANNER_ASPECT_RATIO: closure_19, UserProfileThemeTypes: closure_20 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_21, jsxs: closure_22, Fragment: closure_23 } = jsxProd);
let module_1658 = module_1658_mod;
const VisualEffectViewThemed = module_1658.createAnimatedComponent(VisualEffectViewThemedDefault);
let createStyles = fn(5218);
let closure_25 = createStyles.createStyles(() => {
  let xl;
  if (obj.isIOS()) {
    xl = nativeDefault.radii.xl;
  }
  const obj2 = { borderTopLeftRadius: xl, borderTopRightRadius: null };
  obj = utils_PlatformUtils;
  let xl1;
  if (tmpResult.isIOS()) {
    xl1 = nativeDefault.radii.xl;
  }
  obj2.borderTopRightRadius = xl1;
  const obj3 = {
    container: null,
    background: null,
    scrollView: null,
    profileEffectLayer: null,
    banner: null,
    gifTag: null,
    gifTagText: null,
    content: null,
    card: null,
    cardDecorations: null,
  };
  const merged = Object.assign(obj2);
  obj3.container = { flex: 1, flexGrow: 1, position: "relative" };
  const merged1 = Object.assign(obj2);
  obj3.background = { overflow: "hidden" };
  const merged2 = Object.assign(obj2);
  obj3.scrollView = { flex: 1 };
  obj3.profileEffectLayer = { position: "absolute", top: 0, zIndex: 1 };
  obj3.banner = { width: "100%", aspectRatio };
  const rect = { position: "absolute", left: 16, right: "auto", bottom: "auto", marginTop: 8, backgroundColor: null };
  const obj4 = { flex: 1, flexGrow: 1, position: "relative" };
  const obj5 = { overflow: "hidden" };
  const obj6 = { flex: 1 };
  const obj7 = { width: "100%", aspectRatio };
  tmpResult = utils_PlatformUtils;
  const tmp10Result = _modDef671(nativeDefault.unsafe_rawColors.WHITE);
  rect.backgroundColor = _modDef671(nativeDefault.unsafe_rawColors.WHITE).alpha(0.9).css();
  obj3.gifTag = rect;
  const alphaResult = _modDef671(nativeDefault.unsafe_rawColors.WHITE).alpha(0.9);
  obj3.gifTagText = { color: nativeDefault.unsafe_rawColors.PRIMARY_800, fontSize: 14 };
  obj3.content = { flex: 1, flexGrow: 1 };
  const obj8 = { color: nativeDefault.unsafe_rawColors.PRIMARY_800, fontSize: 14 };
  obj3.card = { borderRadius: nativeDefault.radii.xl };
  const obj10 = {};
  const merged3 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj10.borderRadius = nativeDefault.radii.xl;
  obj10.overflow = "hidden";
  obj3.cardDecorations = obj10;
  return obj3;
});
createStyles = fn(5218);
let closure_26 = createStyles.createStyles(() => {
  const obj = {
    backButton: {
      position: "absolute",
      marginTop: nativeDefault.space.PX_4,
      left: nativeDefault.space.PX_16,
      zIndex: 99,
      alignItems: "center",
      justifyContent: "center",
    },
  };
  return obj;
});
createStyles = fn(5218);
let closure_27 = createStyles.createStyles(() => {
  const obj = {
    overflowMenuButton: {
      position: "absolute",
      marginTop: nativeDefault.space.PX_4,
      right: nativeDefault.space.PX_16,
      zIndex: 99,
    },
  };
  return obj;
});
let module_1658 = module_1658_mod;
let closure_28 = module_1658.createAnimatedComponent(ScrollView);
let closure_32 = {
  code: "(function YouScreenTsx1(e){let[scrollPosition]=this.__closure;scrollPosition.set(e.contentOffset.y);})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/tabs/you/YouScreen.tsx");

export default function YouScreen(arg0) {
  let stateFromStores;
  let memo;
  let navigateToSettings;
  ({ initialTab, isCard } = arg0);
  items = [UserStore];
  stateFromStores = stateFromStores(memo[21]).useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj = stateFromStores(memo[21]);
  const items1 = [LocaleStore];
  let id;
  const stateFromStores1 = stateFromStores(memo[21]).useStateFromStores(items1, () => locale.locale);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const items2 = [stateFromStores];
  memo = noop.useMemo(() => {
    let avatarURL;
    if (stateFromStores != null) {
      avatarURL = stateFromStores.getAvatarURL(null, state);
    }
    return avatarURL;
  }, items2);
  const items3 = [id, memo, stateFromStores1];
  const layoutEffect = noop.useLayoutEffect(() => {
    let tmp2 = null != id;
    if (tmp2) {
      tmp2 = null != memo;
    }
    if (tmp2) {
      maybeFetchUserProfileDefault(id, memo, { type: "you_screen" });
    }
  }, items3);
  let obj2 = stateFromStores(memo[21]);
  const items4 = [UserProfileStore];
  const stateFromStores2 = stateFromStores(memo[21]).useStateFromStores(items4, () => {
    let firstWishlistId = null;
    if (null != id) {
      firstWishlistId = UserProfileStore.getFirstWishlistId(tmp);
    }
    return firstWishlistId;
  });
  const tmpResult = stateFromStores(memo[21]);
  const fetchWishlist = stateFromStores(memo[71]).useFetchWishlist({ wishlistId: stateFromStores2, userId: id });
  navigateToSettings = noop.useCallback(() => {
    state.setState({ query: "", isActive: false });
    stateFromStores(memo[72]).openUserSettings();
  }, []);
  const callback1 = noop.useCallback(() => {
    stateFromStores(memo[72]).openUserSettings({ screen: constants.PREMIUM });
  }, []);
  const callback2 = noop.useCallback(() => {
    const obj2 = { analyticsSource: id(memo[49]).YOU_SCREEN, analyticsLocations: null, screen: null };
    items = [id(memo[49]).YOU_SCREEN];
    obj2.analyticsLocations = items;
    obj2.screen = constants2.FEATURED_PAGE;
    const result = stateFromStores(memo[73]).openCollectiblesShopMobile(obj2);
  }, []);
  const callback3 = noop.useCallback((params) => {
    stateFromStores(memo[72]).openUserSettings({ screen: constants.PROFILE_CUSTOMIZATION, params });
  }, []);
  const callback4 = noop.useCallback(() => {
    const obj2 = { analyticsLocations: null };
    items = [id(memo[49]).YOU_SCREEN];
    obj2.analyticsLocations = items;
    const result = stateFromStores(memo[74]).openEditCustomStatusModal(obj2);
  }, []);
  const callback5 = noop.useCallback(() => {
    const rootNavigationRef = stateFromStores(memo[20]).getRootNavigationRef();
    if (null != rootNavigationRef) {
      if (rootNavigationRef.isReady()) {
        rootNavigationRef.navigate("friends");
      }
    }
    return false;
  }, []);
  const layoutEffect1 = noop.useLayoutEffect(() => stateFromStores(memo[75]).trackAppUIViewed(), []);
  const tmpResult3 = stateFromStores(memo[71]);
  const scrollToTop = stateFromStores(memo[39]).useScrollToTop(
    noop.useRef({
      scrollToTop() {
        callback();
      },
    }),
  );
  let tmp18 = null;
  if (null != stateFromStores) {
    const obj4 = {
      user: stateFromStores,
      navigateToSettings,
      navigateToPremium: callback1,
      navigateToProfileCustomization: callback3,
      navigateToCustomStatus: callback4,
      navigateToFriends: callback5,
      navigateToShop: callback2,
      initialTab,
      isCard,
    };
    tmp18 = closure_21(UnconnectedYouScreen, obj4);
  }
  return tmp18;
}
