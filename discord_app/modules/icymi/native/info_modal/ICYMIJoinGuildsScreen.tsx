// discord_app/modules/icymi/native/info_modal/ICYMIJoinGuildsScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import _modDef1660 from "../../../../../_runtime/metro/01660__.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import GuildIcon from "../../../guild/native/GuildIcon.tsx";
import FastestListDefault from "../../../fastest_list/FastestList.android.tsx";
import ClipViewDefault from "../../../../design/components/Icon/native/ClipView.tsx";
import ICYMIActionCreatorsDefault from "../../ICYMIActionCreators.tsx";
import ServerIcon from "../../../../design/components/Icon/native/redesign/generated/ServerIcon.tsx";
import ICYMIAnalytics2 from "../../ICYMIAnalytics.tsx";
import ICYMIInfoModalTypes from "ICYMIInfoModalTypes.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import ICYMIPopularGuildsStore from "../../ICYMIPopularGuildsStore.tsx";

const GuildIconDefault = GuildIcon;

require = fn;
function SelectedServerIcon(guild) {
  guild = guild.guild;
  const tmp = closure_15();
  items = [tmp.selectedServerIcon, ,];
  let noServerContainer = null == guild;
  if (noServerContainer) {
    noServerContainer = tmp.noServerContainer;
  }
  items[1] = noServerContainer;
  const obj = { style: items, children: null };
  items[2] = null == guild && guild.index >= 3 && tmp.noServerExtraContainer;
  if (null != guild) {
    const obj2 = { style: tmp.guildIconBorder, guild, size: GuildIcon.GuildIconSizes.LARGE };
    let tmp3Result = application_id(GuildIconDefault, obj2);
  } else {
    tmp3Result = null;
    if (tmp2) {
      const obj3 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
      tmp3Result = application_id(ServerIcon.ServerIcon, obj3);
    }
  }
  obj.children = tmp3Result;
  return application_id(timestampProducer, obj);
}
function SelectedServersRow(selectedGuilds) {
  selectedGuilds = selectedGuilds.selectedGuilds;
  _require = selectedGuilds;
  items = [selectedGuilds];
  const callback = noop.useCallback((arg0, index) => {
    let tmp3;
    if (index < _undefined.length) {
      tmp3 = _undefined[index];
    }
    return application_id(SelectedServerIcon, { guild: tmp3, index });
  }, items);
  [first, dependencyMap] = noop.useState(selectedGuilds.length);
  const ref = noop.useRef(null);
  const items1 = [first, selectedGuilds.length];
  const effect = noop.useEffect(() => {
    if (c1 < _undefined.length) {
      const current = _undefined3.current;
      if (current != null) {
        const obj = { animated: true, section: 0, item: _undefined.length };
        current.scrollToLocation(obj);
      }
      _undefined2(_undefined.length);
    } else if (tmp !== _undefined.length) {
      _undefined2(_undefined.length);
    }
  }, items1);
  const tmp = closure_15();
  const items2 = [
    closure_17,
    require("timing/timing").withTiming,
    selectedGuilds.length,
    50,
    nativeDefault.space.PX_24,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items2;
  class ICYMIJoinGuildsScreenTsx1 {
    constructor() {
      tmp = closure_0;
      tmp2 = closure_1;
      num = 0;
      if (closure_1 > 0) {
        num = 1;
      }
      obj = { opacity: tmp(num), height: null, marginTop: null };
      num2 = 0;
      if (tmp2 > 0) {
        num2 = closure_2;
      }
      obj.height = tmp(num2);
      num3 = 0;
      if (tmp2 > 0) {
        num3 = closure_3;
      }
      obj.marginTop = tmp(num3);
      return obj;
    }
  }
  const items3 = [tmp10, tmp11, tmp12, tmp13];
  ICYMIJoinGuildsScreenTsx1.__closure = items3;
  ICYMIJoinGuildsScreenTsx1.__workletHash = 12011698191145;
  ICYMIJoinGuildsScreenTsx1.__initData = tmp9;
  const animatedStyle = require("../../../../../_runtime/metro/01660__.js").useAnimatedStyle(ICYMIJoinGuildsScreenTsx1);
  const obj2 = { style: null, children: null };
  const items4 = [tmp.selectedServersRowContainer, animatedStyle];
  obj2.style = items4;
  const obj3 = {
    ref,
    sections: null,
    insetStart: null,
    insetEnd: null,
    renderItem: null,
    estimatedListSize: "windowSize",
    itemSize: null,
    horizontal: true,
    listId: "selected-servers-list",
    showsHorizontalScrollIndicator: false,
  };
  let num = 3;
  let obj = require("../../../../../_runtime/metro/01660__.js");
  if (selectedGuilds.length >= 3) {
    num = selectedGuilds.length + 1;
  }
  const items5 = [num];
  obj3.sections = items5;
  obj3.insetStart = nativeDefault.space.PX_24;
  obj3.insetEnd = nativeDefault.space.PX_12;
  obj3.renderItem = callback;
  obj3.itemSize = 50 + nativeDefault.space.PX_12;
  obj2.children = closure_12(FastestListDefault, obj3);
  return closure_12(_modDef1660.View, obj2);
}
function CutoutGuildBanner(guild) {
  guild = guild.guild;
  const tmp = closure_15();
  items = [AccessibilityStore];
  const stateFromStores = guild(504).useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let hasItem = !stateFromStores;
  if (!stateFromStores) {
    const features = guild.features;
    hasItem = features.has(GuildFeatures.ANIMATED_BANNER);
  }
  if (null != guild.banner) {
    const animatableSourceWithFallback = AvatarUtilsDefault.getAnimatableSourceWithFallback(hasItem, (hasItem) =>
      AvatarUtilsDefault.getGuildBannerSource({ id: guild.id, banner: guild.banner }, hasItem),
    );
  }
  const obj3 = { style: tmp.bannerImage, children: null };
  const obj4 = { cutouts: null, children: null };
  const size = { shape: null, x: 8, y: 46, width: 56, height: 56, cornerRadius: 20 };
  const obj = guild(504);
  size.shape = guild(8918).CutoutShape.RoundedRect;
  const items1 = [size];
  obj4.cutouts = items1;
  if (null != guild.banner) {
    const obj5 = { style: tmp.bannerImage, source: animatableSourceWithFallback, resizeMode: "cover" };
    let tmp11Result = closure_12(FastImageDefault, obj5);
  } else {
    const obj6 = { style: null };
    const items2 = [,];
    ({ bannerImage: arr3[0], emptyBanner: arr3[1] } = tmp);
    obj6.style = items2;
    tmp11Result = closure_12(closure_6, obj6);
  }
  obj4.children = tmp11Result;
  const items3 = [closure_12(ClipViewDefault, obj4)];
  const obj7 = { style: null, guild, size: null, animate: null };
  const items4 = [,];
  ({ guildIcon: arr5[0], guildIconBorder: arr5[1] } = tmp);
  obj7.style = items4;
  obj7.size = guild(6778).GuildIconSizes.LARGE;
  obj7.animate = !stateFromStores;
  items3[1] = closure_12(GuildIconDefault, obj7);
  obj3.children = items3;
  return closure_13(closure_6, obj3);
}
function FeaturedServer(guild) {
  guild = guild.guild;
  ({ selected, handlePress } = guild);
  const tmp = closure_15();
  items = [GuildStore];
  const stateFromStores = guild(504).useStateFromStores(items, () => null != GuildStore.getGuild(guild.id));
  const items1 = [guild, handlePress];
  const callback = noop.useCallback(() => {
    handlePress(guild);
  }, items1);
  const obj2 = {
    underlayColor: tmp.pressableUnderlayColor.backgroundColor,
    unstable_pressDelay: 50,
    style: tmp.featuredServerContainer,
    onPress: callback,
    children: null,
  };
  const items2 = [closure_12(CutoutGuildBanner, { guild })];
  const obj3 = { style: tmp.featuredServerInnerContainer, children: null };
  const items3 = [
    closure_12(guild(5831).Text, {
      maxFontSizeMultiplier: 1,
      style: tmp.featuredServerTitle,
      variant: "body-md/semibold",
      color: "mobile-text-heading-primary",
      children: guild.name,
    }),
    closure_12(guild(5831).Text, {
      maxFontSizeMultiplier: 1,
      lineClamp: 2,
      variant: "body-xs/normal",
      color: "text-default",
      children: guild.description,
    }),
  ];
  const obj6 = { style: tmp.buttonContainer, children: null };
  const obj7 = {
    accessibilityHint: "checkbox",
    accessibilityState: { checked: selected },
    disabled: stateFromStores,
    icon: null,
    text: null,
    size: "sm",
    onPress: null,
    variant: null,
    grow: true,
  };
  let tmp7Result;
  if (selected) {
    const obj8 = { size: "sm", color: handlePress(575).colors.CONTROL_CONNECTED_TEXT_DEFAULT };
    tmp7Result = closure_12(tmp2(7753).CircleCheckIcon, obj8);
  }
  obj7.icon = tmp7Result;
  if (stateFromStores) {
    if (!guild.loading) {
      const intl = tmp2(1114).intl;
      obj7.text = intl.string(tmp2(1114).t.cEnaWx);
      obj7.onPress = callback;
      if (stateFromStores) {
        let str = "secondary";
      } else {
        str = "active";
      }
      obj7.variant = str;
      obj6.children = closure_12(guild(5845).Button, obj7);
      items3[2] = closure_12(closure_6, obj6);
      obj3.children = items3;
      items2[1] = closure_13(closure_6, obj3);
      obj2.children = items2;
      return closure_13(guild(6936).PressableHighlight, obj2);
    }
  }
  const intl2 = tmp2(1114).intl;
  const string = intl2.string;
  let t = tmp2(1114).t;
  if (selected) {
    t = t["TwueC+"];
    string(t);
  } else {
    string(t.XqMe3N);
  }
  const obj = guild(504);
  const obj4 = {
    maxFontSizeMultiplier: 1,
    style: tmp.featuredServerTitle,
    variant: "body-md/semibold",
    color: "mobile-text-heading-primary",
    children: guild.name,
  };
  const obj5 = {
    maxFontSizeMultiplier: 1,
    lineClamp: 2,
    variant: "body-xs/normal",
    color: "text-default",
    children: guild.description,
  };
}
get_ActivityIndicator = fn(17);
({ View: closure_6, StyleSheet: metroImportDefault } = get_ActivityIndicator);
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = jsxProd);
const createICYMIStyles = fn(19040);
let closure_15 = createICYMIStyles.createICYMIStyles((margin) => {
  const obj = {
    container: {
      backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
      position: "relative",
      flex: 1,
      marginHorizontal: margin.margin,
    },
    scrollContentContainer: null,
    footer: null,
    title: null,
    subtitle: null,
    separator: null,
    featuredServerContainer: null,
    featuredServerInnerContainer: null,
    buttonContainer: null,
    featuredServerTitle: null,
    guildIcon: null,
    bannerImage: null,
    emptyBanner: null,
    guildsScrollContainer: null,
    guildsColumn: null,
    selectedServersRowContainer: null,
    selectedServerIcon: null,
    noServerContainer: null,
    noServerExtraContainer: null,
    pressableUnderlayColor: null,
    guildIconBorder: null,
  };
  const obj2 = {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    position: "relative",
    flex: 1,
    marginHorizontal: margin.margin,
  };
  obj.scrollContentContainer = { paddingTop: nativeDefault.space.PX_8 };
  const rect = {
    position: "absolute",
    bottom: 0,
    left: nativeDefault.space.PX_24,
    right: nativeDefault.space.PX_24,
    paddingBottom: nativeDefault.space.PX_8,
  };
  obj.footer = rect;
  const obj3 = { paddingTop: nativeDefault.space.PX_8 };
  obj.title = {
    marginTop: nativeDefault.space.PX_24,
    marginBottom: nativeDefault.space.PX_8,
    marginHorizontal: nativeDefault.space.PX_24,
  };
  const obj4 = {
    marginTop: nativeDefault.space.PX_24,
    marginBottom: nativeDefault.space.PX_8,
    marginHorizontal: nativeDefault.space.PX_24,
  };
  obj.subtitle = { marginHorizontal: nativeDefault.space.PX_24 };
  const size = {
    height: hairlineWidth.hairlineWidth,
    width: "100%",
    backgroundColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  obj.separator = size;
  const obj5 = { marginHorizontal: nativeDefault.space.PX_24 };
  obj.featuredServerContainer = {
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
    overflow: "hidden",
    marginHorizontal: nativeDefault.space.PX_8,
    marginVertical: nativeDefault.space.PX_8,
  };
  const obj6 = {
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
    overflow: "hidden",
    marginHorizontal: nativeDefault.space.PX_8,
    marginVertical: nativeDefault.space.PX_8,
  };
  obj.featuredServerInnerContainer = { marginHorizontal: nativeDefault.space.PX_12, marginTop: 36 };
  const obj7 = { marginHorizontal: nativeDefault.space.PX_12, marginTop: 36 };
  obj.buttonContainer = { marginBottom: nativeDefault.space.PX_12, marginTop: margin.margin };
  const obj8 = { marginBottom: nativeDefault.space.PX_12, marginTop: margin.margin };
  obj.featuredServerTitle = { marginBottom: nativeDefault.space.PX_8 };
  obj.guildIcon = { position: "absolute", top: 50, left: 12 };
  obj.bannerImage = { height: 73, width: "100%" };
  const obj9 = { marginBottom: nativeDefault.space.PX_8 };
  obj.emptyBanner = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
  const obj10 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
  obj.guildsScrollContainer = { flex: 1, marginHorizontal: nativeDefault.space.PX_8 };
  const obj11 = { flex: 1, marginHorizontal: nativeDefault.space.PX_8 };
  obj.guildsColumn = { flex: 1, flexDirection: "column", gap: nativeDefault.space.PX_16 };
  const size1 = { height: 50, width: "100%", marginBottom: nativeDefault.space.PX_24 };
  obj.selectedServersRowContainer = size1;
  const size2 = {
    flex: 1,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderColor: nativeDefault.colors.BORDER_STRONG,
    borderRadius: nativeDefault.radii.md,
    borderWidth: 1,
  };
  obj.selectedServerIcon = size2;
  const obj12 = { flex: 1, flexDirection: "column", gap: nativeDefault.space.PX_16 };
  obj.noServerContainer = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED, borderStyle: "dashed" };
  obj.noServerExtraContainer = { opacity: 0.4 };
  const obj13 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED, borderStyle: "dashed" };
  obj.pressableUnderlayColor = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
  const obj14 = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
  obj.guildIconBorder = { borderRadius: nativeDefault.radii.md };
  return obj;
});
let closure_17 = {
  code: "(function ICYMIJoinGuildsScreenTsx1(){let[withTiming,workletSelectedGuildsLength,SELECTED_SERVER_SIZE_WITH_BORDER,workletTokensSpacePx24]=this.__closure;return{opacity:withTiming(workletSelectedGuildsLength>0?1:0),height:withTiming(workletSelectedGuildsLength>0?SELECTED_SERVER_SIZE_WITH_BORDER:0),marginTop:withTiming(workletSelectedGuildsLength>0?workletTokensSpacePx24:0)};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/icymi/native/info_modal/ICYMIJoinGuildsScreen.tsx");

