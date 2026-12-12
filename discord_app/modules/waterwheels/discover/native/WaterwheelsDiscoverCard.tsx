// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import SentryUtilsDefault from "../../../../utils/SentryUtils.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import ImageProxyUtils from "../../../image_proxy/ImageProxyUtils.tsx";
import _modDef2689 from "../../Waterwheels.messages.js";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../../_runtime/05789_LinearGradient.js";
import useScaledTextLineHeight from "../../../screen/native/useScaledTextLineHeight.android.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import _mod7627 from "../../../../../discord_common/js/packages/flash-list/index.js";
import WaterwheelsCardTypes from "../../cards/WaterwheelsCardTypes.tsx";
import GuildBadgeV2Default from "../../../guild/native/GuildBadgeV2.tsx";
import ServerIcon from "../../../../design/components/Icon/native/redesign/generated/ServerIcon.tsx";
import selectDiscoverServerAction from "../selectDiscoverServerAction.tsx";
import DiscoverShortWindowLayout from "DiscoverShortWindowLayout.tsx";
import DiscoverServerCountsDefault from "DiscoverServerCounts.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserGuildJoinRequestStore from "../../../guild_member_verification/UserGuildJoinRequestStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";

const require = globalThis.__r;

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
    onAction = global.onAction;
    closure_2 = undefined;
    closure_3 = undefined;
    tmp = server;
    tmp2 = closure_2;
    obj = server(closure_2[14]);
    discoverGuildJoining = obj.useDiscoverGuildJoining(server.guildId);
    closure_2 = discoverGuildJoining;
    guildId = server.guildId;
    closure_129_0 = guildId;
    obj2 = server(closure_2[11]);
    items = [,];
    items[0] = closure_9;
    items[1] = closure_8;
    items1 = [];
    items1[0] = guildId;
    stateFromStores = obj2.useStateFromStores(
      items,
      () => {
        if (null == UserGuildJoinRequestStore.getRequest(server)) {
          if (!UserGuildJoinRequestStore.isDiscoverVerificationRequired(server)) {
            let OPEN_GUILD = selectDiscoverServerAction.selectDiscoverServerAction(GuildStore.getGuild(server));
          }
          return OPEN_GUILD;
        }
        OPEN_GUILD = WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD;
      },
      items1,
    );
    closure_3 = stateFromStores;
    tmp5 = stateFromStores === server(closure_2[12]).WaterwheelsActionType.OPEN_GUILD;
    intl = server(closure_2[15]).intl;
    t = server(closure_2[15]).t;
    stringResult = intl.string(tmp5 ? t["HO/oXl"] : t.VJlc0S);
    intl2 = tmp(tmp2[15]).intl;
    tmp7 = onAction(tmp2[16]);
    obj1 = { guild: server.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp5 ? tmp7.qGeMEE : tmp7.NOfX8z, obj1);
    tmp9 = jsx;
    str = "sm";
    if (flag) {
      str = "lg";
    }
    obj5 = {
      size: str,
      variant: null,
      grow: null,
      text: null,
      accessibilityLabel: null,
      loading: null,
      disabled: null,
      onPress: null,
    };
    str2 = "primary";
    if (tmp5) {
      str2 = "secondary";
    }
    obj5.variant = str2;
    obj5.grow = flag2;
    obj5.text = stringResult;
    obj5.accessibilityLabel = formatToPlainStringResult;
    obj5.loading = discoverGuildJoining;
    obj5.disabled = discoverGuildJoining;
    obj5.onPress = function handlePress() {
      if (!discoverGuildJoining) {
        const obj = { type: stateFromStores, value: null };
        const obj2 = { guild_id: server.guildId };
        obj.value = obj2;
        onAction(obj, "button");
      }
    };
    return tmp9(tmp(tmp2[17]).Button, obj5);
  }
}
function ServerRowCard(onAction) {
  const server = onAction.server;
  const onProfileOpen = onAction.onProfileOpen;
  c2 = undefined;
  closure_3 = undefined;
  let tmp = closure_16();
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
  const tmp9 = _slicedToArray(noop.useState(0), 2);
  items = [server.guildId];
  const tmp13 = _slicedToArray(_mod7627.useRecyclingState(3, items), 2);
  closure_3 = tmp14;
  const discoverShortWindow = DiscoverShortWindowLayout.useDiscoverShortWindow();
  const scaledTextLineHeight = useScaledTextLineHeight.useScaledTextLineHeight("body-sm/normal");
  const scaledTextLineHeight1 = useScaledTextLineHeight.useScaledTextLineHeight("body-xs/medium");
  const token = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOW);
  let str = server.description;
  if (str == null) {
    str = "";
  }
  const tmp20 = str.trim().length > 0;
  let num = 0;
  if (tmp20) {
    num = tmp13[0];
  }
  let num2 = 140;
  if (num <= 1) {
    num2 = DiscoverShortWindowLayout.SERVER_IMAGE_HEIGHT;
  }
  let DISCOVER_SHORT_WINDOW_ART_HEIGHT = num2;
  if (discoverShortWindow) {
    DISCOVER_SHORT_WINDOW_ART_HEIGHT = DiscoverShortWindowLayout.DISCOVER_SHORT_WINDOW_ART_HEIGHT;
  }
  const diff = nativeDefault.space.PX_192 + (scaledTextLineHeight - 18) * num + scaledTextLineHeight1 - 16;
  let tmp23 = items[Math.max(Math, 0, num - 1)];
  let sum = DISCOVER_SHORT_WINDOW_ART_HEIGHT;
  if (0 === num) {
    sum = DISCOVER_SHORT_WINDOW_ART_HEIGHT + scaledTextLineHeight;
    const sum1 = num2 + scaledTextLineHeight;
    let _Math = Math;
    const sum2 = num2 * tmp22[0][2] + scaledTextLineHeight;
    const diff1 = diff - nativeDefault.space.PX_12 - scaledTextLineHeight1;
    const bound = Math.min(sum2, diff1 - nativeDefault.space.PX_8);
    const items1 = [(num2 * tmp22[0][0] + scaledTextLineHeight) / sum1, ,];
    const _Math2 = Math;
    items1[1] = Math.min(num2 * tmp22[0][1] + scaledTextLineHeight, bound) / sum1;
    items1[2] = bound / sum1;
    tmp23 = items1;
  }
  let result1 = tmp23;
  if (discoverShortWindow) {
    let sum3 = num2;
    if (tmp24) {
      sum3 = num2 + scaledTextLineHeight;
    }
    result1 = DiscoverShortWindowLayout.anchorGradientStopsToBottom(tmp23, sum3, sum);
    const tmp11Result = DiscoverShortWindowLayout;
  }
  let roundToNearestPixelResult = sum;
  if (tmp11Result4.isAndroid()) {
    roundToNearestPixelResult = PixelRatio.roundToNearestPixel(sum);
  }
  const items2 = [tmp13[1]];
  let sizedImageAssetURL = null;
  const callback = noop.useCallback((nativeEvent) => {
    if (nativeEvent.nativeEvent.lines.length > 0) {
      const _Math = Math;
      closure_3(Math.min(3, nativeEvent.nativeEvent.lines.length));
    }
  }, items2);
  if (null != server.iconUrl) {
    const obj10 = { size: PX_40 };
    sizedImageAssetURL = ImageProxyUtils.getSizedImageAssetURL(server.iconUrl, obj10);
    const tmp11Result5 = ImageProxyUtils;
  }
  let sizedImageAssetURL1 = null;
  if (null != server.bannerUrl) {
    sizedImageAssetURL1 = null;
    if (tmp10 > 0) {
      const obj11 = { size: null };
      const _Math3 = Math;
      obj11.size = Math.min(tmp10, MAX_ART_REQUEST_WIDTH);
      sizedImageAssetURL1 = ImageProxyUtils.getSizedImageAssetURL(server.bannerUrl, obj11);
      const tmp11Result6 = ImageProxyUtils;
    }
  }
  const items3 = [, , ,];
  ({ name: arr4[0], description: arr4[1] } = server);
  let formatToPlainStringResult = null;
  if (Number.isFinite(server.online)) {
    formatToPlainStringResult = null;
    if (server.online >= 0) {
      const intl = util.intl;
      const obj12 = { membersOnline: server.online };
      formatToPlainStringResult = intl.formatToPlainString(util.t["LC+S+m"], obj12);
    }
  }
  items3[2] = formatToPlainStringResult;
  let formatToPlainStringResult1 = null;
  if (Number.isFinite(server.members)) {
    formatToPlainStringResult1 = null;
    if (server.members >= 0) {
      const intl2 = util.intl;
      const obj13 = { count: server.members };
      formatToPlainStringResult1 = intl2.formatToPlainString(util.t.zRl6XR, obj13);
    }
  }
  items3[3] = formatToPlainStringResult1;
  const found = items3.filter((item) => {
    let tmp = null != item;
    if (tmp) {
      tmp = "" !== item;
    }
    return tmp;
  });
  const obj14 = { style: tmp.row, children: null };
  const obj15 = { style: tmp.header, children: null };
  const obj16 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: null,
    accessibilityHint: null,
    onPress: null,
    children: null,
  };
  const items4 = [server.name];
  const joined = found.join(", ");
  const intl3 = util.intl;
  items4[1] = intl3.string(_modDef2689.xDj1c6);
  obj16.accessibilityLabel = items4.join(", ");
  const intl4 = util.intl;
  obj16.accessibilityHint = intl4.string(_modDef2689.nkweXX);
  obj16.onPress = function onPress() {
    return onProfileOpen(server);
  };
  if (null != sizedImageAssetURL) {
    const obj17 = { accessible: false, source: null, style: null };
    const obj18 = { uri: sizedImageAssetURL };
    obj17.source = obj18;
    const items5 = [,];
    ({ icon: arr7[0], serverIcon: arr7[1] } = tmp);
    obj17.style = items5;
    let tmp46 = application_id(FastImageDefault, obj17);
    let tmp45 = application_id;
  } else {
    tmp45 = application_id;
    const obj19 = { style: null };
    const items6 = [,];
    ({ icon: arr6[0], serverIcon: arr6[1] } = tmp);
    obj19.style = items6;
    tmp46 = application_id(metroImportDefault, obj19);
  }
  const items7 = [tmp46];
  const obj20 = { style: tmp.identityCopy, children: null };
  const obj21 = { style: tmp.title, children: null };
  const items8 = [
    tmp45(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-default",
      lineClamp: 1,
      style: tmp.name,
      children: server.name,
    }),
  ];
  let tmp45Result = null;
  if (null != result) {
    const obj23 = { guild: result, style: tmp.badge };
    tmp45Result = tmp45(GuildBadgeV2Default, obj23);
  }
  items8[1] = tmp45Result;
  obj21.children = items8;
  const items9 = [state(metroImportDefault, obj21)];
  const obj24 = { style: tmp.subtitle, children: null };
  const obj22 = {
    variant: "body-md/medium",
    color: "text-default",
    lineClamp: 1,
    style: tmp.name,
    children: server.name,
  };
  tmp11Result4 = PlatformUtils;
  const items10 = [
    tmp45(ServerIcon.ServerIcon, {
      size: "custom",
      style: tmp.subtitleIcon,
      color: nativeDefault.colors.ICON_MUTED,
      accessible: false,
    }),
  ];
  const obj26 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: null };
  const intl5 = util.intl;
  obj26.children = intl5.string(_modDef2689.xDj1c6);
  items10[1] = tmp45(Text_Text.Text, obj26);
  obj24.children = items10;
  items9[1] = state(metroImportDefault, obj24);
  obj20.children = items9;
  items7[1] = state(metroImportDefault, obj20);
  obj16.children = items7;
  const items11 = [state(timestampProducer, obj16), tmp45(ServerActionButton, { server, onAction: onAction.onAction })];
  obj15.children = items11;
  const items12 = [state(metroImportDefault, obj15)];
  const obj27 = { style: tmp.shadow, children: null };
  const items13 = [tmp.card];
  let tmp49 = null != server.bannerUrl;
  if (tmp49) {
    const obj28 = { height: diff - (num2 - DISCOVER_SHORT_WINDOW_ART_HEIGHT) };
    tmp49 = obj28;
  }
  const obj29 = {
    style: items13,
    accessibilityRole: "button",
    accessibilityLabel: joined,
    accessibilityHint: null,
    onPress: null,
    onLayout: null,
    children: null,
  };
  items13[1] = tmp49;
  const intl6 = util.intl;
  obj29.accessibilityHint = intl6.string(_modDef2689.nkweXX);
  obj29.onPress = function onPress() {
    return onProfileOpen(server);
  };
  obj29.onLayout = function onLayout(nativeEvent) {
    return _undefined(nativeEvent.nativeEvent.layout.width);
  };
  let tmp42Result = null;
  if (null != server.bannerUrl) {
    const obj30 = { style: null, children: null };
    const items14 = [tmp.serverBanner];
    const obj31 = { height: roundToNearestPixelResult };
    items14[1] = obj31;
    obj30.style = items14;
    let tmp45Result3 = null;
    if (null != sizedImageAssetURL1) {
      const obj32 = { accessible: false, source: null, style: null, resizeMode: "cover" };
      const obj33 = { uri: sizedImageAssetURL1 };
      obj32.source = obj33;
      obj32.style = tmp.bannerImage;
      tmp45Result3 = tmp45(FastImageDefault, obj32);
    }
    const items15 = [tmp45Result3];
    const obj34 = { pointerEvents: "none", colors: null, locations: null, style: null };
    const tmp18Result = LinearGradientDefault;
    const obj40 = _modDef671(token);
    const items16 = [_modDef671(token).alpha(0).hex(), ,];
    const alphaResult = _modDef671(token).alpha(0);
    const obj42 = _modDef671(token);
    items16[1] = _modDef671(token).alpha(0.9).hex();
    items16[2] = token;
    obj34.colors = items16;
    obj34.locations = result1;
    obj34.style = tmp.image;
    items15[1] = tmp45(tmp18Result, obj34);
    obj30.children = items15;
    tmp42Result = state(metroImportDefault, obj30);
    const alphaResult1 = _modDef671(token).alpha(0.9);
  }
  const items17 = [tmp42Result];
  const items18 = [tmp.body];
  const obj35 = { style: items18, children: null };
  items18[1] = null != server.bannerUrl ? tmp.serverBody : tmp.serverBodyWithoutBanner;
  let tmp45Result4 = null;
  if (tmp20) {
    const obj36 = {
      variant: "body-sm/normal",
      color: "text-default",
      lineClamp: 3,
      onTextLayout: callback,
      children: server.description,
    };
    tmp45Result4 = tmp45(Text_Text.Text, obj36);
  }
  const items19 = [
    tmp45Result4,
    tmp45(DiscoverServerCountsDefault, { members: server.members, online: server.online }),
  ];
  obj35.children = items19;
  items17[1] = state(metroImportDefault, obj35);
  obj29.children = items17;
  obj27.children = state(timestampProducer, obj29);
  items12[1] = tmp45(metroImportDefault, obj27);
  obj14.children = items12;
  return state(metroImportDefault, obj14);
}
function WaterwheelsDiscoverCardContent(entry) {
  entry = entry.entry;
  ({ onGameAdded: dependencyMap, onProfileOpen } = entry);
  const onConnectionOpen = entry.onConnectionOpen;
  let onAction;
  value = undefined;
  const tmp = closure_16();
  const card = entry.card;
  items = [entry, onAction];
  onAction = onConnectionOpen.useCallback((arg0, arg1) => onAction(entry, arg0, arg1), items);
  const items1 = [entry, onProfileOpen];
  const type = card.layout.type;
  if ("game_card" === type) {
    const obj2 = {
      game: card.layout.card,
      gameReason: card.layout.reason,
      attribution: card.layout.attribution,
      onAction,
      onAdded(arg0) {
        return dependencyMap(entry, arg0);
      },
    };
    return closure_12(onAction(18605), obj2);
  } else if ("server_row" === type) {
    const obj3 = { server: card.layout, onAction, onProfileOpen: tmp3 };
    return closure_12(ServerRowCard, obj3);
  } else if ("post" === type) {
    if ("connection" === card.type) {
      const actions = card.actions;
      value = actions.find((type) => type.type === entry(9001).WaterwheelsActionType.OPEN_CONNECTION);
      const obj4 = { style: null, children: null };
      const items2 = [,];
      ({ row: arr4[0], connectionRow: arr4[1] } = tmp);
      obj4.style = items2;
      const obj5 = {
        onPress() {
          let provider;
          if (value != null) {
            provider = value.value.provider;
          }
          return onConnectionOpen(entry, provider);
        },
      };
      obj4.children = closure_12(onAction(18611), obj5);
      return closure_12(closure_7, obj4);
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
      obj.children = closure_12(onAction(18588), obj6);
      return closure_12(closure_7, obj);
    }
  } else if ("carousel" === type) {
    return null;
  }
}
get_ActivityIndicator = fn(17);
const PixelRatio = get_ActivityIndicator.PixelRatio;
({ Platform, Pressable: closure_6, StyleSheet, View: metroImportDefault } = get_ActivityIndicator);
const MAX_ART_REQUEST_WIDTH = fn(18601).MAX_ART_REQUEST_WIDTH;
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const PX_40 = nativeDefault.space.PX_40;
let items = [
  [0.23889, 0.86687, 0.98649],
  [0.23889, 0.83322, 0.94643],
  [0.23889, 0.70422, 0.79286],
];
const createStyles = fn(5244);
let obj2 = {
  shadow: null,
  row: null,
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
  image: null,
  bannerImage: null,
  body: null,
  serverIcon: null,
  serverBanner: null,
  serverBody: null,
  serverBodyWithoutBanner: null,
  connectionRow: null,
};
let merged = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj2.shadow = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
let obj3 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.row = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_12,
  gap: nativeDefault.space.PX_8,
};
let obj4 = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_12,
  gap: nativeDefault.space.PX_8,
};
obj2.header = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.identity = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let obj6 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.identityCopy = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
let obj7 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj2.subtitle = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let size = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
obj2.subtitleIcon = size;
let obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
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
let obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.card = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj2.image = {};
let obj12 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj12.bottom = 1 / PixelRatio.get();
obj2.bannerImage = obj12;
let obj10 = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
let obj11 = {};
obj2.body = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
let obj13 = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
obj2.serverIcon = {
  borderRadius: nativeDefault.radii.md,
  borderWidth: StyleSheet.hairlineWidth,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.serverBanner = { position: "absolute", top: 0, left: 0, right: 0 };
obj2.serverBody = { flex: 1, justifyContent: "flex-end" };
let obj14 = {
  borderRadius: nativeDefault.radii.md,
  borderWidth: StyleSheet.hairlineWidth,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.serverBodyWithoutBanner = { padding: nativeDefault.space.PX_16 };
let obj15 = { padding: nativeDefault.space.PX_16 };
obj2.connectionRow = { paddingVertical: nativeDefault.space.PX_16 };
let closure_16 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverCard.tsx");

export default function WaterwheelsDiscoverCard(entry) {
  _require = entry;
  const obj = {
    fallback: null,
    resetKeys: null,
    onError(arg0) {
      const obj2 = { tags: { feature: "waterwheels_discover", card_type: entry.entry.card.layout.type } };
      return SentryUtilsDefault.captureException(arg0, obj2);
    },
    children: null,
  };
  items = [entry.entry.key];
  obj.resetKeys = items;
  const merged = Object.assign(entry);
  obj.children = closure_12(WaterwheelsDiscoverCardContent, {});
  return closure_12(require("../../../../../_runtime/metro/12151__.js").ErrorBoundary, obj);
}
export { ServerActionButton };
