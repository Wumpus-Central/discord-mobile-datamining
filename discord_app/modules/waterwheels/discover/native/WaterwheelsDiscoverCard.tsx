// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import ImageProxyUtils from "../../../image_proxy/ImageProxyUtils.tsx";
import _modDef2711 from "../../Waterwheels.messages.js";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../../_runtime/05699_LinearGradient.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import _modDef6827 from "../../../../../_runtime/metro/06827__.js";
import WaterwheelsCardTypes from "../../cards/WaterwheelsCardTypes.tsx";
import GuildBadgeV2Default from "../../../guild/native/GuildBadgeV2.tsx";
import ServerIcon from "../../../../design/components/Icon/native/redesign/generated/ServerIcon.tsx";
import entry_data_ErrorBoundary from "../../../content_inventory/entry_data/ErrorBoundary.tsx";
import selectDiscoverServerAction from "../selectDiscoverServerAction.tsx";
import DiscoverServerCountsDefault from "DiscoverServerCounts.tsx";
import WaterwheelsDiscoverGameAddButtonDefault from "WaterwheelsDiscoverGameAddButton.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GameStore from "../../../games/GameStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";

require = fn;
class ServerActionButton {
  constructor(arg0) {
    server = global.server;
    flag = global.fullWidth;
    if (flag === undefined) {
      flag = false;
    }
    flag2 = global.grow;
    if (flag2 === undefined) {
      flag2 = false;
    }
    ({ joiningGuildIds, onAction } = global);
    c2 = undefined;
    closure_3 = undefined;
    flag3 = undefined;
    if (joiningGuildIds != null) {
      flag3 = joiningGuildIds.has(server.guildId);
    }
    if (flag3 == null) {
      flag3 = false;
    }
    c2 = flag3;
    guildId = server.guildId;
    closure_129_0 = guildId;
    tmp = server;
    tmp2 = c2;
    obj = server(c2[10]);
    items = [];
    items[0] = closure_8;
    items1 = [];
    items1[0] = guildId;
    stateFromStores = obj.useStateFromStores(
      items,
      () => selectDiscoverServerAction.selectDiscoverServerAction(GuildStore.getGuild(server)),
      items1,
    );
    closure_3 = stateFromStores;
    tmp4 = stateFromStores === server(c2[12]).WaterwheelsActionType.OPEN_GUILD;
    intl = server(c2[13]).intl;
    t = server(c2[13]).t;
    stringResult = intl.string(tmp4 ? t["HO/oXl"] : t.VJlc0S);
    intl2 = tmp(tmp2[13]).intl;
    tmp6 = onAction(tmp2[14]);
    obj1 = { guild: server.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp4 ? tmp6.qGeMEE : tmp6.NOfX8z, obj1);
    tmp8 = jsx;
    str = "sm";
    if (flag) {
      str = "lg";
    }
    obj4 = {
      size: str,
      variant: global.variant,
      grow: flag2,
      text: stringResult,
      accessibilityLabel: formatToPlainStringResult,
      loading: flag3,
      disabled: flag3,
      onPress: function handlePress() {
        if (!flag3) {
          const obj = { type: stateFromStores, value: null };
          const obj2 = { guild_id: server.guildId };
          obj.value = obj2;
          importDefault(obj, "button");
        }
      },
    };
    return tmp8(tmp(tmp2[15]).Button, obj4);
  }
}
function CardArt(arg0) {
  ({ uri, server } = arg0);
  if (server === undefined) {
    server = false;
  }
  const tmp = closure_14();
  let tmp3Result = null;
  if (null != uri) {
    const obj = { style: tmp.art, children: null };
    const obj2 = { style: tmp.image, maskElement: null, children: null };
    const obj3 = { colors: ["black", "black", "transparent"], locations: null, style: null };
    let tmp9;
    const tmp7 = _modDef6827;
    if (server) {
      tmp9 = closure_13;
    }
    obj3.locations = tmp9;
    obj3.style = tmp.image;
    obj2.maskElement = refs(LinearGradientDefault, obj3);
    const obj4 = { accessible: false, source: null, style: null, resizeMode: "cover" };
    const obj5 = { uri };
    obj4.source = obj5;
    obj4.style = tmp.image;
    obj2.children = refs(FastImageDefault, obj4);
    obj.children = refs(tmp7, obj2);
    tmp3Result = refs(timestampProducer, obj);
  }
  return tmp3Result;
}
function ServerRowCard(server) {
  server = server.server;
  const onProfileOpen = server.onProfileOpen;
  c2 = undefined;
  ({ joiningGuildIds, onAction } = server);
  let tmp = closure_14();
  set = new Set();
  if (server.verified) {
    set.add(GuildFeatures.VERIFIED);
  }
  if (server.partnered) {
    set.add(GuildFeatures.PARTNERED);
  }
  let result = null;
  if (0 !== set.size) {
    const obj = { id: null, name: null, icon: null, features: null };
    ({ guildId: obj3.id, name: obj3.name } = server);
    obj.features = set;
    result = GuildRecordUtils.constructFromPartialGuildRecord(obj);
  }
  [tmp10, c2] = noop.useState(0);
  let sizedImageAssetURL = null;
  if (null != server.bannerUrl) {
    sizedImageAssetURL = null;
    if (tmp10 > 0) {
      const obj5 = { size: tmp10 };
      sizedImageAssetURL = ImageProxyUtils.getSizedImageAssetURL(server.bannerUrl, obj5);
    }
  }
  items = [, , ,];
  ({ name: arr[0], description: arr[1] } = server);
  let formatToPlainStringResult = null;
  if (Number.isFinite(server.members)) {
    formatToPlainStringResult = null;
    if (server.members >= 0) {
      const intl = util.intl;
      const obj6 = { count: server.members };
      formatToPlainStringResult = intl.formatToPlainString(util.t.zRl6XR, obj6);
    }
  }
  items[2] = formatToPlainStringResult;
  let formatToPlainStringResult1 = null;
  if (Number.isFinite(server.online)) {
    formatToPlainStringResult1 = null;
    if (server.online >= 0) {
      const intl2 = util.intl;
      const obj7 = { membersOnline: server.online };
      formatToPlainStringResult1 = intl2.formatToPlainString(util.t["LC+S+m"], obj7);
    }
  }
  items[3] = formatToPlainStringResult1;
  const found = items.filter((item) => {
    let tmp = null != item;
    if (tmp) {
      tmp = "" !== item;
    }
    return tmp;
  });
  const obj8 = { style: tmp.row, children: null };
  const obj9 = { style: tmp.header, children: null };
  const obj10 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: server.name,
    accessibilityHint: null,
    onPress: null,
    children: null,
  };
  const joined = found.join(", ");
  const intl3 = util.intl;
  obj10.accessibilityHint = intl3.string(_modDef2711.nkweXX);
  obj10.onPress = function onPress() {
    return onProfileOpen(server);
  };
  if (null != server.iconUrl) {
    const obj11 = { accessible: false, source: null, style: null };
    const obj12 = { uri: server.iconUrl };
    obj11.source = obj12;
    obj11.style = tmp.icon;
    let tmp28 = refs(FastImageDefault, obj11);
    let tmp27 = refs;
  } else {
    tmp27 = refs;
    const obj13 = { style: tmp.icon };
    tmp28 = refs(timestampProducer, obj13);
  }
  const items1 = [tmp28];
  const obj14 = { style: tmp.identityCopy, children: null };
  const obj15 = { style: tmp.title, children: null };
  const items2 = [
    tmp27(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-default",
      lineClamp: 1,
      style: tmp.name,
      children: server.name,
    }),
  ];
  let tmp27Result = null;
  if (null != result) {
    const obj17 = { guild: result, style: tmp.badge };
    tmp27Result = tmp27(GuildBadgeV2Default, obj17);
  }
  items2[1] = tmp27Result;
  obj15.children = items2;
  const items3 = [closure_1_11(timestampProducer, obj15)];
  const obj18 = { style: tmp.subtitle, children: null };
  const obj16 = {
    variant: "body-md/medium",
    color: "text-default",
    lineClamp: 1,
    style: tmp.name,
    children: server.name,
  };
  const tmp9 = _slicedToArray(noop.useState(0), 2);
  const items4 = [
    tmp27(ServerIcon.ServerIcon, {
      size: "custom",
      style: tmp.subtitleIcon,
      color: nativeDefault.colors.ICON_MUTED,
      accessible: false,
    }),
  ];
  const obj20 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: null };
  const intl4 = util.intl;
  obj20.children = intl4.string(_modDef2711.xDj1c6);
  items4[1] = tmp27(Text_Text.Text, obj20);
  obj18.children = items4;
  items3[1] = closure_1_11(timestampProducer, obj18);
  obj14.children = items3;
  items1[1] = closure_1_11(timestampProducer, obj14);
  obj10.children = items1;
  const items5 = [
    closure_1_11(hasOwnProperty, obj10),
    tmp27(ServerActionButton, { server, variant: "primary", joiningGuildIds, onAction }),
  ];
  obj9.children = items5;
  const items6 = [closure_1_11(timestampProducer, obj9)];
  const obj21 = {
    style: tmp.card,
    accessibilityRole: "button",
    accessibilityLabel: joined,
    accessibilityHint: null,
    onPress: null,
    onLayout: null,
    children: null,
  };
  const intl5 = util.intl;
  obj21.accessibilityHint = intl5.string(_modDef2711.nkweXX);
  obj21.onPress = function onPress() {
    return onProfileOpen(server);
  };
  obj21.onLayout = function onLayout(nativeEvent) {
    return _undefined(nativeEvent.nativeEvent.layout.width);
  };
  if (null != server.bannerUrl) {
    if (null == sizedImageAssetURL) {
      const obj22 = { style: tmp.art };
      let tmp27Result3 = tmp27(timestampProducer, obj22);
    }
    const items7 = [tmp27Result3];
    const items8 = [tmp.body];
    const obj23 = { style: null, children: null };
    items8[1] = null != server.bannerUrl && tmp.serverOverlap;
    obj23.style = items8;
    let tmp27Result4 = null;
    if (null != server.description) {
      tmp27Result4 = null;
      if ("" !== server.description) {
        const obj24 = { variant: "body-sm/normal", color: "text-default", lineClamp: 3, children: server.description };
        tmp27Result4 = tmp27(Text_Text.Text, obj24);
      }
    }
    const items9 = [tmp27Result4];
    ({ members: obj26.members, online: obj26.online } = server);
    items9[1] = tmp27(DiscoverServerCountsDefault, { members: null, online: null });
    obj23.children = items9;
    items7[1] = closure_1_11(timestampProducer, obj23);
    obj21.children = items7;
    items6[1] = closure_1_11(hasOwnProperty, obj21);
    obj8.children = items6;
    return closure_1_11(timestampProducer, obj8);
  }
  tmp27Result3 = tmp27(CardArt, { uri: sizedImageAssetURL, server: true });
  const obj19 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
}
function GameCard(game) {
  game = game.game;
  ({ gameReason, onAction: importDefault } = game);
  const tmp = closure_14();
  items = [GameStore];
  const items1 = [game.gameId];
  const stateFromStores = game(504).useStateFromStores(items, () => GameStore.getGame(game.gameId), items1);
  let iconURL;
  if (stateFromStores != null) {
    iconURL = stateFromStores.getIconURL(PX_40);
  }
  let description = null;
  if (game.description !== gameReason) {
    description = game.description;
  }
  function openGame() {
    const obj = { type: WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME, value: { game_id: game.gameId } };
    return importDefault(obj, "identity");
  }
  const items2 = [game.name, description];
  const found = items2.filter((item) => null != item);
  const heroUrl = game.heroUrl;
  const obj2 = { style: tmp.row, children: null };
  const obj3 = { style: tmp.header, children: null };
  const obj4 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: game.name,
    onPress: openGame,
    children: null,
  };
  const joined = found.join(", ");
  if (null != iconURL) {
    const obj5 = { accessible: false, source: null, style: null };
    const obj6 = { uri: iconURL };
    obj5.source = obj6;
    obj5.style = tmp.icon;
    let tmp12 = closure_10(FastImageDefault, obj5);
    let tmp11 = closure_10;
  } else {
    tmp11 = closure_10;
    const obj7 = { style: tmp.icon };
    tmp12 = closure_10(closure_6, obj7);
  }
  const items3 = [tmp12];
  const obj8 = { style: tmp.identityCopy, children: null };
  const items4 = [
    tmp11(game(5672).Text, {
      variant: "body-md/medium",
      color: "text-default",
      lineClamp: 1,
      style: tmp.name,
      children: game.name,
    }),
  ];
  let tmp11Result = null;
  if (null != gameReason) {
    tmp11Result = null;
    if ("" !== gameReason) {
      const obj10 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: gameReason };
      tmp11Result = tmp11(tmp2(5672).Text, obj10);
    }
  }
  items4[1] = tmp11Result;
  obj8.children = items4;
  items3[1] = closure_11(closure_6, obj8);
  obj4.children = items3;
  const items5 = [
    closure_11(closure_5, obj4),
    tmp11(WaterwheelsDiscoverGameAddButtonDefault, { gameId: game.gameId, gameName: game.name }),
  ];
  obj3.children = items5;
  const items6 = [closure_11(closure_6, obj3)];
  if (null != heroUrl) {
    const obj12 = { style: tmp.card, children: null };
    const obj13 = {
      accessibilityRole: "button",
      accessibilityLabel: joined,
      accessibilityHint: null,
      onPress: null,
      children: null,
    };
    const intl = tmp2(1112).intl;
    obj13.accessibilityHint = intl.string(_modDef2711.xH6QTw);
    obj13.onPress = openGame;
    const obj14 = { uri: heroUrl };
    const items7 = [tmp11(CardArt, obj14)];
    let tmp11Result3 = null;
    if (null != description) {
      const items8 = [tmp.body];
      const obj15 = { style: null, children: null };
      items8[1] = null != heroUrl && tmp.overlap;
      obj15.style = items8;
      const obj16 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: description };
      obj15.children = tmp11(tmp2(5672).Text, obj16);
      tmp11Result3 = tmp11(closure_6, obj15);
      const tmp20 = null != heroUrl && tmp.overlap;
    }
    items7[1] = tmp11Result3;
    obj13.children = items7;
    obj12.children = closure_11(closure_5, obj13);
    let tmp11Result4 = tmp11(closure_6, obj12);
  } else {
    tmp11Result4 = null;
  }
  items6[1] = tmp11Result4;
  obj2.children = items6;
  return closure_11(closure_6, obj2);
}
function WaterwheelsDiscoverCardContent(entry) {
  entry = entry.entry;
  const onProfileOpen = entry.onProfileOpen;
  const onConnectionOpen = entry.onConnectionOpen;
  let onAction;
  let iter;
  const tmp = closure_14();
  const card = entry.card;
  items = [entry, onAction];
  onAction = onAction.useCallback((arg0, arg1) => onAction(entry, arg0, arg1), items);
  const items1 = [entry, onProfileOpen];
  const type = card.layout.type;
  if ("game_card" === type) {
    const obj2 = { game: card.layout.card, gameReason: card.layout.reason, onAction };
    return closure_10(GameCard, obj2);
  } else if ("server_row" === type) {
    const obj3 = { server: card.layout, joiningGuildIds: entry.joiningGuildIds, onAction, onProfileOpen: tmp3 };
    return closure_10(ServerRowCard, obj3);
  } else if ("post" === type) {
    if ("connection" === card.type) {
      const actions = card.actions;
      iter = actions.find((type) => type.type === entry(onProfileOpen[12]).WaterwheelsActionType.OPEN_CONNECTION);
      const obj4 = { style: tmp.row, children: null };
      const obj5 = { post: card.layout, provider: null, onPress: null };
      let provider;
      if (iter != null) {
        provider = iter.value.provider;
      }
      obj5.provider = provider;
      obj5.onPress = function onPress() {
        let provider;
        if (iter != null) {
          provider = iter.value.provider;
        }
        return onConnectionOpen(entry, provider);
      };
      obj4.children = closure_10(onAction(onProfileOpen[25]), obj5);
      return closure_10(closure_6, obj4);
    } else {
      const obj = { style: tmp.row, children: null };
      const obj6 = {
        post: card.layout,
        discoverSectionLabel: true,
        action: card.actions[0],
        onAction(arg0) {
          return callback(arg0, "button");
        },
      };
      obj.children = closure_10(onAction(onProfileOpen[26]), obj6);
      return closure_10(closure_6, obj);
    }
  } else if ("carousel" === type) {
    return null;
  }
}
get_ActivityIndicator = fn(17);
({ Pressable: hasOwnProperty, View: closure_6, StyleSheet } = get_ActivityIndicator);
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const sum = nativeDefault.space.PX_128 + nativeDefault.space.PX_12;
const PX_40 = nativeDefault.space.PX_40;
let closure_13 = [0, 0.7, 1];
const createStyles = fn(5154);
let obj2 = {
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
  title: null,
  name: null,
  icon: null,
  badge: null,
  card: null,
  art: null,
  image: null,
  body: null,
  overlap: null,
  serverOverlap: null,
};
let obj3 = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_12,
  gap: nativeDefault.space.PX_8,
};
obj2.header = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.identity = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj5 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.identityCopy = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
let obj6 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj2.subtitle = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let size = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
obj2.subtitleIcon = size;
let obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.title = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.name = { flexShrink: 1 };
const size1 = {
  width: PX_40,
  height: PX_40,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.icon = size1;
const size2 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, marginRight: 0 };
obj2.badge = size2;
let obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.card = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
obj2.art = { height: sum, width: "100%" };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj2.image = {};
let obj10 = {};
let obj9 = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
obj2.body = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
let obj11 = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
obj2.overlap = { marginTop: -nativeDefault.space.PX_32 };
let obj12 = { marginTop: -nativeDefault.space.PX_32 };
obj2.serverOverlap = { marginTop: -nativeDefault.space.PX_12 };
let closure_14 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverCard.tsx");

export default function WaterwheelsDiscoverCard(entry) {
  const obj = { fallback: null, children: null };
  const merged = Object.assign(entry);
  obj.children = refs(WaterwheelsDiscoverCardContent, {});
  return refs(entry_data_ErrorBoundary.ErrorBoundary, obj, entry.entry.key);
}
export { ServerActionButton };