export default function ICYMIJoinGuildsScreen() {
  const tmp = closure_15();
  const bottom = stateFromStoresArray1(stateFromStores[25])().bottom;
  items = [closure_10];
  stateFromStoresArray = stateFromStoresArray(stateFromStores[16]).useStateFromStoresArray(items, () =>
    closure_10.getOnboardingGuilds(),
  );
  let obj = stateFromStoresArray(stateFromStores[16]);
  const items1 = [closure_10];
  stateFromStoresArray1 = stateFromStoresArray(stateFromStores[16]).useStateFromStoresArray(items1, () =>
    closure_10.getOnboardingCategoryIds(),
  );
  const obj2 = stateFromStoresArray(stateFromStores[16]);
  const items2 = [closure_10];
  stateFromStores = stateFromStoresArray(stateFromStores[16]).useStateFromStores(items2, () =>
    closure_10.getCurrentOnboardingGuildOffset(),
  );
  let obj3 = stateFromStoresArray(stateFromStores[16]);
  [extraData, _slicedToArray] = noop.useState(new Set());
  const tmp9 = _slicedToArray(noop.useState([]), 2);
  noop = tmp9[1];
  [first1, closure_7] = noop.useState(0);
  const items3 = [extraData];
  const handlePress = noop.useCallback((guildId) => {
    const ICYMIAnalytics = ICYMIAnalytics2.ICYMIAnalytics;
    const result = ICYMIAnalytics.trackFeedOnboardingGuildToggled({
      guildId: guildId.id,
      toggled: !first.has(guildId.id),
    });
    if (first.has(guildId.id)) {
      closure_4((items) => {
        items.delete(guildId.id);
        return new Set(items);
      });
      closure_5((arr) => arr.filter((id) => id.id !== id.id));
    } else {
      closure_4((add) => {
        add.add(guildId.id);
        return new Set(add);
      });
      closure_5((arg0) => {
        items = [];
        items[HermesBuiltin.arraySpread(arg0, 0)] = closure_0;
        return items;
      });
    }
    const obj = { guildId: guildId.id, toggled: !first.has(guildId.id) };
  }, items3);
  [first2, closure_10] = noop.useState(false);
  const items4 = [extraData];
  const items5 = [stateFromStoresArray1, stateFromStores, first1, stateFromStoresArray.length];
  const callback1 = noop.useCallback(
    extraData(function* () {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === v3) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              stateFromStoresArray = tmp4;
              closure_10(true);
              const _Array = Array;
              v3 = 1;
              dependencyMap = 1;
              const obj5 = { value: v3(9074).gravityJoinGuild(Array.from(first), "icymi_info_modal"), done: false };
              return obj5;
            }
          } else if (1 === tmp4) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else if (value) {
              v3 = 2;
              dependencyMap = 1;
              const obj11 = {
                value: tmp51(9074).fetchDehydrated({ isReloading: true, forceRefresh: true }),
                done: false,
              };
              return obj11;
            } else {
              const obj12 = { text: null };
              const intl = stateFromStoresArray(1114).intl;
              obj12.text = intl.string(stateFromStoresArray(1114).t.CG4Hks);
              tmp51(6022).open("ICYMIInfoModal", obj12);
              const tmp51Result2 = tmp51(6022);
              const dehydrated = v3(9074).fetchDehydrated();
              const obj7 = v3(9074);
              const guildChannelScores = v3(9074).getGuildChannelScores();
              const obj8 = v3(9074);
              const recommendedGuilds = v3(9074).getRecommendedGuilds();
              const obj9 = v3(9074);
              v3(5878).popWithKey(stateFromStoresArray(19055).ICYMI_INFO_MODAL_KEY);
              dependencyMap = 3;
              const obj13 = { value: undefined, done: true };
              return obj13;
            }
          } else if (2 === tmp4) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj14 = { value, done: true };
              return obj14;
            } else {
              v3 = 3;
              dependencyMap = 1;
              const obj16 = { value: v3(9074).reloadICYMITab(), done: false };
              return obj16;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            const guildChannelScores1 = v3(9074).getGuildChannelScores();
            const obj19 = v3(9074);
            const recommendedGuilds1 = v3(9074).getRecommendedGuilds();
            const obj20 = v3(9074);
            v3(5878).popWithKey(stateFromStoresArray(19055).ICYMI_INFO_MODAL_KEY);
            dependencyMap = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp33) {
          dependencyMap = tmp;
          throw tmp33;
        }
      }
    }),
    items4,
  );
  const items6 = [first2, extraData, handlePress];
  const callback2 = noop.useCallback(() => {
    if (first1 <= stateFromStores) {
      if (stateFromStoresArray.length < 150) {
        const sum = tmp + ICYMIInfoModalTypes.ICYMI_DISCOVERABLE_GUILDS_PAGE_SIZE;
        closure_7(sum);
        const popularGuildsFromCategories = ICYMIActionCreatorsDefault.fetchPopularGuildsFromCategories(
          stateFromStoresArray1,
          sum,
        );
      }
    }
  }, items5);
  const callback3 = noop.useCallback((item) => {
    item = item.item;
    return application_id(
      FeaturedServer,
      { guild: item, loading: first2, selected: first.has(item.id), handlePress },
      item.id,
    );
  }, items6);
  let obj4 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: tmp.title, children: null };
  let intl = stateFromStoresArray(stateFromStores[24]).intl;
  obj4.children = intl.string(stateFromStoresArray(stateFromStores[24]).t["19ldCF"]);
  const children = [closure_12(stateFromStoresArray(stateFromStores[21]).Text, obj4), , , , ,];
  let obj5 = { variant: "body-sm/normal", color: "text-muted", style: tmp.subtitle, children: null };
  const intl2 = stateFromStoresArray(stateFromStores[24]).intl;
  obj5.children = intl2.string(stateFromStoresArray(stateFromStores[24]).t.u0KPUS);
  children[1] = closure_12(stateFromStoresArray(stateFromStores[21]).Text, obj5);
  children[2] = closure_12(SelectedServersRow, { selectedGuilds: tmp9[0] });
  children[3] = closure_12(first1, { style: tmp.separator });
  let obj7 = { style: tmp.guildsScrollContainer, children: null };
  let obj8 = {
    data: stateFromStoresArray,
    extraData,
    contentContainerStyle: tmp.scrollContentContainer,
    contentInset: { bottom: 72 + bottom },
    numColumns: 2,
    onEndReached: callback2,
    onEndReachedThreshold: 0.5,
    showsHorizontalScrollIndicator: false,
    showsVerticalScrollIndicator: false,
    renderItem: callback3,
  };
  obj7.children = closure_12(stateFromStoresArray(stateFromStores[31]).MasonryFlashList, obj8);
  children[4] = closure_12(first1, obj7);
  let tmp20Result = extraData.size >= 1;
  if (tmp20Result) {
    const obj10 = { style: null, children: null };
    let obj11 = { marginBottom: bottom };
    const items8 = [obj11, tmp.footer];
    obj10.style = items8;
    let obj12 = { loading: first2, size: "lg", text: null, onPress: null };
    const intl3 = tmp3(tmp2[24]).intl;
    obj12.text = intl3.string(tmp3(tmp2[24]).t.K50GHd);
    obj12.onPress = callback1;
    obj10.children = closure_12(tmp3(tmp2[22]).Button, obj12);
    tmp20Result = closure_12(first1, obj10);
  }
  children[5] = tmp20Result;
  return closure_13(closure_14, { children });
}
