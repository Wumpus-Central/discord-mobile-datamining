// discord_app/modules/user_profile/native/UserProfileActionSheet.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1662 from "../../../../_runtime/metro/01662__.js";
import isChangelogUserDefault from "../../changelog/utils/isChangelogUser.tsx";
import showUserProfileActionSheetDefault from "showUserProfileActionSheet.tsx";
import BottomSheetModal from "../../../../_runtime/07162_BottomSheetModal.js";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import UserActionCreators from "../../../actions/UserActionCreators.tsx";
import openUserSettings from "../../user_settings/core/native/openUserSettings.tsx";
import maybeFetchUserProfileDefault from "../maybeFetchUserProfile.tsx";
import scaleProfileFrameDefault from "../../collectibles/profile_frames/scaleProfileFrame.tsx";
import ProfileFrameDefault from "../../collectibles/profile_frames/native/ProfileFrame.tsx";
import ProfileFrameLayerOrder from "../../../../discord_common/js/shared/shared-constants/ProfileFrameLayerOrder.tsx";
import useConjureBotApplicationDefault from "../../conjure/bot_profile/useConjureBotApplication.tsx";
import ConjureBotProfileFooterDefault from "../../conjure/bot_profile/native/ConjureBotProfileFooter.tsx";
import ApplicationPresenceUtils from "../../applications/ApplicationPresenceUtils.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import UserProfileSettingsStore from "../UserProfileSettingsStore.tsx";

const require = globalThis.__r;
const _modDef1662 = _mod1662;

require = fn;
function BotProfileFooter(arg0) {
  ({ user, guildId } = arg0);
  const tmp4 = useConjureBotApplicationDefault(user, "BotUserProfileContent");
  const obj = { style: closure_19(useSafeAreaInsetsDefault().bottom).footer, children: null };
  let tmp5Result = null != tmp4;
  if (tmp5Result) {
    const obj2 = { application: tmp4, guildId };
    tmp5Result = closure_1_16(ConjureBotProfileFooterDefault, obj2);
  }
  obj.children = tmp5Result;
  return closure_1_16(timestampProducer, obj);
}
function UseAnimatedPosition(animatedPosition) {
  const obj = BottomSheetModal;
  items = [closure_21, obj.useBottomSheet().animatedPosition];
  c0 = undefined;
  [tmp, tmp2] = items;
  class UserProfileActionSheetTsx1 {
    constructor() {
      return closure_0.get();
    }
  }
  const items1 = [tmp2];
  UserProfileActionSheetTsx1.__closure = items1;
  UserProfileActionSheetTsx1.__workletHash = 10170177207562;
  UserProfileActionSheetTsx1.__initData = tmp;
  const items2 = [closure_22, animatedPosition.animatedPosition];
  c0 = undefined;
  [tmp3, tmp4] = items2;
  class UserProfileActionSheetTsx2 {
    constructor(arg0) {
      return closure_0.set(animatedPosition);
    }
  }
  const items3 = [tmp4];
  UserProfileActionSheetTsx2.__closure = items3;
  UserProfileActionSheetTsx2.__workletHash = 15025652485949;
  UserProfileActionSheetTsx2.__initData = tmp3;
  const animatedReaction = _mod1662.useAnimatedReaction(UserProfileActionSheetTsx1, UserProfileActionSheetTsx2);
  return null;
}
function ActionSheetAlignedView(arg0) {
  ({ animatedPosition, animatedIndex, safeAreaTop, children } = arg0);
  items = [
    closure_24,
    animatedPosition,
    safeAreaTop,
    _mod1662.interpolate,
    animatedIndex,
    _mod1662.Extrapolation.CLAMP,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7] = items;
  class UserProfileActionSheetTsx3 {
    constructor() {
      obj = { transform: null, opacity: null };
      obj1 = { translateY: closure_0.get() + closure_1 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      obj.opacity = closure_2(closure_3.get(), [-1, 0], [0, 1], closure_4);
      return obj;
    }
  }
  const items1 = [tmp3, tmp4, tmp5, tmp6, tmp7];
  UserProfileActionSheetTsx3.__closure = items1;
  UserProfileActionSheetTsx3.__workletHash = 12373581390592;
  UserProfileActionSheetTsx3.__initData = tmp2;
  const animatedStyle = _mod1662.useAnimatedStyle(UserProfileActionSheetTsx3);
  const obj2 = { style: null, pointerEvents: "box-none", children };
  const items2 = [absoluteFill.absoluteFill, animatedStyle];
  obj2.style = items2;
  return closure_1_16(_modDef1662.View, obj2);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const UserProfileThemeTypes = fn(7888).UserProfileThemeTypes;
const Constants = fn(1071);
({ AnalyticEvents: closure_12, EMPTY_STRING_SNOWFLAKE_ID: map1, UserSettingsSections: closure_14 } = Constants);
const ACTION_SHEET_MAX_WIDTH = fn(7820).ACTION_SHEET_MAX_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17 } = jsxProd);
let createStyles = fn(5398);
let closure_18 = createStyles.createStyles({
  container: { flex: 1 },
  profileContainer: { position: "relative" },
  noPadding: { paddingHorizontal: 0 },
  profileEffect: { position: "absolute", top: 0, left: 0, right: 0, zIndex: 1 },
});
createStyles = fn(5398);
let closure_19 = createStyles.createStyles((minHeight) => {
  const obj = { footer: { marginTop: "auto", minHeight } };
  return obj;
});
let closure_21 = { code: "(function UserProfileActionSheetTsx1(){let[value]=this.__closure;return value.get();})" };
let closure_22 = {
  code: "(function UserProfileActionSheetTsx2(prepared){let[animatedPosition]=this.__closure;return animatedPosition.set(prepared);})",
};
let closure_24 = {
  code: "(function UserProfileActionSheetTsx3(){let[animatedPosition,safeAreaTop,interpolate,animatedIndex,workletExtrapolationClamp]=this.__closure;return{transform:[{translateY:animatedPosition.get()+safeAreaTop}],opacity:interpolate(animatedIndex.get(),[-1,0],[0,1],workletExtrapolationClamp)};})",
};
let closure_26 = {
  code: "(function UserProfileActionSheetTsx4(payload,context){let[defaultHandleOnScroll,scrollPosition,animatedScrollableState,workletScrollableStateLocked]=this.__closure;var _defaultHandleOnScrol;(_defaultHandleOnScrol=defaultHandleOnScroll)===null||_defaultHandleOnScrol===void 0||_defaultHandleOnScrol(payload,context);scrollPosition.set(animatedScrollableState.get()===workletScrollableStateLocked?0:payload.contentOffset.y);})",
};
let closure_27 = {
  code: "(function UserProfileActionSheetTsx5(){let[scrollPosition]=this.__closure;const transform=scrollPosition.get()<=0?[{translateY:scrollPosition.get()}]:[];return{transform:transform};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileActionSheet.tsx");

