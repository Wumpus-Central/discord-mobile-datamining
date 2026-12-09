// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import SentryUtilsDefault from "../../../../utils/SentryUtils.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import ImageProxyUtils from "../../../image_proxy/ImageProxyUtils.tsx";
import _modDef2685 from "../../Waterwheels.messages.js";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../../_runtime/05752_LinearGradient.js";
import useScaledTextLineHeight from "../../../screen/native/useScaledTextLineHeight.android.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import _mod7587 from "../../../../../discord_common/js/packages/flash-list/index.js";
import WaterwheelsCardTypes from "../../cards/WaterwheelsCardTypes.tsx";
import GuildBadgeV2Default from "../../../guild/native/GuildBadgeV2.tsx";
import ServerIcon from "../../../../design/components/Icon/native/redesign/generated/ServerIcon.tsx";
import selectDiscoverServerAction from "../selectDiscoverServerAction.tsx";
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
  const tmp13 = _slicedToArray(_mod7587.useRecyclingState(3, items), 2);
  closure_3 = tmp14;
  const scaledTextLineHeight = useScaledTextLineHeight.useScaledTextLineHeight("body-sm/normal");
  const scaledTextLineHeight1 = useScaledTextLineHeight.useScaledTextLineHeight("body-xs/medium");
  const token = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOW);
  let str = server.description;
  if (str == null) {
    str = "";
  }
  const tmp19 = str.trim().length > 0;
  let num = 0;
  if (tmp19) {
    num = tmp13[0];
  }
  let num2 = 140;
  const sum = nativeDefault.space.PX_192 + (scaledTextLineHeight - 18) * num + scaledTextLineHeight1;
  if (1 === num) {
    num2 = c14;
  }
  const diff = sum - 16;
  let tmp23 = items[Math.max(Math, 0, num - 1)];
  if (0 === num) {
    const sum1 = c14 + scaledTextLineHeight;
    const _Math2 = Math;
    const sum2 = c14 * tmp22[0][2] + scaledTextLineHeight;
    const diff1 = diff - nativeDefault.space.PX_12 - scaledTextLineHeight1;
    const bound = Math.min(sum2, diff1 - nativeDefault.space.PX_8);
    const items1 = [(c14 * tmp22[0][0] + scaledTextLineHeight) / sum1, ,];
    const _Math3 = Math;
    items1[1] = Math.min(c14 * tmp22[0][1] + scaledTextLineHeight, bound) / sum1;
    items1[2] = bound / sum1;
    tmp23 = items1;
    num2 = sum1;
  }
  let roundToNearestPixelResult = num2;
  if (tmp11Result.isAndroid()) {
    roundToNearestPixelResult = PixelRatio.roundToNearestPixel(num2);
  }
  const items2 = [tmp13[1]];
  let sizedImageAssetURL = null;
  const callback = noop.useCallback((nativeEvent) => {
    if (nativeEvent.nativeEvent.lines.length > 0) {
      const _Math = Math;
      closure_3(Math.min(3, nativeEvent.nativeEvent.lines.length));
    }
  }, items2);
  if (null != server.bannerUrl) {
    sizedImageAssetURL = null;
    if (tmp10 > 0) {
      const obj9 = { size: null };
      let _Math = Math;
      obj9.size = Math.min(tmp10, MAX_ART_REQUEST_WIDTH);
      sizedImageAssetURL = ImageProxyUtils.getSizedImageAssetURL(server.bannerUrl, obj9);
      const tmp11Result2 = ImageProxyUtils;
    }
  }
  const items3 = [, , ,];
  ({ name: arr3[0], description: arr3[1] } = server);
  let formatToPlainStringResult = null;
  if (Number.isFinite(server.online)) {
    formatToPlainStringResult = null;
    if (server.online >= 0) {
      const intl = util.intl;
      const obj10 = { membersOnline: server.online };
      formatToPlainStringResult = intl.formatToPlainString(util.t["LC+S+m"], obj10);
    }
  }
  items3[2] = formatToPlainStringResult;
  let formatToPlainStringResult1 = null;
  if (Number.isFinite(server.members)) {
    formatToPlainStringResult1 = null;
    if (server.members >= 0) {
      const intl2 = util.intl;
      const obj11 = { count: server.members };
      formatToPlainStringResult1 = intl2.formatToPlainString(util.t.zRl6XR, obj11);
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
  const obj12 = { style: tmp.row, children: null };
  const obj13 = { style: tmp.header, children: null };
  const obj14 = {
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
  items4[1] = intl3.string(_modDef2685.xDj1c6);
  obj14.accessibilityLabel = items4.join(", ");
  const intl4 = util.intl;
  obj14.accessibilityHint = intl4.string(_modDef2685.nkweXX);
  obj14.onPress = function onPress() {
    return onProfileOpen(server);
  };
  if (null != server.iconUrl) {
    const obj15 = { accessible: false, source: null, style: null };
    const obj16 = { uri: server.iconUrl };
    obj15.source = obj16;
    const items5 = [,];
    ({ icon: arr6[0], serverIcon: arr6[1] } = tmp);
    obj15.style = items5;
    let tmp36 = application_id(FastImageDefault, obj15);
    let tmp35 = application_id;
  } else {
    tmp35 = application_id;
    const obj17 = { style: null };
    const items6 = [,];
    ({ icon: arr5[0], serverIcon: arr5[1] } = tmp);
    obj17.style = items6;
    tmp36 = application_id(metroImportDefault, obj17);
  }
  const items7 = [tmp36];
  const obj18 = { style: tmp.identityCopy, children: null };
  const obj19 = { style: tmp.title, children: null };
  const items8 = [
    tmp35(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-default",
      lineClamp: 1,
      style: tmp.name,
      children: server.name,
    }),
  ];
  let tmp35Result = null;
  if (null != result) {
    const obj21 = { guild: result, style: tmp.badge };
    tmp35Result = tmp35(GuildBadgeV2Default, obj21);
  }
  items8[1] = tmp35Result;
  obj19.children = items8;
  const items9 = [state(metroImportDefault, obj19)];
  const obj22 = { style: tmp.subtitle, children: null };
  const obj20 = {
    variant: "body-md/medium",
    color: "text-default",
    lineClamp: 1,
    style: tmp.name,
    children: server.name,
  };
  tmp11Result = PlatformUtils;
  const items10 = [
    tmp35(ServerIcon.ServerIcon, {
      size: "custom",
      style: tmp.subtitleIcon,
      color: nativeDefault.colors.ICON_MUTED,
      accessible: false,
    }),
  ];
  const obj24 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: null };
  const intl5 = util.intl;
  obj24.children = intl5.string(_modDef2685.xDj1c6);
  items10[1] = tmp35(Text_Text.Text, obj24);
  obj22.children = items10;
  items9[1] = state(metroImportDefault, obj22);
  obj18.children = items9;
  items7[1] = state(metroImportDefault, obj18);
  obj14.children = items7;
  const items11 = [state(timestampProducer, obj14), tmp35(ServerActionButton, { server, onAction: onAction.onAction })];
  obj13.children = items11;
  const items12 = [state(metroImportDefault, obj13)];
  const obj25 = { style: tmp.shadow, children: null };
  const items13 = [tmp.card];
  let tmp39 = null != server.bannerUrl;
  if (tmp39) {
    const obj26 = { height: diff };
    tmp39 = obj26;
  }
  const obj27 = {
    style: items13,
    accessibilityRole: "button",
    accessibilityLabel: joined,
    accessibilityHint: null,
    onPress: null,
    onLayout: null,
    children: null,
  };
  items13[1] = tmp39;
  const intl6 = util.intl;
  obj27.accessibilityHint = intl6.string(_modDef2685.nkweXX);
  obj27.onPress = function onPress() {
    return onProfileOpen(server);
  };
  obj27.onLayout = function onLayout(nativeEvent) {
    return _undefined(nativeEvent.nativeEvent.layout.width);
  };
  let tmp32Result = null;
  if (null != server.bannerUrl) {
    const obj28 = { style: null, children: null };
    const items14 = [tmp.serverBanner];
    const obj29 = { height: roundToNearestPixelResult };
    items14[1] = obj29;
    obj28.style = items14;
    let tmp35Result3 = null;
    if (null != sizedImageAssetURL) {
      const obj30 = { accessible: false, source: null, style: null, resizeMode: "cover" };
      const obj31 = { uri: sizedImageAssetURL };
      obj30.source = obj31;
      obj30.style = tmp.bannerImage;
      tmp35Result3 = tmp35(FastImageDefault, obj30);
    }
    const items15 = [tmp35Result3];
    const obj32 = { pointerEvents: "none", colors: null, locations: null, style: null };
    const tmp17Result = LinearGradientDefault;
    const obj36 = _modDef671(token);
    const items16 = [_modDef671(token).alpha(0).hex(), ,];
    const alphaResult = _modDef671(token).alpha(0);
    const obj38 = _modDef671(token);
    items16[1] = _modDef671(token).alpha(0.9).hex();
    items16[2] = token;
    obj32.colors = items16;
    obj32.locations = tmp23;
    obj32.style = tmp.image;
    items15[1] = tmp35(tmp17Result, obj32);
    obj28.children = items15;
    tmp32Result = state(metroImportDefault, obj28);
    const alphaResult1 = _modDef671(token).alpha(0.9);
  }
  const items17 = [tmp32Result];
  const items18 = [tmp.body];
  const obj33 = { style: items18, children: null };
  items18[1] = null != server.bannerUrl ? tmp.serverBody : tmp.serverBodyWithoutBanner;
  let tmp35Result4 = null;
  if (tmp19) {
    const obj34 = {
      variant: "body-sm/normal",
      color: "text-default",
      lineClamp: 3,
      onTextLayout: callback,
      children: server.description,
    };
    tmp35Result4 = tmp35(Text_Text.Text, obj34);
  }
  const items19 = [
    tmp35Result4,
    tmp35(DiscoverServerCountsDefault, { members: server.members, online: server.online }),
  ];
  obj33.children = items19;
  items17[1] = state(metroImportDefault, obj33);
  obj27.children = items17;
  obj25.children = state(timestampProducer, obj27);
  items12[1] = tmp35(metroImportDefault, obj25);
  obj12.children = items12;
  return state(metroImportDefault, obj12);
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
    return closure_12(onAction(18498), obj2);
  } else if ("server_row" === type) {
    const obj3 = { server: card.layout, onAction, onProfileOpen: tmp3 };
    return closure_12(ServerRowCard, obj3);
  } else if ("post" === type) {
    if ("connection" === card.type) {
      const actions = card.actions;
      value = actions.find((type) => type.type === entry(8949).WaterwheelsActionType.OPEN_CONNECTION);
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
      obj4.children = closure_12(onAction(18504), obj5);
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
      obj.children = closure_12(onAction(18482), obj6);
      return closure_12(closure_7, obj);
    }
  } else if ("carousel" === type) {
    return null;
  }
}
get_ActivityIndicator = fn(17);
const PixelRatio = get_ActivityIndicator.PixelRatio;
({ Platform, Pressable: closure_6, StyleSheet, View: metroImportDefault } = get_ActivityIndicator);
const MAX_ART_REQUEST_WIDTH = fn(18495).MAX_ART_REQUEST_WIDTH;
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const PX_40 = nativeDefault.space.PX_40;
let c14 = 148;
let items = [
  [0.23889, 0.86687, 0.98649],
  [0.23889, 0.83322, 0.94643],
  [0.23889, 0.70422, 0.79286],
];
const createStyles = fn(5204);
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
  return closure_12(require("../../../../../_runtime/metro/12079__.js").ErrorBoundary, obj);
}
export { ServerActionButton };
