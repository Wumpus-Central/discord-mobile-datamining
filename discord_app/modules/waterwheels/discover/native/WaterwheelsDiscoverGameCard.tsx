// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import _modDef2689 from "../../Waterwheels.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05789_LinearGradient.js";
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
  const tmp = closure_14();
  const platform = tmp;
  const arr = useGameProfilePlatformsDefault(profile.profile);
  return closure_9(closure_6, {
    style: tmp.meta,
    children: useGameProfilePlatformsDefault(profile.profile).map((item) => {
      const obj = {
        size: "custom",
        style: platform.platform,
        color: nativeDefault.colors.ICON_MUTED,
        accessibilityLabel: null,
      };
      obj2 = useGameProfilePlatforms;
      obj.accessibilityLabel = obj2.getGameProfilePlatformText(item);
      return React6(obj2[item], obj, item);
    }),
  });
}
function GameMeta(arg0) {
  ({ gameId, profile } = arg0);
  gameId = undefined;
  dependencyMap = undefined;
  const tmp = closure_14();
  _require = tmp;
  ({ data, isLoading } = gameId(9621)(gameId));
  const filteredGuilds = gameId(9624)(gameId, data).filteredGuilds;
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
  const tmp4 = gameId(9621)(gameId);
  dependencyMap = _slicedToArray(noop.useState(null), 2)[1];
  items = [tmp5];
  const effect = noop.useEffect(() => {
    closure_2(gameId);
  }, items);
  if (null == data) {
    obj2 = { style: tmp.meta };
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
      let formatToPlainStringResult = intl2.formatToPlainString(tmp2(2689)["3UaWuf"], obj4);
      let tmp10 = _require;
    } else {
      const intl = require("util").intl;
      let obj = { count: tmp21 };
      formatToPlainStringResult = intl.formatToPlainString(tmp2(2689).CRxf9v, obj);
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
      const obj = { style: communityOverlap, children: null };
      obj2 = { style: closure_0.community, children: null };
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
    items1[1] = closure_9(tmp10(5762).Text, obj7);
    obj5.children = items1;
    return closure_10(closure_6, obj5);
  }
  const tmp6 = _slicedToArray(noop.useState(null), 2);
}
get_ActivityIndicator = fn(17);
({ PixelRatio, Platform, Pressable: hasOwnProperty, StyleSheet, View: closure_6 } = get_ActivityIndicator);
const MAX_ART_REQUEST_WIDTH = fn(18601).MAX_ART_REQUEST_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const DiscoverShortWindowLayout = fn(18603);
let closure_11 = DiscoverShortWindowLayout.anchorGradientStopsToBottom(
  fn(18603).GAME_GRADIENT_STOPS,
  fn(18603).DISCOVER_ART_HEIGHT,
  fn(18603).DISCOVER_SHORT_WINDOW_ART_HEIGHT,
);
let c12 = 100;
let obj2 = {};
obj2[fn(8815).PlatformType.DESKTOP] = fn(9590).ScreenIcon;
obj2.mobile = fn(7341).MobilePhoneIcon;
obj2[fn(8815).PlatformType.XBOX] = fn(9435).XboxNeutralIcon;
obj2[fn(8815).PlatformType.PLAYSTATION] = fn(9592).PlaystationNeutralIcon;
obj2[fn(8815).PlatformType.NINTENDO] = fn(9594).NintendoSwitchNeutralIcon;
obj2[fn(8815).PlatformType.ROBLOX] = fn(9425).RobloxNeutralIcon;
const createStyles = fn(5244);
let obj4 = {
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
  shortArt: null,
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
let obj5 = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_12,
  gap: nativeDefault.space.PX_8,
};
obj4.header = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj4.identity = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let obj7 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj4.identityCopy = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
let obj8 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj4.subtitle = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let size = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
obj4.subtitleIcon = size;
obj4.name = { flexShrink: 1 };
const size1 = {
  width: 40,
  height: 40,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj4.icon = size1;
let obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
const merged = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj4.shadow = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
let obj10 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj4.card = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
let PlatformUtils = fn(1381);
if (PlatformUtils.isAndroid()) {
  let DISCOVER_ART_HEIGHT = PixelRatio.roundToNearestPixel(fn(18603).DISCOVER_ART_HEIGHT);
} else {
  DISCOVER_ART_HEIGHT = fn(18603).DISCOVER_ART_HEIGHT;
}
obj4.art = { height: DISCOVER_ART_HEIGHT, width: "100%" };
PlatformUtils = fn(1381);
if (PlatformUtils.isAndroid()) {
  let DISCOVER_SHORT_WINDOW_ART_HEIGHT = PixelRatio.roundToNearestPixel(fn(18603).DISCOVER_SHORT_WINDOW_ART_HEIGHT);
} else {
  DISCOVER_SHORT_WINDOW_ART_HEIGHT = fn(18603).DISCOVER_SHORT_WINDOW_ART_HEIGHT;
}
obj4.shortArt = { height: DISCOVER_SHORT_WINDOW_ART_HEIGHT };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.image = {};
let obj13 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj13.bottom = 1 / PixelRatio.get();
obj4.bannerImage = obj13;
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
obj4.body = rect;
const size2 = { width: 70, height: 100, borderRadius: 7, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
const merged3 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj4.coverShadow = size2;
obj4.cover = {
  width: 70,
  height: 100,
  borderRadius: 7,
  overflow: "hidden",
  alignItems: "center",
  justifyContent: "center",
};
let obj16 = {};
const merged4 = Object.assign(StyleSheet.absoluteFillObject);
obj16.borderRadius = 7;
obj16.borderWidth = 1;
obj16.borderColor = nativeDefault.colors.BORDER_MUTED;
obj4.coverBorder = obj16;
let obj11 = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
let obj12 = {};
obj4.copy = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_12 };
let obj17 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_12 };
obj4.text = { gap: nativeDefault.space.PX_4 / 2 };
let obj18 = { gap: nativeDefault.space.PX_4 / 2 };
obj4.meta = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: 16 };
obj4.pile = { flexDirection: "row", alignItems: "center" };
const size3 = {
  width: 16,
  height: 16,
  borderRadius: 5.4,
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
obj4.community = size3;
let obj19 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: 16 };
obj4.communityOverlap = {
  marginLeft: -nativeDefault.space.PX_4 - 2,
  marginRight: -2,
  marginVertical: -2,
  borderWidth: 2,
  borderRadius: 7.4,
  borderColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
obj4.platform = { width: 16, height: 16 };
const rect1 = { position: "absolute", top: nativeDefault.space.PX_12, left: nativeDefault.space.PX_12 };
obj4.rank = rect1;
let closure_14 = createStyles.createStyles(obj4);
size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx");

export default function WaterwheelsDiscoverGameCard(game) {
  game = game.game;
  ({ gameReason, attribution, onAction: importDefault, onAdded: dependencyMap } = game);
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  let tmp = closure_14();
  const discoverShortWindow = game(18603).useDiscoverShortWindow();
  let obj = game(18603);
  [tmp6, c3] = noop.useState(0);
  const tmp5 = _slicedToArray(noop.useState(0), 2);
  [tmp8, c4] = noop.useState(null);
  const tmp7 = _slicedToArray(noop.useState(null), 2);
  [tmp10, c5] = noop.useState(null);
  const tmp9 = _slicedToArray(noop.useState(null), 2);
  items = [GameStore];
  const items1 = [game.gameId];
  const stateFromStores = game(504).useStateFromStores(items, () => GameStore.getGame(game.gameId), items1);
  let gameId;
  if (attribution != null) {
    gameId = attribution.gameId;
  }
  obj2 = game(504);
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
    sizedImageAssetURL = tmp2(2163).getSizedImageAssetURL(coverUrl, { size: 70 });
    const tmp2Result5 = tmp2(2163);
  }
  const bound = Math.min(tmp6, MAX_ART_REQUEST_WIDTH);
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
  let tmp23 = null;
  const tmp2Result = game(504);
  if (null == heroUrl) {
    tmp23 = sizedImageAssetURL;
  }
  let tmp22Result = useCoverColorDefault(game.gameId, tmp23);
  const token = game(5753).useToken(nativeDefault.colors.BACKGROUND_BASE_LOW);
  const tmp2Result6 = game(5753);
  let tmp27 = null != heroUrl;
  const token1 = game(5753).useToken(nativeDefault.colors.BACKGROUND_MOD_SUBTLE);
  if (tmp27) {
    tmp27 = tmp6 > 0;
  }
  let tmp28 = null;
  if (tmp27) {
    let sizedImageAssetURL1 = heroUrl;
    if (null != game.heroUrl) {
      const obj3 = { size: bound };
      sizedImageAssetURL1 = tmp2(2163).getSizedImageAssetURL(heroUrl, obj3);
      const tmp2Result8 = tmp2(2163);
    }
    tmp28 = sizedImageAssetURL1;
  }
  if (discoverShortWindow) {
    let GAME_GRADIENT_STOPS = closure_11;
  } else {
    GAME_GRADIENT_STOPS = tmp2(18603).GAME_GRADIENT_STOPS;
  }
  let iconURL;
  if (stateFromStores != null) {
    iconURL = stateFromStores.getIconURL(40);
  }
  if (null != stateFromStores1) {
    const intl2 = tmp2(1113).intl;
    const obj4 = { game: stateFromStores1.name };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef2689["J+/jOw"], obj4);
  } else {
    const intl = tmp2(1113).intl;
    formatToPlainStringResult = intl.string(_modDef2689["2q/u2J"]);
  }
  let description = null;
  if (game.description !== gameReason) {
    description = game.description;
  }
  let joined;
  if (stateFromStores != null) {
    const genres = stateFromStores.genres;
    const mapped = genres.map(tmp2(9446).getGenreText);
    joined = mapped.join(", ");
  }
  let id;
  if (tmp8 != null) {
    id = tmp8.id;
  }
  let num3 = 0;
  if (id === game.gameId) {
    num3 = tmp8.height;
  }
  let isIntegerResult = null != game.l30Rank;
  const bound1 = Math.max(0, num3 - c12);
  if (isIntegerResult) {
    const _Number = Number;
    isIntegerResult = Number.isInteger(game.l30Rank);
  }
  if (isIntegerResult) {
    isIntegerResult = game.l30Rank > 0;
  }
  let num4 = 192;
  if (isIntegerResult) {
    num4 = 200;
  }
  let sum = num4 + bound1;
  let id1;
  if (tmp10 != null) {
    id1 = tmp10.id;
  }
  let num5 = 0;
  if (id1 === game.gameId) {
    num5 = tmp10.height;
  }
  let num6 = 0;
  const diff = sum - tmp2(18603).DISCOVER_SHORT_WINDOW_ART_DELTA;
  if (isIntegerResult) {
    const sum1 = nativeDefault.space.PX_12 + num5;
    const _Math = Math;
    const sum2 = sum1 + nativeDefault.space.PX_8;
    const sum3 = sum2 + Math.max(c12, num3);
    num6 = sum3 + nativeDefault.space.PX_12;
  }
  let formatToPlainStringResult1 = null;
  const bound2 = Math.max(diff, num6);
  if (isIntegerResult) {
    const intl3 = tmp2(1113).intl;
    const obj5 = { rank: game.l30Rank };
    formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2689.mnK52O, obj5);
  }
  function openGame() {
    const obj = { type: WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME, value: { game_id: game.gameId } };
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
  const obj6 = { style: tmp.row, children: null };
  const obj7 = { style: tmp.header, children: null };
  const obj8 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  const items5 = [game.name, formatToPlainStringResult];
  const joined1 = found.join(", ");
  obj8.accessibilityLabel = items5.join(", ");
  obj8.onPress = openGame;
  if (null != iconURL) {
    const obj9 = { accessible: false, source: null, style: null };
    const obj10 = { uri: iconURL };
    obj9.source = obj10;
    obj9.style = tmp.icon;
    let tmp51 = closure_9(FastImageDefault, obj9);
    let tmp50 = closure_9;
  } else {
    tmp50 = closure_9;
    const obj11 = { style: tmp.icon };
    tmp51 = closure_9(tmp48, obj11);
  }
  const items6 = [tmp51];
  const obj12 = { style: tmp.identityCopy, children: null };
  const items7 = [
    tmp50(game(5762).Text, {
      variant: "body-md/medium",
      color: "text-default",
      lineClamp: 1,
      style: tmp.name,
      children: game.name,
    }),
  ];
  const obj14 = { style: tmp.subtitle, children: null };
  const obj13 = {
    variant: "body-md/medium",
    color: "text-default",
    lineClamp: 1,
    style: tmp.name,
    children: game.name,
  };
  const tmp2Result7 = game(5753);
  const items8 = [
    tmp50(game(7924).GameControllerIcon, {
      size: "custom",
      style: tmp.subtitleIcon,
      color: nativeDefault.colors.ICON_MUTED,
      accessible: false,
    }),
    tmp50(game(5762).Text, {
      variant: "body-xs/medium",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.name,
      children: formatToPlainStringResult,
    }),
  ];
  obj14.children = items8;
  items7[1] = closure_10(gameId, obj14);
  obj12.children = items7;
  items6[1] = closure_10(gameId, obj12);
  obj8.children = items6;
  const items9 = [
    closure_10(c5, obj8),
    tmp50(WaterwheelsDiscoverGameAddButtonDefault, {
      gameId: game.gameId,
      gameName: game.name,
      onAdded() {
        return dependencyMap(game.gameId);
      },
    }),
  ];
  obj7.children = items9;
  const items10 = [closure_10(gameId, obj7)];
  const obj18 = { style: tmp.shadow, children: null };
  const items11 = [tmp.card];
  if (discoverShortWindow) {
    sum = bound2;
  }
  const obj19 = {
    style: items11,
    accessibilityRole: "button",
    accessibilityLabel: joined1,
    accessibilityHint: null,
    onPress: null,
    onLayout: null,
    children: null,
  };
  items11[1] = { height: sum };
  const intl4 = tmp2(1113).intl;
  obj19.accessibilityHint = intl4.string(_modDef2689.xH6QTw);
  obj19.onPress = openGame;
  obj19.onLayout = function onLayout(nativeEvent) {
    return _undefined(nativeEvent.nativeEvent.layout.width);
  };
  const items12 = [tmp.art];
  let shortArt = discoverShortWindow;
  if (discoverShortWindow) {
    shortArt = tmp.shortArt;
  }
  const obj20 = { style: items12, children: null };
  items12[1] = shortArt;
  let tmp50Result = null;
  if (null != tmp28) {
    const obj21 = { accessible: false, source: null, style: null, resizeMode: "cover" };
    const obj22 = { uri: tmp28 };
    obj21.source = obj22;
    obj21.style = tmp.bannerImage;
    tmp50Result = tmp50(FastImageDefault, obj21);
  }
  const items13 = [tmp50Result];
  const obj15 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const obj16 = {
    variant: "body-xs/medium",
    color: "text-subtle",
    lineClamp: 1,
    style: tmp.name,
    children: formatToPlainStringResult,
  };
  const obj17 = {
    gameId: game.gameId,
    gameName: game.name,
    onAdded() {
      return dependencyMap(game.gameId);
    },
  };
  if (null != tmp28) {
    const obj31 = _modDef671(token);
    const items14 = [_modDef671(token).alpha(0).hex(), ,];
    const alphaResult = _modDef671(token).alpha(0);
    const obj33 = _modDef671(token);
    items14[1] = _modDef671(token).alpha(0.9).hex();
    items14[2] = token;
    let items15 = items14;
    const alphaResult1 = _modDef671(token).alpha(0.9);
  } else {
    if (tmp22Result == null) {
      tmp22Result = token1;
    }
    items15 = [tmp22Result, token];
  }
  const obj23 = { colors: items15, locations: null, style: null };
  let tmp55;
  if (null != tmp28) {
    tmp55 = GAME_GRADIENT_STOPS;
  }
  obj23.locations = tmp55;
  obj23.style = tmp.image;
  items13[1] = tmp50(LinearGradientDefault, obj23);
  obj20.children = items13;
  const items16 = [closure_10(gameId, obj20), ,];
  let tmp50Result5 = null;
  if (isIntegerResult) {
    tmp50Result5 = null;
    if (null != game.l30Rank) {
      const obj24 = {
        style: tmp.rank,
        onLayout(height) {
          return _undefined3({ id: game.gameId, height: height.nativeEvent.layout.height });
        },
        children: null,
      };
      const obj25 = { rank: game.l30Rank, compact: true };
      obj24.children = tmp50(GameProfileRankPillDefault, obj25);
      tmp50Result5 = tmp50(tmp48, obj24, game.gameId);
    }
  }
  items16[1] = tmp50Result5;
  const obj26 = { style: tmp.body, children: null };
  const obj27 = { style: tmp.coverShadow, children: null };
  const obj28 = { style: tmp.cover, children: null };
  if (null != sizedImageAssetURL) {
    const obj29 = { accessible: false, source: null, style: null, resizeMode: "cover" };
    const obj30 = { uri: sizedImageAssetURL };
    obj29.source = obj30;
    obj29.style = tmp.image;
    let tmp50Result6 = tmp50(FastImageDefault, obj29);
  } else {
    const obj32 = { size: "md", color: nativeDefault.colors.ICON_MUTED, accessible: false };
    tmp50Result6 = tmp50(tmp2(7924).GameControllerIcon, obj32);
  }
  const items17 = [tmp50Result6, tmp50(gameId, { pointerEvents: "none", style: tmp.coverBorder })];
  obj28.children = items17;
  obj27.children = closure_10(gameId, obj28);
  const items18 = [tmp50(gameId, obj27)];
  const obj35 = {
    style: tmp.copy,
    onLayout(height) {
      return _undefined2({ id: game.gameId, height: height.nativeEvent.layout.height });
    },
    children: null,
  };
  const obj36 = { style: tmp.text, children: null };
  let tmp50Result7 = null;
  if (null != description) {
    const obj37 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: description };
    tmp50Result7 = tmp50(tmp2(5762).Text, obj37);
  }
  const items19 = [tmp50Result7];
  let tmp50Result8 = null;
  if (null != joined) {
    tmp50Result8 = null;
    if ("" !== joined) {
      const obj38 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: joined };
      tmp50Result8 = tmp50(tmp2(5762).Text, obj38);
    }
  }
  items19[1] = tmp50Result8;
  obj36.children = items19;
  const items20 = [closure_10(gameId, obj36), tmp50(GameMeta, { gameId: game.gameId, profile: stateFromStores })];
  obj35.children = items20;
  items18[1] = closure_10(gameId, obj35, game.gameId);
  obj26.children = items18;
  items16[2] = closure_10(gameId, obj26);
  obj19.children = items16;
  obj18.children = closure_10(c5, obj19);
  items10[1] = tmp50(gameId, obj18);
  obj6.children = items10;
  return closure_10(gameId, obj6);
}