export default noop.memo(function UserProfileActionSheet(userId) {
  userId = userId.userId;
  _require = userId;
  const channelId = userId.channelId;
  const localUser = userId.localUser;
  const navigationReplace = userId.navigationReplace;
  const onClose = userId.onClose;
  ({ openedAt, isPreviewingChanges } = userId);
  ({ messageId, roleId, sessionId, disableCalls, disableMessage, isVoiceContext, location: _location } = userId);
  if (isPreviewingChanges === undefined) {
    isPreviewingChanges = false;
  }
  ({ collectibleProfileOverrides, showGuildProfile } = userId);
  if (showGuildProfile === undefined) {
    showGuildProfile = true;
  }
  let prop = userId.sourceAnalyticsLocations;
  if (prop === undefined) {
    prop = [];
  }
  const renderPreviewActivity = userId.renderPreviewActivity;
  let guild_id;
  let stateFromStores2;
  closure_15 = undefined;
  let analyticsLocations;
  let bottomSheetClose;
  let sharedValue2;
  let first;
  closure_20 = undefined;
  let first1;
  closure_22 = undefined;
  let avatarDecoration;
  let profileEffect1;
  let profileFrame1;
  let createUserProfileAnalyticsContext;
  closure_27 = undefined;
  let width;
  closure_29 = undefined;
  let navigation;
  function handleUserSettingsClose() {
    navigation.goBack();
    const merged = Object.assign(createUserProfileAnalyticsContext);
    showUserProfileActionSheetDefault({ navigationReplace, sourceAnalyticsLocations: analyticsLocations, localUser });
  }
  let tmp = sharedValue2();
  const tmp3 = localUser;
  const sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(0);
  let obj = require("../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01662__.js").useSharedValue(-1);
  const top = channelId(localUser[12])().top;
  let obj2 = require("../../../../_runtime/metro/01662__.js");
  items = [sharedValue1];
  const stateFromStores = require("initialize").useStateFromStores(items, () => UserStore.getUser(c0));
  let obj4 = stateFromStores;
  if (stateFromStores == null) {
    let id;
    if (localUser != null) {
      id = localUser.id;
    }
    let tmp9;
    if (id === userId) {
      tmp9 = localUser;
    }
    obj4 = tmp9;
  }
  let obj3 = require("initialize");
  let items1 = [renderPreviewActivity];
  let items2 = [channelId];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => ChannelStore.getChannel(channelId),
    items2,
  );
  guild_id = undefined;
  if (stateFromStores1 != null) {
    guild_id = stateFromStores1.guild_id;
  }
  const tmp2Result = require("initialize");
  const items3 = [sharedValue];
  stateFromStores2 = require("initialize").useStateFromStores(items3, () => {
    let member = null;
    if (null != guild_id) {
      member = GuildMemberStore.getMember(tmp, c0);
    }
    return member;
  });
  let id1;
  const tmp2Result11 = require("initialize");
  if (obj4 != null) {
    id1 = obj4.id;
  }
  if (id1 == null) {
    id1 = guild_id;
  }
  let tmp15;
  if (showGuildProfile) {
    tmp15 = guild_id;
  }
  const tmp6ResultResult = channelId(tmp3[18])(id1, tmp15);
  closure_15 = tmp6ResultResult;
  const items4 = [];
  const tmp6Result = channelId(tmp3[18]);
  const tmp6Result10 = channelId(tmp3[19]);
  items4[HermesBuiltin.arraySpread(prop, 0)] = channelId(tmp3[20]).USER_PROFILE_ACTION_SHEET;
  analyticsLocations = tmp6Result10(items4).analyticsLocations;
  const arraySpreadResult = HermesBuiltin.arraySpread(prop, 0);
  const bottomSheetRef = require("useBottomSheetRef").useBottomSheetRef();
  bottomSheetClose = bottomSheetRef.bottomSheetClose;
  const ref = onClose.useRef(null);
  const tmp2Result12 = require("useBottomSheetRef");
  sharedValue2 = require("../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const items5 = [sharedValue2];
  const memo = onClose.useMemo(() => {
    closure_0 = sharedValue2;
    return (animatedRef, sharedValue, lockableScrollableContentOffsetY) => {
      const scrollEventsHandlersDefault = c0(localUser[15]).useScrollEventsHandlersDefault(
        animatedRef,
        sharedValue,
        lockableScrollableContentOffsetY,
      );
      const obj = c0(localUser[15]);
      const animatedScrollableState = c0(localUser[15]).useBottomSheetInternal().animatedScrollableState;
      const handleOnScroll = scrollEventsHandlersDefault.handleOnScroll;
      const LOCKED = c0(localUser[15]).SCROLLABLE_STATE.LOCKED;
      items = [createUserProfileAnalyticsContext, handleOnScroll, closure_0, animatedScrollableState, LOCKED];
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      [tmp2, tmp3, tmp4, tmp5, tmp6] = items;
      class UserProfileActionSheetTsx4 {
        constructor(arg0, arg1) {
          if (closure_0 != null) {
            tmp2 = sharedValue;
            tmpResult = tmp(animatedRef, sharedValue);
          }
          tmp4 = closure_1;
          num = 0;
          if (closure_2.get() !== closure_3) {
            num = animatedRef.contentOffset.y;
          }
          result = closure_1.set(num);
          return;
        }
      }
      const items1 = [tmp3, tmp4, tmp5, tmp6];
      UserProfileActionSheetTsx4.__closure = items1;
      UserProfileActionSheetTsx4.__workletHash = 16003464964760;
      UserProfileActionSheetTsx4.__initData = tmp2;
      const items2 = [handleOnScroll, animatedScrollableState, LOCKED];
      const obj3 = {};
      const callback = onClose.useCallback(UserProfileActionSheetTsx4, items2);
      const merged = Object.assign(scrollEventsHandlersDefault);
      obj3.handleOnScroll = callback;
      return obj3;
    };
  }, items5);
  const tmp2Result13 = require("../../../../_runtime/metro/01662__.js");
  const items6 = [closure_27, sharedValue2];
  _require = undefined;
  [tmp23, tmp24] = items6;
  class UserProfileActionSheetTsx5 {
    constructor() {
      obj = closure_0;
      if (closure_0.get() <= 0) {
        obj1 = { translateY: null };
        obj1.translateY = obj.get();
        items = [];
        items[0] = obj1;
        items1 = items;
      } else {
        items1 = [];
      }
      return { transform: items1 };
    }
  }
  const items7 = [tmp24];
  UserProfileActionSheetTsx5.__closure = items7;
  UserProfileActionSheetTsx5.__workletHash = 4107598224583;
  UserProfileActionSheetTsx5.__initData = tmp23;
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(UserProfileActionSheetTsx5);
  const tmp26 = navigationReplace(onClose.useState(false), 2);
  first = tmp26[0];
  closure_20 = tmp26[1];
  const tmp28 = navigationReplace(onClose.useState(0), 2);
  first1 = tmp28[0];
  closure_22 = tmp28[1];
  let callback = obj8.useCallback((nativeEvent) => {
    closure_22(Math.floor(nativeEvent.nativeEvent.layout.width));
  }, []);
  const ProfileVisibility = tmp2(tmp3[22]).ProfileVisibility;
  const setting = ProfileVisibility.useSetting();
  const tmp2Result14 = require("../../../../_runtime/metro/01662__.js");
  const items8 = [top];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(items8, () => top.getPendingChanges());
  avatarDecoration = undefined;
  ({ pendingThemeColors, pendingAvatarDecoration, pendingProfileEffect, pendingProfileFrame } = stateFromStoresObject);
  if (collectibleProfileOverrides != null) {
    avatarDecoration = collectibleProfileOverrides.avatarDecoration;
  }
  if (avatarDecoration == null) {
    avatarDecoration = pendingAvatarDecoration;
  }
  profileEffect1 = undefined;
  if (collectibleProfileOverrides != null) {
    profileEffect1 = collectibleProfileOverrides.profileEffect;
  }
  if (profileEffect1 == null) {
    profileEffect1 = pendingProfileEffect;
  }
  profileFrame1 = undefined;
  if (collectibleProfileOverrides != null) {
    profileFrame1 = collectibleProfileOverrides.profileFrame;
  }
  if (profileFrame1 == null) {
    profileFrame1 = pendingProfileFrame;
  }
  const tmp2Result15 = require("initialize");
  createUserProfileAnalyticsContext = require("UserProfileAnalyticsContext").useCreateUserProfileAnalyticsContext({
    layout: "ACTION_SHEET",
    sourceSessionId: sessionId,
    userId,
    guildId: guild_id,
    channelId,
    messageId,
    roleId,
    showGuildProfile,
  });
  if (isPreviewingChanges) {
    if (undefined !== profileFrame1) {
      let skuId1;
      if (profileFrame1 != null) {
        skuId1 = profileFrame1.skuId;
      }
      let skuId = skuId1;
    }
    const isScreenLandscape = tmp2(tmp3[24]).useIsScreenLandscape();
    let tmp40;
    const tmp2Result17 = tmp2(tmp3[24]);
    if (!isScreenLandscape) {
      tmp40 = skuId;
    }
    const tmp6Result2Result = tmp6(tmp3[25])(tmp40);
    closure_27 = tmp6Result2Result;
    let tmp43;
    const tmp6Result11 = tmp6(tmp3[25]);
    if (!isScreenLandscape) {
      tmp43 = skuId;
    }
    const obj5 = { skuId: tmp43, openedAt, context: createUserProfileAnalyticsContext, analyticsLocations };
    tmp6(tmp3[26])(obj5);
    const tmp6Result12 = tmp6(tmp3[26]);
    const isShopThisLookMobileEnabled = tmp2(tmp3[27]).useIsShopThisLookMobileEnabled("UserProfileActionSheet");
    let tmp47;
    const tmp2Result18 = tmp2(tmp3[27]);
    if (showGuildProfile) {
      tmp47 = guild_id;
    }
    tmp6(tmp3[28])(userId, tmp47, isShopThisLookMobileEnabled);
    const items9 = [tmp6Result2Result, sharedValue, top, sharedValue1, first1];
    const memo1 = obj8.useMemo(() => {
      let tmp2 = null;
      if (null != closure_27) {
        const obj = { animatedPosition: sharedValue, safeAreaTop: top, animatedIndex: sharedValue1, children: null };
        const obj2 = {
          frame: tmp,
          frameOrder: ProfileFrameLayerOrder.ProfileFrameLayerOrder.BACK,
          profileThemeType: UserProfileThemeTypes.ACTION_SHEET,
          containerWidth: first1,
        };
        obj.children = closure_2_16(ProfileFrameDefault, obj2);
        tmp2 = closure_2_16(ActionSheetAlignedView, obj);
      }
      return tmp2;
    }, items9);
    if (isPreviewingChanges) {
      if (undefined !== profileEffect1) {
        let skuId3;
        if (profileEffect1 != null) {
          skuId3 = profileEffect1.skuId;
        }
        let skuId2 = skuId3;
      }
      const tmp51Result = tmp51(skuId2);
      const obj6 = { user: obj4, displayProfile: tmp6ResultResult, pendingThemeColors: null };
      let tmp55;
      if (isPreviewingChanges) {
        tmp55 = pendingThemeColors;
      }
      obj6.pendingThemeColors = tmp55;
      const tmp6Result14 = tmp6(tmp3[32]);
      ({ theme, primaryColor, secondaryColor } = tmp6(tmp3[32])(obj6));
      const tmp6Result5Result = tmp6(tmp3[32])(obj6);
      const size = tmp6(tmp3[34])();
      width = size.width;
      const diff = size.height - tmp2(tmp3[35]).NAV_BAR_HEIGHT_MULTILINE - top;
      const items10 = [isPreviewingChanges, tmp6Result2Result, width];
      let tmp78Result = null != tmp6Result2Result;
      const memo2 = obj8.useMemo(() => {
        if (isPreviewingChanges) {
          if (null != closure_27) {
            const _Math = Math;
            const bound = Math.min(width, ACTION_SHEET_MAX_WIDTH);
            return scaleProfileFrameDefault(tmp, bound).overflowTop;
          }
        }
        return 0;
      }, items10);
      if (!tmp78Result) {
        tmp78Result = isPreviewingChanges;
      }
      const tmp58 = tmp6(tmp3[33])(closure_15);
      const tmp62 = tmp6(tmp3[37])();
      const token = tmp2(tmp3[38]).useToken(tmp6(tmp3[39]).colors.INTERACTIVE_TEXT_HOVER, theme);
      const obj7 = {
        userId,
        user: obj4,
        channelId,
        guildId: guild_id,
        displayProfile: tmp6ResultResult,
        guildMember: stateFromStores2,
      };
      const tmp64 = tmp6(tmp3[40])(obj7);
      closure_29 = tmp64;
      const items11 = [obj4, channelId];
      const items12 = [stateFromStores, userId];
      const memo3 = obj8.useMemo(() => {
        let result = null != obj4;
        if (result) {
          result = ApplicationPresenceUtils.shouldDisableUserPresenceInChannel(tmp, channelId);
        }
        return result;
      }, items11);
      const effect = obj8.useEffect(() => {
        if (null == stateFromStores) {
          const user = UserActionCreators.getUser(c0);
        }
      }, items12);
      const items13 = [obj4, guild_id, channelId];
      const effect1 = obj8.useEffect(() => {
        let tmp = null == obj4;
        if (!tmp) {
          let isNonUserBotResult = obj4.isNonUserBot();
          if (isNonUserBotResult) {
            isNonUserBotResult = !isChangelogUserDefault(obj4.id);
          }
          tmp = isNonUserBotResult;
        }
        if (!tmp) {
          const obj2 = {
            type: "action_sheet",
            withMutualGuilds: true,
            withMutualFriends: true,
            guildId: guild_id,
            channelId: null,
          };
          const avatarURL = obj4.getAvatarURL(guild_id, 80);
          obj2.channelId = channelId;
          maybeFetchUserProfileDefault(obj4.id, avatarURL, obj2);
        }
      }, items13);
      const items14 = [tmp64, tmp6ResultResult, guild_id, first, stateFromStores2];
      const effect2 = obj8.useEffect(() => {
        let tmp = first;
        if (!first) {
          tmp = null == closure_15;
        }
        if (!tmp) {
          let tmp6 = null == guild_id;
          if (!tmp6) {
            prop = undefined;
            if (stateFromStores2 != null) {
              prop = stateFromStores2.fullProfileLoadedTimestamp;
            }
            tmp6 = null != prop;
          }
          if (tmp6) {
            AnalyticsUtilsDefault.track(constants.OPEN_POPOUT, closure_29);
            closure_20(true);
          }
        }
      }, items14);
      let skuId4;
      if (avatarDecoration != null) {
        skuId4 = avatarDecoration.skuId;
      }
      const items15 = [skuId4, , ,];
      let skuId5;
      if (profileEffect1 != null) {
        skuId5 = profileEffect1.skuId;
      }
      items15[1] = skuId5;
      let skuId6;
      if (profileFrame1 != null) {
        skuId6 = profileFrame1.skuId;
      }
      items15[2] = skuId6;
      items15[3] = prop;
      const effect3 = obj8.useEffect(() => {
        if (atResult === AnalyticsLocationDefault.COLLECTIBLES_SHOP_PROFILE_PREVIEW) {
          const obj = { type: "Collectibles Shop Details Modal Expanded", location_stack: prop, sku_id: null };
          let skuId;
          if (avatarDecoration != null) {
            skuId = avatarDecoration.skuId;
          }
          if (skuId == null) {
            let skuId1;
            if (profileEffect1 != null) {
              skuId1 = profileEffect1.skuId;
            }
            skuId = skuId1;
          }
          if (skuId == null) {
            let skuId2;
            if (profileFrame1 != null) {
              skuId2 = profileFrame1.skuId;
            }
            skuId = skuId2;
          }
          obj.sku_id = skuId;
          AnalyticsUtilsDefault.track(constants.OPEN_MODAL, obj);
          const tmp3Result = AnalyticsUtilsDefault;
        }
        atResult = prop.at(-1);
      }, items15);
      const items16 = [onClose];
      const effect4 = obj8.useEffect(
        () => () => {
          if (onClose != null) {
            tmp();
          }
        },
        items16,
      );
      const effect5 = obj8.useEffect(() => {
        function handleNavigationChange() {
          const currentRoute = rootNavigationRef.getCurrentRoute();
          isChatLockedOpen = c0(localUser[47]).getChatLayout().isChatLockedOpen;
          state = rootNavigationRef.getState();
          let tmp4 = !isChatLockedOpen;
          if (!isChatLockedOpen) {
            tmp4 = isChatLockedOpen;
          }
          if (tmp4) {
            tmp4 = channelId(localUser[48])(state, state);
          }
          if (!tmp4) {
            if (key !== key) {
              channelId(localUser[49]).hideAllActionSheets();
              const obj3 = channelId(localUser[49]);
            }
          }
          const obj2 = c0(localUser[47]);
        }
        rootNavigationRef = rootNavigationRef(isChatLockedOpen[46]).getRootNavigationRef();
        if (null != rootNavigationRef) {
          if (rootNavigationRef.isReady()) {
            let currentRoute = rootNavigationRef.getCurrentRoute();
            let key;
            if (currentRoute != null) {
              key = currentRoute.key;
            }
            isChatLockedOpen = rootNavigationRef(isChatLockedOpen[47]).getChatLayout().isChatLockedOpen;
            state = rootNavigationRef.getState();
            rootNavigationRef.addListener("state", handleNavigationChange);
            return () => rootNavigationRef.removeListener("state", handleNavigationChange);
          }
        }
      }, []);
      const tmp2Result19 = tmp2(tmp3[38]);
      navigation = tmp2(tmp3[50]).useNavigation();
      const items17 = [bottomSheetClose, renderPreviewActivity];
      if (null == obj4) {
        const obj9 = { value: analyticsLocations, children: null };
        const obj10 = {
          value: createUserProfileAnalyticsContext,
          openedAt,
          fetchStartedAt: null,
          fetchEndedAt: null,
          isLoaded: null,
          children: null,
        };
        let fetchStartedAt;
        if (tmp6ResultResult != null) {
          fetchStartedAt = tmp6ResultResult.fetchStartedAt;
        }
        obj10.fetchStartedAt = fetchStartedAt;
        let fetchEndedAt;
        if (tmp6ResultResult != null) {
          fetchEndedAt = tmp6ResultResult.fetchEndedAt;
        }
        obj10.fetchEndedAt = fetchEndedAt;
        let isLoaded;
        if (tmp6ResultResult != null) {
          isLoaded = tmp6ResultResult.isLoaded;
        }
        obj10.isLoaded = isLoaded;
        const obj11 = { children: null };
        const obj12 = { style: { marginTop: 42 }, Illustration: tmp2(tmp3[54]).NoResults, body: null };
        const intl2 = tmp2(tmp3[55]).intl;
        obj12.body = intl2.string(tmp2(tmp3[55]).t.eAn6z2);
        obj11.children = analyticsLocations(tmp2(tmp3[53]).EmptyState, obj12);
        obj10.children = analyticsLocations(tmp2(tmp3[52]).BottomSheet, obj11);
        obj9.children = analyticsLocations(tmp2(tmp3[23]).UserProfileAnalyticsProvider, obj10);
        return analyticsLocations(tmp2(tmp3[19]).AnalyticsLocationProvider, obj9);
      } else {
        let tmp77Result9 = obj4.bot && !obj4.isNonUserBot();
        const obj13 = { theme, primaryColor, secondaryColor, children: null };
        const obj14 = { value: analyticsLocations, children: null };
        const obj15 = {
          value: createUserProfileAnalyticsContext,
          openedAt,
          fetchStartedAt: null,
          fetchEndedAt: null,
          isLoaded: null,
          children: null,
        };
        let fetchStartedAt1;
        if (tmp6ResultResult != null) {
          fetchStartedAt1 = tmp6ResultResult.fetchStartedAt;
        }
        obj15.fetchStartedAt = fetchStartedAt1;
        let fetchEndedAt1;
        if (tmp6ResultResult != null) {
          fetchEndedAt1 = tmp6ResultResult.fetchEndedAt;
        }
        obj15.fetchEndedAt = fetchEndedAt1;
        let isLoaded1;
        if (tmp6ResultResult != null) {
          isLoaded1 = tmp6ResultResult.isLoaded;
        }
        obj15.isLoaded = isLoaded1;
        const obj16 = {
          ref: bottomSheetRef.bottomSheetRef,
          handleDisabled: true,
          scrollable: true,
          startExpanded: true,
          maxHeight: diff - memo2,
          contentStyles: tmp.noPadding,
          backdropChildren: memo1,
          animatedIndex: sharedValue1,
          children: null,
        };
        let tmp77Result = tmp78Result;
        if (tmp78Result) {
          const obj17 = { animatedPosition: sharedValue };
          tmp77Result = tmp77(avatarDecoration, obj17);
        }
        const items18 = [tmp77Result, , ,];
        const obj18 = { gradientHeight: diff, bannerHeight: tmp58 };
        items18[1] = analyticsLocations(tmp6(tmp3[57]), obj18);
        const obj19 = {
          scrollsToTop: false,
          style: tmp.container,
          contentContainerStyle: null,
          scrollEventsHandlersHook: null,
          ref: null,
          children: null,
        };
        let str2;
        if (isPreviewingChanges) {
          str2 = "none";
        }
        const obj20 = { pointerEvents: str2, flexGrow: null };
        let num;
        if (tmp77Result9) {
          num = 1;
        }
        obj20.flexGrow = num;
        obj19.contentContainerStyle = obj20;
        obj19.scrollEventsHandlersHook = memo;
        obj19.ref = ref;
        const obj21 = { style: tmp.profileContainer, onLayout: callback, children: null };
        const obj22 = { value: ref, children: null };
        const obj23 = {
          user: obj4,
          channel: stateFromStores1,
          guildId: null,
          displayProfile: null,
          disableCalls: null,
          disableMessage: null,
          navigationReplace: null,
          isVoiceContext: null,
          location: null,
          disableStatus: null,
          scrollViewRef: null,
          isPreviewingChanges: null,
          avatarDecorationOverride: null,
          navigateToShop: null,
          navigateToPremium: null,
          showUserProfileActionSheet: null,
          initialSection: null,
          scrollPosition: null,
          renderPreviewActivity: null,
        };
        let tmp85;
        if (showGuildProfile) {
          tmp85 = guild_id;
        }
        obj23.guildId = tmp85;
        obj23.displayProfile = tmp6ResultResult;
        obj23.disableCalls = disableCalls;
        obj23.disableMessage = disableMessage;
        obj23.navigationReplace = navigationReplace;
        obj23.isVoiceContext = isVoiceContext;
        obj23.location = _location;
        obj23.disableStatus = memo3;
        obj23.scrollViewRef = ref;
        obj23.isPreviewingChanges = isPreviewingChanges;
        let avatarDecoration1;
        if (collectibleProfileOverrides != null) {
          avatarDecoration1 = collectibleProfileOverrides.avatarDecoration;
        }
        obj23.avatarDecorationOverride = avatarDecoration1;
        obj23.navigateToShop = function navigateToShop() {
          return openUserSettings.openUserSettings({
            screen: constants2.COLLECTIBLES_SHOP,
            onClose: handleUserSettingsClose,
          });
        };
        obj23.navigateToPremium = function navigateToPremium() {
          return openUserSettings.openUserSettings({ screen: constants2.PREMIUM, onClose: handleUserSettingsClose });
        };
        obj23.showUserProfileActionSheet = function showUserProfileActionSheetWithParams() {
          const merged = Object.assign(createUserProfileAnalyticsContext);
          showUserProfileActionSheetDefault({
            navigationReplace,
            sourceAnalyticsLocations: analyticsLocations,
            localUser,
          });
        };
        obj23.initialSection = userId.initialSection;
        obj23.scrollPosition = sharedValue2;
        obj23.renderPreviewActivity = tmp75;
        if (obj4.isNonUserBot()) {
          const obj24 = {};
          let merged = Object.assign(obj23);
          let tmp77Result7 = tmp77(tmp6(tmp3[60]), obj24);
          const tmp6Result15 = tmp6(tmp3[60]);
        } else if (obj4.bot) {
          const obj25 = {};
          const merged1 = Object.assign(obj23);
          tmp77Result7 = tmp77(tmp6(tmp3[61]), obj25);
          const tmp6Result16 = tmp6(tmp3[61]);
        } else {
          const obj26 = {};
          const merged2 = Object.assign(obj23);
          tmp77Result7 = tmp77(tmp6(tmp3[62]), obj26);
          const tmp6Result17 = tmp6(tmp3[62]);
        }
        obj22.children = tmp77Result7;
        const items19 = [analyticsLocations(tmp6(tmp3[58]).Provider, obj22)];
        let tmp77Result8 = null != tmp51Result;
        if (tmp77Result8) {
          const obj27 = { style: null, pointerEvents: "none", children: null };
          const items20 = [tmp.profileEffect, ,];
          const obj28 = { height: diff };
          items20[1] = obj28;
          items20[2] = animatedStyle;
          obj27.style = items20;
          const obj29 = { skuId: tmp51Result.skuId, bannerAdjustment: 0 };
          obj27.children = tmp77(tmp6(tmp3[63]), obj29);
          tmp77Result8 = tmp77(tmp6(tmp3[16]).View, obj27);
        }
        const obj30 = { children: null };
        items19[1] = tmp77Result8;
        obj21.children = items19;
        obj30.children = bottomSheetClose(prop, obj21);
        const items21 = [analyticsLocations(prop, obj30)];
        if (tmp77Result9) {
          const obj31 = { user: obj4, guildId: null };
          if (guild_id == null) {
            guild_id = null;
          }
          obj31.guildId = guild_id;
          tmp77Result9 = tmp77(closure_20, obj31);
        }
        items21[1] = tmp77Result9;
        obj19.children = items21;
        items18[2] = bottomSheetClose(tmp2(tmp3[15]).BottomSheetScrollView, obj19);
        let tmp77Result10 = !tmp78Result;
        if (!tmp78Result) {
          const obj32 = { variant: "floating", tabStyle: null, onPress: null };
          const obj33 = { backgroundColor: token };
          obj32.tabStyle = obj33;
          obj32.onPress = bottomSheetClose;
          tmp77Result10 = tmp77(tmp2(tmp3[64]).ActionSheetHeaderBar, obj32);
        }
        items18[3] = tmp77Result10;
        obj16.children = items18;
        const items22 = [bottomSheetClose(tmp2(tmp3[52]).BottomSheet, obj16), ,];
        if (tmp78Result) {
          const obj34 = {
            animatedPosition: sharedValue,
            safeAreaTop: top,
            animatedIndex: sharedValue1,
            children: null,
          };
          let tmp77Result11 = null != tmp6Result2Result;
          if (tmp77Result11) {
            const obj35 = {
              frame: tmp6Result2Result,
              profileThemeType: stateFromStores.ACTION_SHEET,
              frameOrder: tmp2(tmp3[30]).ProfileFrameLayerOrder.FRONT,
              containerWidth: first1,
            };
            tmp77Result11 = tmp77(tmp6(tmp3[29]), obj35);
            const tmp6Result18 = tmp6(tmp3[29]);
          }
          const items23 = [tmp77Result11];
          const obj36 = { variant: "floating", tabStyle: null, onPress: null };
          const obj37 = { backgroundColor: token };
          obj36.tabStyle = obj37;
          obj36.onPress = bottomSheetClose;
          items23[1] = tmp77(tmp2(tmp3[64]).ActionSheetHeaderBar, obj36);
          obj34.children = items23;
          tmp78Result = tmp78(profileFrame1, obj34);
        }
        items22[1] = tmp78Result;
        if (!isPreviewingChanges) {
          items22[2] = isPreviewingChanges;
          obj15.children = items22;
          obj14.children = tmp78(tmp2(tmp3[23]).UserProfileAnalyticsProvider, obj15);
          obj13.children = tmp77(tmp2(tmp3[19]).AnalyticsLocationProvider, obj14);
          return tmp77(tmp2(tmp3[56]).ThemeContextProvider, obj13);
        } else {
          const obj38 = { theme: tmp62, primaryColor: null, secondaryColor: null, children: null };
          const intl = tmp2(tmp3[55]).intl;
          if (setting === tmp2(tmp3[66]).ProfileVisibility.FRIENDS_ONLY) {
            let mNZcD8 = tmp2(tmp3[55]).t.mNZcD8;
          } else {
            mNZcD8 = tmp2(tmp3[55]).t["wSnI/0"];
          }
          const obj39 = { text: intl.string(mNZcD8), isExpanded: true };
          obj38.children = tmp77(tmp2(tmp3[65]).ActionSheetBackdropToast, obj39);
          tmp77(tmp2(tmp3[56]).ThemeContextProvider, obj38);
        }
      }
      const tmp2Result20 = tmp2(tmp3[50]);
    }
    if (tmp6ResultResult != null) {
      const profileEffect = tmp6ResultResult.profileEffect;
      if (profileEffect != null) {
        skuId2 = profileEffect.skuId;
      }
    }
    const tmp6Result13 = tmp6(tmp3[28]);
  }
  if (tmp6ResultResult != null) {
    const profileFrame = tmp6ResultResult.profileFrame;
    if (profileFrame != null) {
      skuId = profileFrame.skuId;
    }
  }
});
