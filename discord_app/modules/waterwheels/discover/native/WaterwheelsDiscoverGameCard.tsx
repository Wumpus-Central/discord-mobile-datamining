// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import _modDef2712 from "../../Waterwheels.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05763_LinearGradient.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import WaterwheelsCardTypes from "../../cards/WaterwheelsCardTypes.tsx";
import GameProfileRankPillDefault from "../../../game_profile/native/components/GameProfileRankPill.tsx";
import useGameProfilePlatforms from "../../../game_profile/hooks/useGameProfilePlatforms.tsx";
import ServerIcon from "../../../../design/components/Icon/native/redesign/generated/ServerIcon.tsx";
import useCoverColorDefault from "../../native/useCoverColor.tsx";
import WaterwheelsDiscoverGameAddButtonDefault from "WaterwheelsDiscoverGameAddButton.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GameStore from "../../../games/GameStore.tsx";

const useGameProfilePlatformsDefault = useGameProfilePlatforms;

require = fn;
function GamePlatforms(profile) {
  const tmp = closure_11();
  const platform = tmp;
  const arr = useGameProfilePlatformsDefault(profile.profile);
  return closure_8(closure_6, {
    style: tmp.meta,
    children: useGameProfilePlatformsDefault(profile.profile).map((item) => {
      obj = {
        size: "custom",
        style: platform.platform,
        color: nativeDefault.colors.ICON_MUTED,
        accessibilityLabel: useGameProfilePlatforms.getGameProfilePlatformText(item),
      };
      return React5(obj[item], obj, item);
    }),
  });
}
function GameMeta(arg0) {
  ({ gameId, profile } = arg0);
  gameId = undefined;
  dependencyMap = undefined;
  const tmp = closure_11();
  _require = tmp;
  ({ data, isLoading } = gameId(9574)(gameId));
  const filteredGuilds = gameId(9577)(gameId, data).filteredGuilds;
  let num;
  if (profile != null) {
    const communityGuildIds = profile.communityGuildIds;
    if (communityGuildIds != null) {
      num = communityGuildIds.length;
    }
  }
  if (num == null) {
    num = 0;
  }
  let tmp5 = null;
  if (num > 0) {
    tmp5 = gameId;
  }
  gameId = tmp5;
  const tmp4 = gameId(9574)(gameId);
  dependencyMap = _slicedToArray(noop.useState(null), 2)[1];
  items = [tmp5];
  const effect = noop.useEffect(() => {
    closure_2(gameId);
  }, items);
  if (null == data) {
    let obj2 = { style: tmp.meta };
    return closure_8(closure_6, obj2);
  }
  if (filteredGuilds.length < 3) {
    let tmp15 = null;
    if (null != profile) {
      let obj3 = { profile };
      tmp15 = closure_8(GamePlatforms, obj3);
    }
    return tmp15;
  } else {
    const _Math = Math;
    const _Math2 = Math;
    if (filteredGuilds.length < 10) {
      const intl2 = require("util").intl;
      let obj4 = { count: length };
      let formatToPlainStringResult = intl2.formatToPlainString(tmp2(2712)["3UaWuf"], obj4);
      let tmp10 = _require;
    } else {
      const intl = require("util").intl;
      obj = { count: tmp21 };
      formatToPlainStringResult = intl.formatToPlainString(tmp2(2712).CRxf9v, obj);
      tmp10 = _require;
    }
    let obj5 = { style: tmp.meta, children: null };
    let obj6 = { style: tmp.pile, children: null };
    const substr = filteredGuilds.slice(0, 3);
    obj6.children = substr.map((icon, index) => {
      let communityOverlap;
      if (index > 0) {
        communityOverlap = closure_0.communityOverlap;
      }
      obj = { style: communityOverlap, children: null };
      const obj2 = { style: closure_0.community, children: null };
      if (null != icon.icon) {
        const obj3 = { accessible: false, source: null, style: null };
        const obj4 = { uri: null };
        const tmp12 = FastImageDefault;
        ({ id: obj7.id, icon: obj7.icon } = icon);
        obj4.uri = AvatarUtilsDefault.getGuildIconURL({ id: null, icon: null, size: 32 });
        obj3.source = obj4;
        obj3.style = tmp5.image;
        let tmpResult = React5(tmp12, obj3);
        const obj5 = { id: null, icon: null, size: 32 };
      } else {
        const obj12 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED, accessible: false };
        tmpResult = React5(ServerIcon.ServerIcon, obj12);
      }
      obj2.children = tmpResult;
      obj.children = React5(timestampProducer, obj2);
      return React5(timestampProducer, obj, icon.id);
    });
    const items1 = [closure_8(closure_6, obj6)];
    const obj7 = {
      variant: "body-xs/medium",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.name,
      children: formatToPlainStringResult,
    };
    items1[1] = closure_8(tmp10(5736).Text, obj7);
    obj5.children = items1;
    return closure_9(closure_6, obj5);
  }
  const tmp6 = _slicedToArray(noop.useState(null), 2);
}
get_ActivityIndicator = fn(17);
({ Pressable: hasOwnProperty, StyleSheet, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let obj = {};
obj[fn(8767).PlatformType.DESKTOP] = fn(9543).ScreenIcon;
obj.mobile = fn(7310).MobilePhoneIcon;
obj[fn(8767).PlatformType.XBOX] = fn(9386).XboxNeutralIcon;
obj[fn(8767).PlatformType.PLAYSTATION] = fn(9545).PlaystationNeutralIcon;
obj[fn(8767).PlatformType.NINTENDO] = fn(9547).NintendoSwitchNeutralIcon;
obj[fn(8767).PlatformType.ROBLOX] = fn(9376).RobloxNeutralIcon;
const createStyles = fn(5218);
let obj3 = {
  row: {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_12,
    gap: nativeDefault.space.PX_8,
  },
  header: null,
  identity: null,
  identityCopy: null,
  subtitle: null,
  subtitleIcon: null,
  name: null,
  icon: null,
  shadow: null,
  card: null,
  art: null,
  image: null,
  body: null,
  coverShadow: null,
  cover: null,
  coverBorder: null,
  copy: null,
  text: null,
  meta: null,
  pile: null,
  community: null,
  communityOverlap: null,
  platform: null,
  rank: null,
};
let obj4 = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_12,
  gap: nativeDefault.space.PX_8,
};
obj3.header = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj3.identity = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let obj6 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj3.identityCopy = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
let obj7 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj3.subtitle = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let size = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
obj3.subtitleIcon = size;
obj3.name = { flexShrink: 1 };
const size1 = {
  width: 40,
  height: 40,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj3.icon = size1;
let obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
const merged = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj3.shadow = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
let obj9 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj3.card = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
obj3.art = { height: 140, width: "100%" };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj3.image = {};
const rect = {
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingBottom: nativeDefault.space.PX_12,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
};
obj3.body = rect;
const size2 = { width: 70, height: 100, borderRadius: 7, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
const merged2 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj3.coverShadow = size2;
obj3.cover = {
  width: 70,
  height: 100,
  borderRadius: 7,
  overflow: "hidden",
  alignItems: "center",
  justifyContent: "center",
};
let obj12 = {};
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj12.borderRadius = 7;
obj12.borderWidth = 1;
obj12.borderColor = nativeDefault.colors.BORDER_MUTED;
obj3.coverBorder = obj12;
let obj10 = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
let obj11 = {};
obj3.copy = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_12 };
let obj13 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_12 };
obj3.text = { gap: nativeDefault.space.PX_4 / 2 };
let obj14 = { gap: nativeDefault.space.PX_4 / 2 };
obj3.meta = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: 16 };
obj3.pile = { flexDirection: "row", alignItems: "center" };
const size3 = {
  width: 16,
  height: 16,
  borderRadius: 5.4,
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
obj3.community = size3;
let obj15 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: 16 };
obj3.communityOverlap = {
  marginLeft: -nativeDefault.space.PX_4 - 2,
  marginRight: -2,
  marginVertical: -2,
  borderWidth: 2,
  borderRadius: 7.4,
  borderColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
obj3.platform = { width: 16, height: 16 };
const rect1 = { position: "absolute", top: nativeDefault.space.PX_12, left: nativeDefault.space.PX_12 };
obj3.rank = rect1;
let closure_11 = createStyles.createStyles(obj3);
size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx");

export default function WaterwheelsDiscoverGameCard(game) {
  game = game.game;
  ({ gameReason, attribution, onAction: importDefault, onAdded: dependencyMap } = game);
  _slicedToArray = undefined;
  let gameId;
  let tmp = closure_11();
  [tmp3, c3] = gameId.useState(0);
  const tmp2 = _slicedToArray(gameId.useState(0), 2);
  const scaledTextLineHeight = game(5774).useScaledTextLineHeight("body-sm/normal");
  obj = game(5774);
  const scaledTextLineHeight1 = game(5774).useScaledTextLineHeight("body-xs/medium");
  const result = 2 * Math.max(0, scaledTextLineHeight - 18);
  const result1 = 2 * Math.max(0, scaledTextLineHeight1 - 16);
  const obj2 = game(5774);
  items = [GameStore];
  const items1 = [game.gameId];
  const stateFromStores = game(504).useStateFromStores(items, () => GameStore.getGame(game.gameId), items1);
  gameId = undefined;
  if (attribution != null) {
    gameId = attribution.gameId;
  }
  const obj3 = game(504);
  const items2 = [GameStore];
  const items3 = [gameId];
  const stateFromStores1 = game(504).useStateFromStores(
    items2,
    () => {
      game = null;
      if (null != gameId) {
        game = GameStore.getGame(tmp);
      }
      return game;
    },
    items3,
  );
  let coverUrl = game.coverUrl;
  if (coverUrl == null) {
    let coverURL;
    if (stateFromStores != null) {
      coverURL = stateFromStores.getCoverURL(70);
    }
    coverUrl = coverURL;
  }
  if (coverUrl == null) {
    coverUrl = null;
  }
  let sizedImageAssetURL = null;
  if (null != coverUrl) {
    sizedImageAssetURL = tmp4(2161).getSizedImageAssetURL(coverUrl, { size: 70 });
    const tmp4Result5 = tmp4(2161);
  }
  let heroUrl = game.heroUrl;
  if (heroUrl == null) {
    let bannerURL;
    if (stateFromStores != null) {
      bannerURL = stateFromStores.getBannerURL(tmp3);
    }
    heroUrl = bannerURL;
  }
  if (heroUrl == null) {
    let screenshotURL;
    if (stateFromStores != null) {
      screenshotURL = stateFromStores.getScreenshotURL(0, tmp3);
    }
    heroUrl = screenshotURL;
  }
  if (heroUrl == null) {
    heroUrl = null;
  }
  let tmp21 = null;
  const tmp4Result = game(504);
  if (null == heroUrl) {
    tmp21 = sizedImageAssetURL;
  }
  let tmp20Result = useCoverColorDefault(game.gameId, tmp21);
  const token = game(5727).useToken(nativeDefault.colors.BACKGROUND_BASE_LOW);
  const tmp4Result6 = game(5727);
  let sizedImageAssetURL1 = null;
  const token1 = game(5727).useToken(nativeDefault.colors.BACKGROUND_MOD_SUBTLE);
  if (null != heroUrl) {
    sizedImageAssetURL1 = null;
    if (tmp3 > 0) {
      const obj4 = { size: tmp3 };
      sizedImageAssetURL1 = tmp4(2161).getSizedImageAssetURL(heroUrl, obj4);
      const tmp4Result8 = tmp4(2161);
    }
  }
  let iconURL;
  if (stateFromStores != null) {
    iconURL = stateFromStores.getIconURL(40);
  }
  if (null != stateFromStores1) {
    const intl2 = tmp4(1113).intl;
    const obj5 = { game: stateFromStores1.name };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef2712["J+/jOw"], obj5);
  } else {
    const intl = tmp4(1113).intl;
    formatToPlainStringResult = intl.string(_modDef2712["2q/u2J"]);
  }
  let description = null;
  if (game.description !== gameReason) {
    description = game.description;
  }
  let joined;
  if (stateFromStores != null) {
    const genres = stateFromStores.genres;
    const mapped = genres.map(tmp4(9397).getGenreText);
    joined = mapped.join(", ");
  }
  let isIntegerResult = null != game.l30Rank;
  if (isIntegerResult) {
    const _Number = Number;
    isIntegerResult = Number.isInteger(game.l30Rank);
  }
  if (isIntegerResult) {
    isIntegerResult = game.l30Rank > 0;
  }
  let formatToPlainStringResult1 = null;
  if (isIntegerResult) {
    const intl3 = tmp4(1113).intl;
    const obj6 = { rank: game.l30Rank };
    formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2712.mnK52O, obj6);
  }
  function openGame() {
    obj = { type: WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME, value: { game_id: game.gameId } };
    importDefault(obj, "identity");
  }
  const items4 = [game.name, description, gameReason, joined, formatToPlainStringResult1];
  const found = items4.filter((item) => {
    let tmp = null != item;
    if (tmp) {
      tmp = "" !== item;
    }
    return tmp;
  });
  const obj7 = { style: tmp.row, children: null };
  const obj8 = { style: tmp.header, children: null };
  const obj9 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  const items5 = [game.name, formatToPlainStringResult];
  const joined1 = found.join(", ");
  obj9.accessibilityLabel = items5.join(", ");
  obj9.onPress = openGame;
  if (null != iconURL) {
    const obj10 = { accessible: false, source: null, style: null };
    const obj11 = { uri: iconURL };
    obj10.source = obj11;
    obj10.style = tmp.icon;
    let tmp37 = closure_8(FastImageDefault, obj10);
    let tmp36 = closure_8;
  } else {
    tmp36 = closure_8;
    const obj12 = { style: tmp.icon };
    tmp37 = closure_8(closure_6, obj12);
  }
  const items6 = [tmp37];
  const obj13 = { style: tmp.identityCopy, children: null };
  const items7 = [
    tmp36(game(5736).Text, {
      variant: "body-md/medium",
      color: "text-default",
      lineClamp: 1,
      style: tmp.name,
      children: game.name,
    }),
  ];
  const obj15 = { style: tmp.subtitle, children: null };
  const obj14 = {
    variant: "body-md/medium",
    color: "text-default",
    lineClamp: 1,
    style: tmp.name,
    children: game.name,
  };
  const tmp4Result7 = game(5727);
  const items8 = [
    tmp36(game(7890).GameControllerIcon, {
      size: "custom",
      style: tmp.subtitleIcon,
      color: nativeDefault.colors.ICON_MUTED,
      accessible: false,
    }),
    tmp36(game(5736).Text, {
      variant: "body-xs/medium",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.name,
      children: formatToPlainStringResult,
    }),
  ];
  obj15.children = items8;
  items7[1] = closure_9(closure_6, obj15);
  obj13.children = items7;
  items6[1] = closure_9(closure_6, obj13);
  obj9.children = items6;
  const items9 = [
    closure_9(closure_5, obj9),
    tmp36(WaterwheelsDiscoverGameAddButtonDefault, {
      gameId: game.gameId,
      gameName: game.name,
      onAdded() {
        return dependencyMap(game.gameId);
      },
    }),
  ];
  obj8.children = items9;
  const items10 = [closure_9(closure_6, obj8)];
  const obj19 = { style: tmp.shadow, children: null };
  const items11 = [tmp.card];
  let num3 = 192;
  if (isIntegerResult) {
    num3 = 200;
  }
  const obj20 = {
    style: items11,
    accessibilityRole: "button",
    accessibilityLabel: joined1,
    accessibilityHint: null,
    onPress: null,
    onLayout: null,
    children: null,
  };
  items11[1] = { height: num3 + (result + result1) };
  const intl4 = tmp4(1113).intl;
  obj20.accessibilityHint = intl4.string(_modDef2712.xH6QTw);
  obj20.onPress = openGame;
  obj20.onLayout = function onLayout(nativeEvent) {
    return _undefined(nativeEvent.nativeEvent.layout.width);
  };
  const obj21 = { style: tmp.art, children: null };
  let tmp36Result = null;
  if (null != sizedImageAssetURL1) {
    const obj22 = { accessible: false, source: null, style: null, resizeMode: "cover" };
    const obj23 = { uri: sizedImageAssetURL1 };
    obj22.source = obj23;
    obj22.style = tmp.image;
    tmp36Result = tmp36(FastImageDefault, obj22);
  }
  const items12 = [tmp36Result];
  const obj16 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const obj17 = {
    variant: "body-xs/medium",
    color: "text-subtle",
    lineClamp: 1,
    style: tmp.name,
    children: formatToPlainStringResult,
  };
  const obj18 = {
    gameId: game.gameId,
    gameName: game.name,
    onAdded() {
      return dependencyMap(game.gameId);
    },
  };
  if (null != sizedImageAssetURL1) {
    const obj32 = _modDef671(token);
    const items13 = [_modDef671(token).alpha(0).hex(), ,];
    const alphaResult = _modDef671(token).alpha(0);
    const obj34 = _modDef671(token);
    items13[1] = _modDef671(token).alpha(0.9).hex();
    items13[2] = token;
    let items14 = items13;
    const alphaResult1 = _modDef671(token).alpha(0.9);
  } else {
    if (tmp20Result == null) {
      tmp20Result = token1;
    }
    items14 = [tmp20Result, token];
  }
  const obj24 = { colors: items14, locations: null, style: null };
  let items15;
  if (null != sizedImageAssetURL1) {
    items15 = [0.17857, 0.65714, 0.97143];
  }
  obj24.locations = items15;
  obj24.style = tmp.image;
  items12[1] = tmp36(LinearGradientDefault, obj24);
  obj21.children = items12;
  const items16 = [closure_9(closure_6, obj21), ,];
  let tmp36Result5 = null;
  if (isIntegerResult) {
    tmp36Result5 = null;
    if (null != game.l30Rank) {
      const obj25 = { style: tmp.rank, children: null };
      const obj26 = { rank: game.l30Rank, compact: true };
      obj25.children = tmp36(GameProfileRankPillDefault, obj26);
      tmp36Result5 = tmp36(closure_6, obj25);
    }
  }
  items16[1] = tmp36Result5;
  const obj27 = { style: tmp.body, children: null };
  const obj28 = { style: tmp.coverShadow, children: null };
  const obj29 = { style: tmp.cover, children: null };
  if (null != sizedImageAssetURL) {
    const obj30 = { accessible: false, source: null, style: null, resizeMode: "cover" };
    const obj31 = { uri: sizedImageAssetURL };
    obj30.source = obj31;
    obj30.style = tmp.image;
    let tmp36Result6 = tmp36(FastImageDefault, obj30);
  } else {
    const obj33 = { size: "md", color: nativeDefault.colors.ICON_MUTED, accessible: false };
    tmp36Result6 = tmp36(tmp4(7890).GameControllerIcon, obj33);
  }
  const items17 = [tmp36Result6, tmp36(closure_6, { pointerEvents: "none", style: tmp.coverBorder })];
  obj29.children = items17;
  obj28.children = closure_9(closure_6, obj29);
  const items18 = [tmp36(closure_6, obj28)];
  const obj36 = { style: tmp.copy, children: null };
  const obj37 = { style: tmp.text, children: null };
  let tmp36Result7 = null;
  if (null != description) {
    const obj38 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: description };
    tmp36Result7 = tmp36(tmp4(5736).Text, obj38);
  }
  const items19 = [tmp36Result7];
  let tmp36Result8 = null;
  if (null != joined) {
    tmp36Result8 = null;
    if ("" !== joined) {
      const obj39 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: joined };
      tmp36Result8 = tmp36(tmp4(5736).Text, obj39);
    }
  }
  items19[1] = tmp36Result8;
  obj37.children = items19;
  const items20 = [closure_9(closure_6, obj37), tmp36(GameMeta, { gameId: game.gameId, profile: stateFromStores })];
  obj36.children = items20;
  items18[1] = closure_9(closure_6, obj36);
  obj27.children = items18;
  items16[2] = closure_9(closure_6, obj27);
  obj20.children = items16;
  obj19.children = closure_9(closure_5, obj20);
  items10[1] = tmp36(closure_6, obj19);
  obj7.children = items10;
  return closure_9(closure_6, obj7);
}
