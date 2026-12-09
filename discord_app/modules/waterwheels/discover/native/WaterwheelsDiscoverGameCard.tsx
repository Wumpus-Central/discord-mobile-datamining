// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import _modDef2685 from "../../Waterwheels.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05752_LinearGradient.js";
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
  const tmp = closure_12();
  const platform = tmp;
  const arr = useGameProfilePlatformsDefault(profile.profile);
  return closure_9(closure_6, {
    style: tmp.meta,
    children: useGameProfilePlatformsDefault(profile.profile).map((item) => {
      obj = {
        size: "custom",
        style: platform.platform,
        color: nativeDefault.colors.ICON_MUTED,
        accessibilityLabel: useGameProfilePlatforms.getGameProfilePlatformText(item),
      };
      return React6(obj[item], obj, item);
    }),
  });
}
function GameMeta(arg0) {
  ({ gameId, profile } = arg0);
  gameId = undefined;
  dependencyMap = undefined;
  const tmp = closure_12();
  _require = tmp;
  ({ data, isLoading } = gameId(9570)(gameId));
  const filteredGuilds = gameId(9573)(gameId, data).filteredGuilds;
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
  const tmp4 = gameId(9570)(gameId);
  dependencyMap = _slicedToArray(noop.useState(null), 2)[1];
  items = [tmp5];
  const effect = noop.useEffect(() => {
    closure_2(gameId);
  }, items);
  if (null == data) {
    let obj2 = { style: tmp.meta };
    return closure_9(closure_6, obj2);
  }
  if (filteredGuilds.length < 3) {
    let tmp15 = null;
    if (null != profile) {
      let obj3 = { profile };
      tmp15 = closure_9(GamePlatforms, obj3);
    }
    return tmp15;
  } else {
    const _Math = Math;
    const _Math2 = Math;
    if (filteredGuilds.length < 10) {
      const intl2 = require("util").intl;
      let obj4 = { count: length };
      let formatToPlainStringResult = intl2.formatToPlainString(tmp2(2685)["3UaWuf"], obj4);
      let tmp10 = _require;
    } else {
      const intl = require("util").intl;
      obj = { count: tmp21 };
      formatToPlainStringResult = intl.formatToPlainString(tmp2(2685).CRxf9v, obj);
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
        let tmpResult = React6(tmp12, obj3);
        const obj5 = { id: null, icon: null, size: 32 };
      } else {
        const obj12 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED, accessible: false };
        tmpResult = React6(ServerIcon.ServerIcon, obj12);
      }
      obj2.children = tmpResult;
      obj.children = React6(timestampProducer, obj2);
      return React6(timestampProducer, obj, icon.id);
    });
    const items1 = [closure_9(closure_6, obj6)];
    const obj7 = {
      variant: "body-xs/medium",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.name,
      children: formatToPlainStringResult,
    };
    items1[1] = closure_9(tmp10(5725).Text, obj7);
    obj5.children = items1;
    return closure_10(closure_6, obj5);
  }
  const tmp6 = _slicedToArray(noop.useState(null), 2);
}
get_ActivityIndicator = fn(17);
({ PixelRatio, Platform, Pressable: hasOwnProperty, StyleSheet, View: closure_6 } = get_ActivityIndicator);
const MAX_ART_REQUEST_WIDTH = fn(18495).MAX_ART_REQUEST_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
let obj = {};
obj[fn(8763).PlatformType.DESKTOP] = fn(9539).ScreenIcon;
obj.mobile = fn(7301).MobilePhoneIcon;
obj[fn(8763).PlatformType.XBOX] = fn(9383).XboxNeutralIcon;
obj[fn(8763).PlatformType.PLAYSTATION] = fn(9541).PlaystationNeutralIcon;
obj[fn(8763).PlatformType.NINTENDO] = fn(9543).NintendoSwitchNeutralIcon;
obj[fn(8763).PlatformType.ROBLOX] = fn(9373).RobloxNeutralIcon;
const createStyles = fn(5204);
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
  bannerImage: null,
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
const PlatformUtils = fn(1381);
let num = 140;
if (PlatformUtils.isAndroid()) {
  num = PixelRatio.roundToNearestPixel(140);
}
obj3.art = { height: num, width: "100%" };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj3.image = {};
let obj12 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj12.bottom = 1 / PixelRatio.get();
obj3.bannerImage = obj12;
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
const merged3 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj3.coverShadow = size2;
obj3.cover = {
  width: 70,
  height: 100,
  borderRadius: 7,
  overflow: "hidden",
  alignItems: "center",
  justifyContent: "center",
};
let obj14 = {};
const merged4 = Object.assign(StyleSheet.absoluteFillObject);
obj14.borderRadius = 7;
obj14.borderWidth = 1;
obj14.borderColor = nativeDefault.colors.BORDER_MUTED;
obj3.coverBorder = obj14;
let obj10 = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
let obj11 = {};
obj3.copy = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_12 };
let obj15 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_12 };
obj3.text = { gap: nativeDefault.space.PX_4 / 2 };
let obj16 = { gap: nativeDefault.space.PX_4 / 2 };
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
let obj17 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: 16 };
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
let closure_12 = createStyles.createStyles(obj3);
size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx");

