// discord_app/modules/stickers/native/StickerDetailActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import ToastActionCreatorsDefault from "../../toast/native/ToastActionCreators.tsx";
import StickersUtils from "../StickersUtils.tsx";
import GuildActionCreatorsDefault from "../../../actions/GuildActionCreators.tsx";
import JoinGuildRefusedError from "../../guild/JoinGuildRefusedError.tsx";
import Sheet_BottomSheet from "../../../design/components/Sheet/native/BottomSheet.native.tsx";
import openUserSettings from "../../user_settings/core/native/openUserSettings.tsx";
import StarOutlineIcon2 from "../../../design/components/Icon/native/redesign/generated/StarOutlineIcon.tsx";
import StarIcon from "../../../design/components/Icon/native/redesign/generated/StarIcon.tsx";
import StickersHooks from "../StickersHooks.tsx";
import StickersActionCreators from "../StickersActionCreators.tsx";
import openStickersPremiumUpsellAlertDefault from "premium/openStickersPremiumUpsellAlert.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import StickersStore from "../StickersStore.tsx";

require = fn;
function StandardStickerDetail(chatInputRef) {
  ({ sticker, channel } = chatInputRef);
  chatInputRef = chatInputRef.chatInputRef;
  let stateFromStores;
  let memo;
  const pack_id = sticker.pack_id;
  const tmp = closure_24();
  items = [StickersStore];
  stateFromStores = stateFromStores(pack_id[21]).useStateFromStores(items, () => StickersStore.getStickerPack(pack_id));
  let obj = stateFromStores(pack_id[21]);
  const items1 = [StickersStore];
  const stateFromStores1 = stateFromStores(pack_id[21]).useStateFromStores(items1, () =>
    StickersStore.isPremiumPack(pack_id),
  );
  let obj2 = stateFromStores(pack_id[21]);
  const fetchStickerPack = stateFromStores(pack_id[14]).useFetchStickerPack(pack_id);
  const diff = chatInputRef(pack_id[22])().width - 2 * closure_12;
  const rounded = Math.floor(Math.min(ACTION_SHEET_MAX_WIDTH, diff - closure_13) / (closure_14 + closure_13));
  const items2 = [channel.guild_id];
  memo = memo.useMemo(() => {
    if (null != stateFromStores.guild_id) {
      let DM_CHANNEL = constants.GUILD_CHANNEL;
    } else {
      DM_CHANNEL = constants.DM_CHANNEL;
    }
    return { page: DM_CHANNEL, section: constants2.STICKER_POPOUT };
  }, items2);
  const items3 = [memo, stateFromStores];
  const effect = memo.useEffect(() => {
    if (null != stateFromStores) {
      const obj2 = { location: memo, type: "Sticker Upsell Sheet", sticker_pack_id: tmp.id };
      AnalyticsUtilsDefault.track(constants3.OPEN_POPOUT, obj2);
    }
  }, items3);
  if (null == stateFromStores) {
    let tmp13Result = closure_21(closure_7, { size: "large" });
  } else {
    const intl2 = tmp2(tmp3[20]).intl;
    const format = intl2.format;
    const t = tmp2(tmp3[20]).t;
    if (stateFromStores1) {
      const obj4 = { stickerPackName: stateFromStores.name };
      let formatResult = format(t.auckXz, obj4);
    } else {
      const obj5 = { stickerPackName: stateFromStores.name };
      formatResult = format(t.OzB6e3, obj5);
    }
    const obj6 = { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", children: sticker.name };
    const items4 = [closure_21(tmp2(tmp3[24]).Text, obj6), , , ,];
    const obj7 = { style: tmp.description, variant: "body-sm/medium", children: formatResult };
    items4[1] = closure_21(tmp2(tmp3[24]).Text, obj7);
    const obj8 = { containerWidth: diff, stickers: null, rowSize: null };
    const stickers = stateFromStores.stickers;
    obj8.stickers = stickers.slice(0, rounded);
    obj8.rowSize = rounded;
    items4[2] = closure_21(tmp7(tmp3[25]), obj8);
    let tmp15Result = null;
    if (stateFromStores1) {
      const obj9 = { style: null };
      const obj10 = { height: tmp7(tmp3[13]).space.PX_16 };
      obj9.style = obj10;
      tmp15Result = closure_21(closure_6, obj9);
    }
    items4[3] = tmp15Result;
    let tmp15Result2 = stateFromStores1;
    if (stateFromStores1) {
      const obj11 = { variant: "secondary", text: null, onPress: null };
      const intl = tmp2(tmp3[20]).intl;
      obj11.text = intl.string(tmp2(tmp3[20]).t.GPy3Ar);
      obj11.onPress = function onPress() {
        const result = stateFromStores(pack_id[27]).hideStickerDetailActionSheet();
        if (null != stateFromStores) {
          if (_slicedToArray) {
            if (null != importDefault) {
              const result1 = stateFromStores(pack_id[28]).openStickerPickerToPackId(tmp6, dependencyMap);
              const tmpResult = stateFromStores(pack_id[28]);
            }
          }
        }
        const obj2 = { analyticsLocation: noop, analyticsPopoutType: null, stickerPack: null };
        const obj = stateFromStores(pack_id[27]);
        obj2.analyticsPopoutType = stateFromStores(pack_id[29]).AnalyticsPopoutType.STICKER_PACK_UPSELL;
        obj2.stickerPack = stateFromStores;
        chatInputRef(pack_id[29])(obj2);
        const tmp7 = chatInputRef(pack_id[29]);
      };
      tmp15Result2 = closure_21(tmp2(tmp3[26]).Button, obj11);
    }
    const obj12 = { children: null };
    items4[4] = tmp15Result2;
    obj12.children = items4;
    tmp13Result = closure_23(closure_22, obj12);
    const tmp7Result = tmp7(tmp3[25]);
  }
  return tmp13Result;
}
function UnavailableStickerDetail(arg0) {
  ({ renderableSticker, channel } = arg0);
  importDefault = undefined;
  let stickerAssetUrl;
  const tmp = closure_24();
  const currentUser = UserStore.getCurrentUser();
  items = [channel.guild_id];
  const result = require("PremiumUtils").canUseCustomStickersEverywhere(currentUser);
  importDefault = noop.useMemo(() => {
    if (null != channel.guild_id) {
      let DM_CHANNEL = constants.GUILD_CHANNEL;
    } else {
      DM_CHANNEL = constants.DM_CHANNEL;
    }
    return { page: DM_CHANNEL, section: constants2.STICKER_POPOUT };
  }, items);
  const DeveloperMode = channel(stickerAssetUrl[31]).DeveloperMode;
  let setting = DeveloperMode.useSetting();
  let obj = require("PremiumUtils");
  const tmp3 = importDefault;
  stickerAssetUrl = channel(stickerAssetUrl[32]).getStickerAssetUrl(renderableSticker);
  const items1 = [stickerAssetUrl];
  let obj3 = { style: tmp.guildEmojiTopContainer, children: null };
  const callback = noop.useCallback(() => {
    if (null != stickerAssetUrl) {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { stickerUrl: tmp };
      obj.openLazy(asyncRequireImpl(11225, dependencyMap.paths), "StickerOptionsActionSheet", obj2, "stack");
    }
  }, items1);
  const items2 = [closure_21(require("Sticker"), { sticker: renderableSticker, size: 48 }), ,];
  const obj4 = { style: tmp.guildEmojiDescription, children: null };
  const items3 = [
    closure_21(channel(stickerAssetUrl[24]).Text, {
      variant: "heading-sm/semibold",
      color: "mobile-text-heading-primary",
      children: renderableSticker.name,
    }),
  ];
  const obj6 = { style: tmp.description, variant: "body-sm/medium", children: null };
  const intl = channel(stickerAssetUrl[20]).intl;
  if (result) {
    let stringResult = intl.string(channel(tmp4[20]).t.vZaScH);
  } else {
    const obj7 = {
      openPremiumSettings() {
        ActionSheetActionCreatorsDefault.hideActionSheet();
        AnalyticsUtilsDefault.track(constants3.PREMIUM_PROMOTION_OPENED, {
          location_page: analyticsLocation.page,
          location_section: analyticsLocation.section,
        });
        const obj3 = { location_page: analyticsLocation.page, location_section: analyticsLocation.section };
        openUserSettings.openUserSettings({ screen: constants5.PREMIUM, params: { analyticsLocation } });
      },
    };
    stringResult = intl.format(channel(tmp4[20]).t.hGWuxU, obj7);
  }
  obj6.children = stringResult;
  items3[1] = closure_21(channel(stickerAssetUrl[24]).Text, obj6);
  obj4.children = items3;
  items2[1] = closure_23(closure_6, obj4);
  if (setting) {
    setting = null != stickerAssetUrl;
  }
  if (setting) {
    const obj8 = { accessibilityLabel: null, style: null, onPress: null, children: null };
    const intl2 = channel(tmp4[20]).intl;
    obj8.accessibilityLabel = intl2.string(channel(tmp4[20]).t.PdRCRg);
    obj8.style = tmp.moreMenuIcon;
    obj8.onPress = callback;
    const obj9 = { color: tmp3(tmp4[13]).colors.INTERACTIVE_TEXT_DEFAULT };
    obj8.children = closure_21(channel(tmp4[41]).MoreHorizontalIcon, obj9);
    setting = closure_21(closure_8, obj8);
  }
  items2[2] = setting;
  obj3.children = items2;
  return closure_23(closure_6, obj3);
}
get_ActivityIndicator = fn(17);
({ View: closure_6, ActivityIndicator: metroImportDefault, Pressable: closure_8 } = get_ActivityIndicator);
const StickerPickerConstants = fn(11082);
({ PADDING_HORIZONTAL: closure_12, MIN_MARGIN: map1, STICKER_SIZE: closure_14 } = StickerPickerConstants);
const Constants = fn(1071);
({
  AnalyticsPages: closure_15,
  AnalyticsSections: closure_16,
  AnalyticEvents: closure_17,
  GuildFeatures: closure_18,
  UserSettingsSections: closure_19,
} = Constants);
const ACTION_SHEET_MAX_WIDTH = fn(7653).ACTION_SHEET_MAX_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_21, Fragment: closure_22, jsxs: closure_23 } = jsxProd);
const createStyles = fn(5242);
const PlatformUtils = fn(1381);
let num = 0;
if (PlatformUtils.isAndroid()) {
  num = 16;
}
let obj = {
  content: { padding: 16, paddingBottom: num },
  description: { lineHeight: 18, marginTop: 4 },
  guildEmojiTopContainer: { flexDirection: "row", alignItems: "center" },
  buttonContainer: { marginTop: nativeDefault.space.PX_12 },
  guildEmojiDescription: { paddingLeft: 16, flex: 1 },
  divider: null,
  moreMenuIcon: null,
  favoriteContainer: null,
  starIcon: null,
  starIconSelected: null,
  starIconUnselected: null,
};
let obj4 = { marginTop: nativeDefault.space.PX_12 };
obj.divider = {
  marginLeft: 0,
  marginTop: nativeDefault.space.PX_16,
  marginBottom: nativeDefault.space.PX_16,
  backgroundColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj.moreMenuIcon = { height: 32, width: 32, justifyContent: "center", alignItems: "center" };
let obj5 = {
  marginLeft: 0,
  marginTop: nativeDefault.space.PX_16,
  marginBottom: nativeDefault.space.PX_16,
  backgroundColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj.favoriteContainer = { paddingTop: nativeDefault.space.PX_4 };
obj.starIcon = { height: 32, width: 32 };
let obj6 = { paddingTop: nativeDefault.space.PX_4 };
obj.starIconSelected = { tintColor: nativeDefault.colors.ICON_FEEDBACK_WARNING };
let obj7 = { tintColor: nativeDefault.colors.ICON_FEEDBACK_WARNING };
obj.starIconUnselected = { tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
let closure_24 = createStyles.createStyles(obj);
function GuildStickerDetail(sticker) {
  sticker = sticker.sticker;
  const channel = sticker.channel;
  let first1;
  noop = undefined;
  let stickerAssetUrl;
  let analyticsLocation;
  let obj6;
  let ref;
  const tmp2 = closure_24();
  const tmp4 = first1(noop.useState(null), 2);
  let guild = tmp4[0];
  closure_3 = tmp4[1];
  items = [ref];
  const stateFromStores = sticker(guild[21]).useStateFromStores(items, () => GuildStore.getGuild(sticker.guild_id));
  let tmp37Result4 = null != stateFromStores;
  let hasItem = null == stateFromStores;
  if (!hasItem) {
    const features = stateFromStores.features;
    hasItem = features.has(constants4.DISCOVERABLE);
  }
  const tmp3Result = first1(noop.useState(!hasItem), 2);
  first1 = tmp3Result[0];
  noop = tmp3Result[1];
  const currentUser = UserStore.getCurrentUser();
  let obj2 = sticker(guild[21]);
  let result = channel(guild[30]).canUseCustomStickersEverywhere(currentUser);
  const DeveloperMode = tmp6(tmp7[31]).DeveloperMode;
  let setting = DeveloperMode.useSetting();
  let id = sticker.id;
  closure_129_0 = id;
  let tmpResult = closure_24();
  closure_129_1 = tmpResult;
  let obj3 = channel(guild[30]);
  const favoriteStickerIds = sticker(guild[14]).useFavoriteStickerIds();
  const hasItem1 = favoriteStickerIds.includes(id);
  closure_129_2 = hasItem1;
  const items1 = [tmpResult];
  const callback = obj.useCallback((arg0) => {
    const obj = {};
    const merged = Object.assign(channel.starIcon);
    if (arg0) {
      const merged1 = Object.assign(channel.starIconSelected);
      let style = obj;
    } else {
      const merged2 = Object.assign(channel.starIconUnselected);
      style = obj;
    }
    if (arg0) {
      let StarOutlineIcon = StarIcon.StarIcon;
    } else {
      StarOutlineIcon = StarOutlineIcon2.StarOutlineIcon;
    }
    return nativeID2(StarOutlineIcon, { style });
  }, items1);
  const items2 = [hasItem1, id];
  const callback1 = obj.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    const obj2 = StickersActionCreators;
    if (first) {
      obj2.unfavoriteSticker(sticker);
      const obj3 = { text: null, icon: null };
      const intl2 = util.intl;
      obj3.text = intl2.string(util.t.in1rga);
      obj3.icon = StarOutlineIcon2.StarOutlineIcon;
      ToastActionCreatorsDefault.open("STICKER_UNFAVORITED", obj3);
      const tmpResult = ToastActionCreatorsDefault;
    } else {
      obj2.favoriteSticker(sticker);
      const obj4 = { text: null, icon: null, iconColor: null };
      const intl = util.intl;
      obj4.text = intl.string(util.t.mE2e8A);
      obj4.icon = StarIcon.StarIcon;
      obj4.iconColor = nativeDefault.colors.ICON_FEEDBACK_WARNING;
      ToastActionCreatorsDefault.open("STICKER_FAVORITED", obj4);
      const tmpResult2 = ToastActionCreatorsDefault;
    }
  }, items2);
  const tmp6Result = sticker(guild[14]);
  stickerAssetUrl = sticker(guild[32]).getStickerAssetUrl(sticker);
  const items3 = [stickerAssetUrl];
  const items4 = [channel.guild_id];
  const callback2 = obj.useCallback(() => {
    if (null != stickerAssetUrl) {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { stickerUrl: tmp };
      obj.openLazy(asyncRequireImpl(11225, dependencyMap.paths), "StickerOptionsActionSheet", obj2, "stack");
    }
  }, items3);
  analyticsLocation = obj.useMemo(() => {
    if (null != channel.guild_id) {
      let DM_CHANNEL = constants.GUILD_CHANNEL;
    } else {
      DM_CHANNEL = constants.DM_CHANNEL;
    }
    return { page: DM_CHANNEL, section: constants2.STICKER_POPOUT };
  }, items4);
  const tmp6Result3 = sticker(guild[32]);
  let obj4 = { guild_id: channel.getGuildId() };
  let merged = Object.assign(sticker(guild[35]).collectChannelAnalyticsMetadata(channel));
  const items5 = [sticker.id, first1];
  const effect = obj.useEffect(() => {
    closure_0 = async function _fetchDiscoverableGuild() {
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          v3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              closure_128_0 = undefined;
              c2 = 1;
              v3 = 1;
              const obj4 = { value: channel(guild[38])(tmp2.id), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else if (arg0 === 2) {
            v3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            v3(closure_128_0);
            closure_1_5(true);
            v3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp16) {
          v3 = tmp;
          throw tmp16;
        }
      }
    };
    if (!first1) {
      (function fetchDiscoverableGuild() {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
  }, items5);
  const tmp26 = sticker.guild_id === channel.getGuildId();
  let intl = tmp6(tmp7[20]).intl;
  if (result) {
    const string2 = intl.string;
    let fZ0DiG = tmp6(tmp7[20]).t;
    if (!tmp37Result4) {
      if (tmp27) {
        let string2Result = string2(fZ0DiG.yHmoR9);
      } else {
        string2Result = string2(fZ0DiG.vZaScH);
      }
    }
    if (tmp26) {
      fZ0DiG = fZ0DiG.fZ0DiG;
      let string2Result1 = string2(fZ0DiG);
    } else {
      string2Result1 = string2(fZ0DiG["1f6D9m"]);
    }
  } else {
    if (tmp37Result4) {
      const string = intl.string;
      const t = tmp6(tmp7[20]).t;
      if (tmp26) {
        let stringResult = string(t.jNphpt);
        let flag = true;
        let str = "Custom Sticker Popout (Upsell)";
        let flag2 = true;
      } else {
        stringResult = string(t.lyD5ZW);
        flag = true;
        str = "Custom Sticker Popout (Upsell)";
        flag2 = true;
      }
    } else if (tmp27) {
      stringResult = intl.string(tmp6(tmp7[20]).t.IuXYch);
      flag = true;
      str = "Custom Sticker Popout (Upsell)";
      flag2 = true;
    } else {
      const obj5 = {
        openPremiumSettings() {
          ActionSheetActionCreatorsDefault.hideActionSheet();
          AnalyticsUtilsDefault.track(constants3.PREMIUM_PROMOTION_OPENED, {
            location_page: analyticsLocation.page,
            location_section: analyticsLocation.section,
          });
          const obj3 = { location_page: analyticsLocation.page, location_section: analyticsLocation.section };
          openUserSettings.openUserSettings({ screen: constants5.PREMIUM, params: { analyticsLocation } });
        },
      };
      stringResult = intl.format(tmp6(tmp7[20]).t.hGWuxU, obj5);
      flag = false;
      str = "Custom Sticker Popout (Soft Upsell)";
      flag2 = false;
    }
    let tmp33 = !flag2;
    if (!flag2) {
      tmp33 = !tmp37Result4;
    }
    if (tmp33) {
      tmp33 = tmp27;
    }
    obj6 = { popoutAnalyticsConfig: obj.useRef(obj4).current, popoutType: str };
    ref = obj.useRef(obj6);
    const effect1 = obj.useEffect(() => {
      closure_9.current = obj6;
    });
    const items6 = [first1];
    const effect2 = obj.useEffect(() => {
      const popoutAnalyticsConfig = ref.current.popoutAnalyticsConfig;
      if (first1) {
        const obj2 = { type: tmp };
        const merged = Object.assign(popoutAnalyticsConfig);
        AnalyticsUtilsDefault.track(constants3.OPEN_POPOUT, obj2);
      }
    }, items6);
    let tmp37Result5 = null;
    if (first1) {
      const obj7 = { style: tmp2.guildEmojiTopContainer, children: null };
      const obj8 = { sticker, size: 48 };
      const items7 = [closure_21(tmp15(tmp7[40]), obj8), ,];
      const obj9 = { style: tmp2.guildEmojiDescription, children: null };
      const obj10 = { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", children: sticker.name };
      const items8 = [closure_21(tmp6(tmp7[24]).Text, obj10)];
      const obj11 = { style: tmp2.description, variant: "body-sm/medium", children: stringResult };
      items8[1] = closure_21(tmp6(tmp7[24]).Text, obj11);
      obj9.children = items8;
      items7[1] = closure_23(stickerAssetUrl, obj9);
      if (setting) {
        setting = null != stickerAssetUrl;
      }
      if (setting) {
        const obj12 = { accessibilityLabel: null, style: null, onPress: null, children: null };
        let intl2 = tmp6(tmp7[20]).intl;
        obj12.accessibilityLabel = intl2.string(tmp6(tmp7[20]).t.PdRCRg);
        obj12.style = tmp2.moreMenuIcon;
        obj12.onPress = callback2;
        const obj13 = { color: tmp15(tmp7[13]).colors.INTERACTIVE_TEXT_DEFAULT };
        obj12.children = closure_21(tmp6(tmp7[41]).MoreHorizontalIcon, obj13);
        setting = closure_21(obj6, obj12);
      }
      items7[2] = setting;
      obj7.children = items7;
      const items9 = [closure_23(stickerAssetUrl, obj7), , , ,];
      if (flag) {
        const obj14 = { style: tmp2.buttonContainer, children: null };
        const obj15 = { text: null, onPress: null };
        const intl3 = tmp6(tmp7[20]).intl;
        obj15.text = intl3.string(tmp6(tmp7[20]).t["gl/XHJ"]);
        obj15.onPress = function onPress() {
          return openStickersPremiumUpsellAlertDefault(closure_7);
        };
        const items10 = [closure_21(tmp15(tmp7[42]), obj15)];
        const obj16 = { style: null };
        const obj17 = { height: tmp15(tmp7[13]).space.PX_16 };
        obj16.style = obj17;
        items10[1] = closure_21(tmp39, obj16);
        obj14.children = items10;
        flag = closure_23(tmp39, obj14);
        const tmp15Result = tmp15(tmp7[42]);
      }
      items9[1] = flag;
      let tmp37Result = tmp33;
      if (tmp33) {
        const obj18 = { style: tmp2.buttonContainer, children: null };
        const obj19 = { text: null, onPress: null };
        const intl4 = tmp6(tmp7[20]).intl;
        obj19.text = intl4.string(tmp6(tmp7[20]).t.riu2R5);
        obj19.onPress = function onPress() {
          if (null != first) {
            const id = first.id;
            const joinGuildResult = GuildActionCreatorsDefault.joinGuild(id);
            GuildActionCreatorsDefault.joinGuild(id)
              .then(() => {
                const result = channel(first[36]).transitionToGuildSync(id);
              })
              .catch(JoinGuildRefusedError.ignoreJoinGuildRefused);
            const nextPromise = GuildActionCreatorsDefault.joinGuild(id).then(() => {
              const result = channel(first[36]).transitionToGuildSync(id);
            });
          }
        };
        const items11 = [closure_21(tmp6(tmp7[26]).Button, obj19)];
        const obj20 = { style: null };
        const obj21 = { height: tmp15(tmp7[13]).space.PX_16 };
        obj20.style = obj21;
        items11[1] = closure_21(tmp39, obj20);
        obj18.children = items11;
        tmp37Result = closure_23(tmp39, obj18);
      }
      items9[2] = tmp37Result;
      if (!(null != stateFromStores || null != guild)) {
        items9[3] = tmp44;
        if (tmp37Result4) {
          const obj22 = { style: tmp2.divider };
          const items12 = [closure_21(tmp6(tmp7[44]).FormDivider, obj22)];
          const obj23 = { style: tmp2.favoriteContainer, children: null };
          const intl6 = tmp6(tmp7[20]).intl;
          const string4 = intl6.string;
          const t2 = tmp6(tmp7[20]).t;
          if (hasItem1) {
            let string4Result = string4(t2.XhzKyF);
          } else {
            string4Result = string4(t2.kWmiPW);
          }
          const obj24 = { text: string4Result, variant: null, size: "md", onPress: null };
          let str3 = "primary";
          if (hasItem1) {
            str3 = "tertiary";
          }
          const obj25 = { children: null };
          obj24.variant = str3;
          obj24.onPress = callback1;
          obj23.children = closure_21(tmp6(tmp7[26]).Button, obj24);
          items12[1] = closure_21(tmp39, obj23);
          obj25.children = items12;
          tmp37Result4 = closure_23(closure_22, obj25);
        }
        const obj26 = { children: null };
        items9[4] = tmp37Result4;
        obj26.children = items9;
        tmp37Result5 = closure_23(closure_22, obj26);
      } else {
        const obj27 = { style: tmp2.divider };
        const items13 = [closure_21(tmp6(tmp7[44]).FormDivider, obj27)];
        if (guild == null) {
          guild = stateFromStores;
        }
        let obj28 = { guild, showingJoinGuildCta: tmp33, hasJoinedGuild: tmp37Result4, title: null };
        const intl5 = tmp6(tmp7[20]).intl;
        const string3 = intl5.string;
        let t1 = tmp6(tmp7[20]).t;
        if (tmp37Result4) {
          let string3Result = string3(t1.kx6pEG);
        } else {
          string3Result = string3(t1.pDE7Gb);
        }
        t1 = { children: null };
        obj28.title = string3Result;
        obj28 = closure_21(tmp15(tmp7[45]), obj28);
        items13[1] = obj28;
        t1.children = items13;
        closure_23(closure_22, t1);
        const tmp15Result2 = tmp15(tmp7[45]);
      }
    }
    return tmp37Result5;
  }
  const tmp6Result4 = sticker(guild[35]);
}
let obj8 = { tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
const size = fn(2);
let result = size.fileFinishedImporting("modules/stickers/native/StickerDetailActionSheet.tsx");

export default noop.memo(function StickerDetailActionSheet(chatInputRef) {
  ({ renderableSticker, channel } = chatInputRef);
  const tmp = closure_24();
  const tmp4 = _slicedToArray(StickersHooks.useStickerForRenderableSticker(renderableSticker, true), 2);
  const first = tmp4[0];
  let tmp6Result2 = nativeID2(metroImportDefault, { size: "large" });
  if (null == first) {
    if (tmp4[1]) {
      const obj2 = { renderableSticker, channel };
      let tmp6Result = nativeID2(UnavailableStickerDetail, obj2);
    }
    const obj3 = { startExpanded: true, children: null };
    const obj4 = { style: tmp.content, children: tmp6Result };
    obj3.children = nativeID2(timestampProducer, obj4);
    return nativeID2(Sheet_BottomSheet.BottomSheet, obj3);
  }
  tmp6Result = tmp6Result2;
  if (null != first) {
    if (tmp2Result.isStandardSticker(first)) {
      const obj5 = { sticker: first, channel, chatInputRef: chatInputRef.chatInputRef };
      tmp6Result2 = nativeID2(StandardStickerDetail, obj5);
    } else {
      if (tmp2Result2.isGuildSticker(first)) {
        const obj6 = { sticker: first, channel };
        tmp6Result2 = nativeID2(GuildStickerDetail, obj6);
      }
      tmp2Result2 = StickersUtils;
    }
    tmp6Result = tmp6Result2;
    tmp2Result = StickersUtils;
  }
});