export default function WaterwheelsDiscoverGameCard(game) {
  game = game.game;
  ({ gameReason, attribution, onAction: importDefault, onAdded: dependencyMap } = game);
  _slicedToArray = undefined;
  noop = undefined;
  let tmp = closure_12();
  [tmp3, c3] = noop.useState(0);
  const tmp2 = _slicedToArray(noop.useState(0), 2);
  [tmp5, c4] = noop.useState(null);
  const tmp4 = _slicedToArray(noop.useState(null), 2);
  items = [GameStore];
  const items1 = [game.gameId];
  const stateFromStores = game(504).useStateFromStores(items, () => GameStore.getGame(game.gameId), items1);
  let gameId;
  if (attribution != null) {
    gameId = attribution.gameId;
  }
  obj = game(504);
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
    sizedImageAssetURL = tmp6(2163).getSizedImageAssetURL(coverUrl, { size: 70 });
    const tmp6Result5 = tmp6(2163);
  }
  const bound = Math.min(tmp3, MAX_ART_REQUEST_WIDTH);
  let heroUrl = game.heroUrl;
  if (heroUrl == null) {
    let bannerURL;
    if (stateFromStores != null) {
      bannerURL = stateFromStores.getBannerURL(bound);
    }
    heroUrl = bannerURL;
  }
  if (heroUrl == null) {
    let screenshotURL;
    if (stateFromStores != null) {
      screenshotURL = stateFromStores.getScreenshotURL(0, bound);
    }
    heroUrl = screenshotURL;
  }
  if (heroUrl == null) {
    heroUrl = null;
  }
  let tmp20 = null;
  const tmp6Result = game(504);
  if (null == heroUrl) {
    tmp20 = sizedImageAssetURL;
  }
  let tmp19Result = useCoverColorDefault(game.gameId, tmp20);
  const token = game(5716).useToken(nativeDefault.colors.BACKGROUND_BASE_LOW);
  const tmp6Result6 = game(5716);
  let tmp24 = null != heroUrl;
  const token1 = game(5716).useToken(nativeDefault.colors.BACKGROUND_MOD_SUBTLE);
  if (tmp24) {
    tmp24 = tmp3 > 0;
  }
  let tmp25 = null;
  if (tmp24) {
    let sizedImageAssetURL1 = heroUrl;
    if (null != game.heroUrl) {
      const obj2 = { size: bound };
      sizedImageAssetURL1 = tmp6(2163).getSizedImageAssetURL(heroUrl, obj2);
      const tmp6Result8 = tmp6(2163);
    }
    tmp25 = sizedImageAssetURL1;
  }
  let iconURL;
  if (stateFromStores != null) {
    iconURL = stateFromStores.getIconURL(40);
  }
  if (null != stateFromStores1) {
    const intl2 = tmp6(1113).intl;
    const obj3 = { game: stateFromStores1.name };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef2685["J+/jOw"], obj3);
  } else {
    const intl = tmp6(1113).intl;
    formatToPlainStringResult = intl.string(_modDef2685["2q/u2J"]);
  }
  let description = null;
  if (game.description !== gameReason) {
    description = game.description;
  }
  let joined;
  if (stateFromStores != null) {
    const genres = stateFromStores.genres;
    const mapped = genres.map(tmp6(9394).getGenreText);
    joined = mapped.join(", ");
  }
  let id;
  if (tmp5 != null) {
    id = tmp5.id;
  }
  let num3 = 0;
  if (id === game.gameId) {
    num3 = tmp5.height;
  }
  let isIntegerResult = null != game.l30Rank;
  const bound1 = Math.max(0, num3 - 100);
  if (isIntegerResult) {
    const _Number = Number;
    isIntegerResult = Number.isInteger(game.l30Rank);
  }
  if (isIntegerResult) {
    isIntegerResult = game.l30Rank > 0;
  }
  let formatToPlainStringResult1 = null;
  if (isIntegerResult) {
    const intl3 = tmp6(1113).intl;
    const obj4 = { rank: game.l30Rank };
    formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2685.mnK52O, obj4);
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
  const obj5 = { style: tmp.row, children: null };
  const obj6 = { style: tmp.header, children: null };
  const obj7 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  const items5 = [game.name, formatToPlainStringResult];
  const joined1 = found.join(", ");
  obj7.accessibilityLabel = items5.join(", ");
  obj7.onPress = openGame;
  if (null != iconURL) {
    const obj8 = { accessible: false, source: null, style: null };
    const obj9 = { uri: iconURL };
    obj8.source = obj9;
    obj8.style = tmp.icon;
    let tmp40 = closure_9(FastImageDefault, obj8);
    let tmp39 = closure_9;
  } else {
    tmp39 = closure_9;
    const obj10 = { style: tmp.icon };
    tmp40 = closure_9(closure_6, obj10);
  }
  const items6 = [tmp40];
  const obj11 = { style: tmp.identityCopy, children: null };
  const items7 = [
    tmp39(game(5725).Text, {
      variant: "body-md/medium",
      color: "text-default",
      lineClamp: 1,
      style: tmp.name,
      children: game.name,
    }),
  ];
  const obj13 = { style: tmp.subtitle, children: null };
  const obj12 = {
    variant: "body-md/medium",
    color: "text-default",
    lineClamp: 1,
    style: tmp.name,
    children: game.name,
  };
  const tmp6Result7 = game(5716);
  const items8 = [
    tmp39(game(7878).GameControllerIcon, {
      size: "custom",
      style: tmp.subtitleIcon,
      color: nativeDefault.colors.ICON_MUTED,
      accessible: false,
    }),
    tmp39(game(5725).Text, {
      variant: "body-xs/medium",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.name,
      children: formatToPlainStringResult,
    }),
  ];
  obj13.children = items8;
  items7[1] = closure_10(closure_6, obj13);
  obj11.children = items7;
  items6[1] = closure_10(closure_6, obj11);
  obj7.children = items6;
  const items9 = [
    closure_10(gameId, obj7),
    tmp39(WaterwheelsDiscoverGameAddButtonDefault, {
      gameId: game.gameId,
      gameName: game.name,
      onAdded() {
        return dependencyMap(game.gameId);
      },
    }),
  ];
  obj6.children = items9;
  const items10 = [closure_10(closure_6, obj6)];
  const obj17 = { style: tmp.shadow, children: null };
  const items11 = [tmp.card];
  let num4 = 192;
  if (isIntegerResult) {
    num4 = 200;
  }
  const obj18 = {
    style: items11,
    accessibilityRole: "button",
    accessibilityLabel: joined1,
    accessibilityHint: null,
    onPress: null,
    onLayout: null,
    children: null,
  };
  items11[1] = { height: num4 + bound1 };
  const intl4 = tmp6(1113).intl;
  obj18.accessibilityHint = intl4.string(_modDef2685.xH6QTw);
  obj18.onPress = openGame;
  obj18.onLayout = function onLayout(nativeEvent) {
    return _undefined(nativeEvent.nativeEvent.layout.width);
  };
  const obj19 = { style: tmp.art, children: null };
  let tmp39Result = null;
  if (null != tmp25) {
    const obj20 = { accessible: false, source: null, style: null, resizeMode: "cover" };
    const obj21 = { uri: tmp25 };
    obj20.source = obj21;
    obj20.style = tmp.bannerImage;
    tmp39Result = tmp39(FastImageDefault, obj20);
  }
  const items12 = [tmp39Result];
  const obj14 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const obj15 = {
    variant: "body-xs/medium",
    color: "text-subtle",
    lineClamp: 1,
    style: tmp.name,
    children: formatToPlainStringResult,
  };
  const obj16 = {
    gameId: game.gameId,
    gameName: game.name,
    onAdded() {
      return dependencyMap(game.gameId);
    },
  };
  if (null != tmp25) {
    const obj30 = _modDef671(token);
    const items13 = [_modDef671(token).alpha(0).hex(), ,];
    const alphaResult = _modDef671(token).alpha(0);
    const obj32 = _modDef671(token);
    items13[1] = _modDef671(token).alpha(0.9).hex();
    items13[2] = token;
    let items14 = items13;
    const alphaResult1 = _modDef671(token).alpha(0.9);
  } else {
    if (tmp19Result == null) {
      tmp19Result = token1;
    }
    items14 = [tmp19Result, token];
  }
  const obj22 = { colors: items14, locations: null, style: null };
  let items15;
  if (null != tmp25) {
    items15 = [0.17857, 0.65714, 0.97143];
  }
  obj22.locations = items15;
  obj22.style = tmp.image;
  items12[1] = tmp39(LinearGradientDefault, obj22);
  obj19.children = items12;
  const items16 = [closure_10(closure_6, obj19), ,];
  let tmp39Result5 = null;
  if (isIntegerResult) {
    tmp39Result5 = null;
    if (null != game.l30Rank) {
      const obj23 = { style: tmp.rank, children: null };
      const obj24 = { rank: game.l30Rank, compact: true };
      obj23.children = tmp39(GameProfileRankPillDefault, obj24);
      tmp39Result5 = tmp39(closure_6, obj23);
    }
  }
  items16[1] = tmp39Result5;
  const obj25 = { style: tmp.body, children: null };
  const obj26 = { style: tmp.coverShadow, children: null };
  const obj27 = { style: tmp.cover, children: null };
  if (null != sizedImageAssetURL) {
    const obj28 = { accessible: false, source: null, style: null, resizeMode: "cover" };
    const obj29 = { uri: sizedImageAssetURL };
    obj28.source = obj29;
    obj28.style = tmp.image;
    let tmp39Result6 = tmp39(FastImageDefault, obj28);
  } else {
    const obj31 = { size: "md", color: nativeDefault.colors.ICON_MUTED, accessible: false };
    tmp39Result6 = tmp39(tmp6(7878).GameControllerIcon, obj31);
  }
  const items17 = [tmp39Result6, tmp39(closure_6, { pointerEvents: "none", style: tmp.coverBorder })];
  obj27.children = items17;
  obj26.children = closure_10(closure_6, obj27);
  const items18 = [tmp39(closure_6, obj26)];
  const obj34 = {
    style: tmp.copy,
    onLayout(height) {
      return _undefined2({ id: game.gameId, height: height.nativeEvent.layout.height });
    },
    children: null,
  };
  const obj35 = { style: tmp.text, children: null };
  let tmp39Result7 = null;
  if (null != description) {
    const obj36 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: description };
    tmp39Result7 = tmp39(tmp6(5725).Text, obj36);
  }
  const items19 = [tmp39Result7];
  let tmp39Result8 = null;
  if (null != joined) {
    tmp39Result8 = null;
    if ("" !== joined) {
      const obj37 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: joined };
      tmp39Result8 = tmp39(tmp6(5725).Text, obj37);
    }
  }
  items19[1] = tmp39Result8;
  obj35.children = items19;
  const items20 = [closure_10(closure_6, obj35), tmp39(GameMeta, { gameId: game.gameId, profile: stateFromStores })];
  obj34.children = items20;
  items18[1] = closure_10(closure_6, obj34, game.gameId);
  obj25.children = items18;
  items16[2] = closure_10(closure_6, obj25);
  obj18.children = items16;
  obj17.children = closure_10(gameId, obj18);
  items10[1] = tmp39(closure_6, obj17);
  obj5.children = items10;
  return closure_10(closure_6, obj5);
}
