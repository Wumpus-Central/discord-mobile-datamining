// discord_app/modules/nuf/native/components/SteamContactSyncStep.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import _mod7606 from "../../../../../_runtime/metro/07606__.js";
import _mod7607 from "../../../../../_runtime/metro/07607__.js";
import LocalSvgDefault from "../../../svg/native/LocalSvg.tsx";
import _mod15545 from "../../../../../_runtime/metro/15545__.js";
import SteamContactSyncUtils from "../SteamContactSyncUtils.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";

const require = globalThis.__r;

require = fn;
function SteamHeroMark() {
  const tmp = closure_15(0);
  const obj = native;
  if (obj2.isThemeLight(obj.useThemeContext().theme)) {
    let tmp2Result = _mod7606;
  } else {
    tmp2Result = _mod7607;
  }
  const obj3 = {
    style: tmp.steamMark,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const size = { asset: tmp2Result, width: null, height: null };
  const result = (6 * closure_14) / 5;
  size.width = result;
  size.height = result;
  obj3.children = refs(LocalSvgDefault, size);
  return refs(timestampProducer, obj3);
}
function EclipseHero() {
  const tmp = closure_15(0);
  const obj = {
    style: tmp.hero,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj2 = { style: tmp.eclipse, children: null };
  const obj3 = { style: tmp.discordMark, children: null };
  const size = { asset: _mod15545, width: sum, height: sum };
  obj3.children = refs(LocalSvgDefault, size);
  items = [refs(timestampProducer, obj3)];
  items[1] = refs(timestampProducer, { style: tmp.steamMask, children: refs(SteamHeroMark, {}) });
  obj2.children = items;
  obj.children = closure_1_11(timestampProducer, obj2);
  return refs(timestampProducer, obj);
}
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const RelationshipTypes = fn(1071).RelationshipTypes;
const InviteSendStates = fn(5967).InviteSendStates;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11, Fragment: closure_12 } = jsxProd);
const sum = nativeDefault.space.PX_96 + nativeDefault.space.PX_24;
let closure_14 = (7 * sum) / 8;
const createStyles = fn(5327);
let closure_15 = createStyles.createStyles((arg0) => {
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  const obj = {
    container: { flex: 1, paddingTop: num, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
    content: null,
    header: null,
    hero: null,
    eclipse: null,
    discordMark: null,
    steamMask: null,
    steamMark: null,
    state: null,
    stateIcon: null,
    centered: null,
    stateSteps: null,
    avatar: null,
    steamNameIcon: null,
    stackedInfo: null,
    steamAvatarPlaceholder: null,
    discordIdentity: null,
    discordText: null,
    avatarContainer: null,
    platformBadge: null,
    platformBadgeIcon: null,
    connected: null,
    footer: null,
  };
  const obj2 = { flex: 1, paddingTop: num, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
  obj.content = { flexGrow: 1, padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 };
  const obj3 = { flexGrow: 1, padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 };
  obj.header = { gap: nativeDefault.space.PX_12 };
  const obj4 = { gap: nativeDefault.space.PX_12 };
  obj.hero = { alignItems: "center", paddingVertical: nativeDefault.space.PX_8 };
  const size = { width: (13 * sum) / 8, height: (5 * sum) / 4 };
  obj.eclipse = size;
  const size1 = {
    width: sum,
    height: sum,
    borderRadius: (30 * sum) / 104,
    backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  };
  obj.discordMark = size1;
  const size2 = {
    position: "absolute",
    start: (5 * sum) / 8,
    top: sum / 4,
    width: sum,
    height: sum,
    borderRadius: sum / 2,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
    alignItems: "center",
    justifyContent: "center",
  };
  obj.steamMask = size2;
  const size3 = {
    width: height,
    height,
    borderRadius: height / 2,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  };
  obj.steamMark = size3;
  const obj5 = { alignItems: "center", paddingVertical: nativeDefault.space.PX_8 };
  obj.state = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_20,
    paddingVertical: nativeDefault.space.PX_24,
  };
  const size4 = {
    width: nativeDefault.space.PX_80 + nativeDefault.space.PX_8,
    height: nativeDefault.space.PX_80 + nativeDefault.space.PX_8,
  };
  obj.stateIcon = size4;
  obj.centered = { textAlign: "center" };
  const obj6 = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_20,
    paddingVertical: nativeDefault.space.PX_24,
  };
  obj.stateSteps = {
    padding: nativeDefault.space.PX_16,
    borderRadius: nativeDefault.radii.md,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  const size5 = {
    width: nativeDefault.space.PX_40,
    height: nativeDefault.space.PX_40,
    borderRadius: nativeDefault.space.PX_20,
  };
  obj.avatar = size5;
  const size6 = {
    width: nativeDefault.space.PX_40,
    height: nativeDefault.space.PX_40,
    tintColor: nativeDefault.colors.TEXT_MUTED,
  };
  obj.steamNameIcon = size6;
  const obj7 = {
    padding: nativeDefault.space.PX_16,
    borderRadius: nativeDefault.radii.md,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  obj.stackedInfo = { gap: nativeDefault.space.PX_16 };
  const obj8 = { gap: nativeDefault.space.PX_16 };
  obj.steamAvatarPlaceholder = {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  };
  const obj9 = {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  };
  obj.discordIdentity = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.discordText = { flex: 1 };
  const size7 = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40 };
  obj.avatarContainer = size7;
  const size8 = {
    position: "absolute",
    bottom: -nativeDefault.space.PX_4,
    right: -nativeDefault.space.PX_4,
    width: nativeDefault.space.PX_20,
    height: nativeDefault.space.PX_20,
    borderRadius: nativeDefault.space.PX_10,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    alignItems: "center",
    justifyContent: "center",
  };
  obj.platformBadge = size8;
  const size9 = {
    width: nativeDefault.space.PX_16,
    height: nativeDefault.space.PX_16,
    tintColor: nativeDefault.colors.TEXT_MUTED,
  };
  obj.platformBadgeIcon = size9;
  const obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.connected = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  const obj11 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  obj.footer = {
    flexShrink: 0,
    padding: nativeDefault.space.PX_16,
    paddingBottom: arg0 + nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_12,
  };
  return obj;
});
let closure_18 = noop.memo(function MatchRow(arg0) {
  ({ sent, disabled, onAdd: require } = arg0);
  importDefault = undefined;
  let steamMatchIdentity;
  let suggested_user;
  ({ suggestion, match, start, end } = arg0);
  const tmp = closure_15(0);
  const token = require("useToken").useToken(require("native").modules.mobile.TABLE_ROW_LABEL_TEXT_STYLE);
  const obj = require("useToken");
  const token1 = require("useToken").useToken(require("native").modules.mobile.TABLE_ROW_LABEL_COLOR);
  const obj2 = require("useToken");
  [tmp8, c1] = suggested_user(noop.useState(null), 2);
  const tmp7 = suggested_user(noop.useState(null), 2);
  steamMatchIdentity = require("SteamContactSyncUtils").getSteamMatchIdentity(match, tmp8);
  let username = steamMatchIdentity.displayName;
  if (username == null) {
    username = steamMatchIdentity.username;
  }
  let formatToPlainStringResult = null;
  if (null != steamMatchIdentity.friendSince) {
    const intl = require("util").intl;
    const obj4 = { date: steamMatchIdentity.friendSince };
    formatToPlainStringResult = intl.formatToPlainString(tmp4(tmp3[18])["7B2V7j"], obj4);
  }
  let username2 = formatToPlainStringResult;
  if (null != steamMatchIdentity.displayName) {
    username2 = steamMatchIdentity.username;
  }
  suggested_user = suggestion.suggested_user;
  const obj3 = require("SteamContactSyncUtils");
  items = [RelationshipStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () =>
    RelationshipStore.getRelationshipType(suggested_user.id),
  );
  if (!sent) {
    sent = stateFromStores === RelationshipTypes.PENDING_OUTGOING;
  }
  if (!disabled) {
    disabled = sent;
  }
  if (!disabled) {
    disabled = stateFromStores !== RelationshipTypes.NONE;
  }
  const intl2 = require("util").intl;
  const t = require("util").t;
  const stringResult = intl2.string(sent ? t.dVT149 : t.OYkgVk);
  const tmp2Result = require("initialize");
  const discordMatchIdentity = require("SteamContactSyncUtils").getDiscordMatchIdentity(suggested_user);
  const name = discordMatchIdentity.name;
  let formatToPlainStringResult1 = null;
  if (null != discordMatchIdentity.username) {
    const intl3 = require("util").intl;
    const obj5 = { username: discordMatchIdentity.username };
    formatToPlainStringResult1 = intl3.formatToPlainString(tmp4(tmp3[18])["TNHE/d"], obj5);
  }
  const items1 = [stringResult, , , , ,];
  let formatToPlainStringResult2 = null;
  if (null != steamMatchIdentity.displayName) {
    const intl4 = require("util").intl;
    const obj6 = { name: steamMatchIdentity.displayName };
    formatToPlainStringResult2 = intl4.formatToPlainString(tmp4(tmp3[18]).MYCqlY, obj6);
  }
  items1[1] = formatToPlainStringResult2;
  let formatToPlainStringResult3 = null;
  if (null != steamMatchIdentity.username) {
    const intl5 = require("util").intl;
    const obj7 = { username: steamMatchIdentity.username };
    formatToPlainStringResult3 = intl5.formatToPlainString(tmp4(tmp3[18]).oGho4N, obj7);
  }
  items1[2] = formatToPlainStringResult3;
  items1[3] = formatToPlainStringResult;
  let formatToPlainStringResult4 = null;
  if (null != name) {
    const intl6 = require("util").intl;
    const obj8 = { name };
    formatToPlainStringResult4 = intl6.formatToPlainString(tmp4(tmp3[18]).cu1gOC, obj8);
  }
  items1[4] = formatToPlainStringResult4;
  items1[5] = formatToPlainStringResult1;
  const found = items1.filter(Boolean);
  const joined = found.join(", ");
  const obj9 = {
    start,
    end,
    label: null,
    labelLineClamp: 1,
    disabled: null,
    accessibilityLabel: null,
    trailing: null,
    onPress: null,
  };
  const obj10 = { style: tmp.stackedInfo, children: null };
  let tmp22Result = null;
  if (steamMatchIdentity.hasIdentity) {
    const obj11 = { style: tmp.discordIdentity, children: null };
    const obj12 = {
      style: tmp.avatarContainer,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    if (null != steamMatchIdentity.avatarURL) {
      const obj13 = {
        source: null,
        style: null,
        resizeMode: "cover",
        onError: null,
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
      };
      const obj14 = { uri: steamMatchIdentity.avatarURL };
      obj13.source = obj14;
      obj13.style = tmp.avatar;
      obj13.onError = function onError() {
        return _undefined(steamMatchIdentity.avatarURL);
      };
      let tmp21Result = closure_10(tmp4(tmp3[21]), obj13);
    } else {
      const obj15 = { style: null, children: null };
      const items2 = [,];
      ({ avatar: arr3[0], steamAvatarPlaceholder: arr3[1] } = tmp);
      obj15.style = items2;
      const obj16 = {
        source: require("../../../../../_runtime/metro/07605__.js"),
        style: tmp.steamNameIcon,
        resizeMode: "contain",
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
      };
      obj15.children = closure_10(tmp4(tmp3[21]), obj16);
      tmp21Result = closure_10(closure_6, obj15);
      const tmp4Result = tmp4(tmp3[21]);
    }
    const items3 = [tmp21Result];
    let tmp21Result7 = null;
    if (null != steamMatchIdentity.avatarURL) {
      const obj17 = { style: tmp.platformBadge, children: null };
      const obj18 = {
        source: require("../../../../../_runtime/metro/07605__.js"),
        style: tmp.platformBadgeIcon,
        resizeMode: "contain",
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
      };
      obj17.children = closure_10(tmp4(tmp3[21]), obj18);
      tmp21Result7 = closure_10(closure_6, obj17);
      const tmp4Result4 = tmp4(tmp3[21]);
    }
    items3[1] = tmp21Result7;
    obj12.children = items3;
    const items4 = [closure_11(closure_6, obj12)];
    const obj19 = { style: tmp.discordText, children: null };
    let tmp21Result8 = null;
    if (null != username) {
      const obj20 = { variant: token, color: token1, lineClamp: 1, includeFontPadding: true, children: username };
      tmp21Result8 = closure_10(require("Text/Text").Text, obj20);
    }
    const items5 = [tmp21Result8];
    let tmp21Result9 = null;
    if (null != username2) {
      const obj21 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, children: username2 };
      tmp21Result9 = closure_10(require("Text/Text").Text, obj21);
    }
    items5[1] = tmp21Result9;
    obj19.children = items5;
    items4[1] = closure_11(closure_6, obj19);
    obj11.children = items4;
    tmp22Result = closure_11(closure_6, obj11);
  }
  const items6 = [tmp22Result];
  const obj22 = { style: tmp.discordIdentity, children: null };
  const obj23 = {
    style: tmp.avatarContainer,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj24 = {
    source: null,
    style: null,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
  };
  const tmp2Result2 = require("SteamContactSyncUtils");
  const tmp4Result5 = require("FastImage");
  obj24.source = require("AvatarUtils").getUserAvatarSource(suggested_user, false, 40);
  obj24.style = tmp.avatar;
  const items7 = [closure_10(tmp4Result5, obj24)];
  const obj25 = { style: tmp.platformBadge, children: null };
  const tmp4Result6 = require("AvatarUtils");
  obj25.children = closure_10(require("ClydeIcon").ClydeIcon, {
    size: "xxs",
    color: require("native").colors.TEXT_MUTED,
    accessible: false,
  });
  items7[1] = closure_10(closure_6, obj25);
  obj23.children = items7;
  const items8 = [closure_11(closure_6, obj23)];
  const obj27 = { style: tmp.discordText, children: null };
  let tmp21Result10 = null;
  if (null != name) {
    const obj28 = { variant: token, color: token1, lineClamp: 1, includeFontPadding: true, children: name };
    tmp21Result10 = closure_10(require("Text/Text").Text, obj28);
  }
  const items9 = [tmp21Result10];
  let tmp21Result11 = null;
  if (null != formatToPlainStringResult1) {
    const obj29 = {
      variant: "body-sm/normal",
      color: "text-muted",
      lineClamp: 1,
      children: formatToPlainStringResult1,
    };
    tmp21Result11 = closure_10(require("Text/Text").Text, obj29);
  }
  items9[1] = tmp21Result11;
  obj27.children = items9;
  items8[1] = closure_11(closure_6, obj27);
  obj22.children = items8;
  items6[1] = closure_11(closure_6, obj22);
  obj10.children = items6;
  obj9.label = closure_11(closure_6, obj10);
  obj9.disabled = disabled;
  obj9.accessibilityLabel = joined;
  if (sent) {
    const obj30 = {
      sendState: InviteSendStates.SENT,
      onPressSend() {
        return _require(suggested_user.id);
      },
    };
    let tmp21Result12 = closure_10(tmp4(tmp3[26]), obj30);
  } else {
    const obj31 = {
      accessibilityRole: "none",
      text: stringResult,
      variant: "secondary",
      size: "sm",
      disabled,
      onPress() {
        return _require(suggested_user.id);
      },
    };
    tmp21Result12 = closure_10(require("components/Button/Button").Button, obj31);
  }
  obj9.trailing = tmp21Result12;
  obj9.onPress = function onPress() {
    return _require(suggested_user.id);
  };
  return closure_10(require("TableRow").TableRow, obj9);
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/nuf/native/components/SteamContactSyncStep.tsx");

export default function SteamContactSyncStep(route) {
  let status;
  let ref1;
  let friend_suggestions;
  let hasItem;
  let stringResult3;
  const rect = status(1636)();
  let tmp3 = closure_15(rect.bottom, rect.top);
  const tmp4 = status(15547)(route.route.params.onComplete);
  _require = tmp4;
  items = [friend_suggestions];
  const items1 = [,];
  ({ selected: arr2[0], sent: arr2[1] } = tmp4);
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () =>
      SteamContactSyncUtils.countSteamContactSyncAddableFriends(closure_0.selected, closure_0.sent, (arg0) =>
        relationshipType.getRelationshipType(arg0),
      ),
    items1,
  );
  status = tmp4.status;
  const result = tmp4.result;
  dependencyMap = result;
  let ref = ref1.useRef(null);
  ref1 = ref1.useRef(null);
  const ref2 = ref1.useRef(null);
  let obj = require("initialize");
  const isScreenReaderEnabled = require("useIsScreenReaderEnabled").useIsScreenReaderEnabled();
  friend_suggestions = undefined;
  if (result != null) {
    friend_suggestions = result.friend_suggestions;
  }
  if (friend_suggestions == null) {
    friend_suggestions = [];
  }
  const items2 = ["ok", "sending", "send_failed"];
  hasItem = items2.includes(status);
  if (hasItem) {
    hasItem = friend_suggestions.length > 0;
  }
  let tmp12 = "intro" === status;
  if (!tmp12) {
    tmp12 = "not_connected" === status;
  }
  let str2 = "exhausted";
  let tmp13 = "exhausted" === status;
  if (!tmp13) {
    tmp13 = "failed" === status && !tmp4.canRetry;
    const tmp14 = "failed" === status && !tmp4.canRetry;
  }
  const obj4 = {
    linking: null,
    saving_settings: null,
    searching: null,
    ok: null,
    private: null,
    rate_limited: null,
    failed: null,
    settings_failed: null,
    exhausted: null,
    synced: null,
    send_failed: null,
    sending: null,
  };
  const items3 = [status(2207).mHSHxr, status(2207).HjYonM];
  obj4.linking = items3;
  const items4 = [status(2207).xqdwvV, status(2207).LhrX2c];
  obj4.saving_settings = items4;
  const items5 = [status(2207)["SH0Ox/"], status(2207).C09pN7];
  obj4.searching = items5;
  const items6 = [status(2207)["+xCooa"]];
  let allMatchesFiltered;
  if (result != null) {
    allMatchesFiltered = result.allMatchesFiltered;
  }
  let tmpResult = status(2207);
  items6[1] = allMatchesFiltered ? tmpResult.qx6Ati : tmpResult["1wIT4G"];
  obj4.ok = items6;
  const items7 = [status(2207)["3UcyRs"], status(2207).ATnSMN];
  obj4.private = items7;
  const items8 = [status(2207).huOqGt, status(2207).mkAWL4];
  obj4.rate_limited = items8;
  const items9 = [status(2207)["H/iW7+"], status(2207).ypQt8y];
  obj4.failed = items9;
  const items10 = [status(2207)["H/iW7+"], status(2207)["5vL4AB"]];
  obj4.settings_failed = items10;
  const items11 = [status(2207).Ib33Zx, status(2207).ujkMbv];
  obj4.exhausted = items11;
  const items12 = [status(2207).P1RWr3, status(2207).exvUoJ];
  obj4.synced = items12;
  const items13 = [status(2207)["H/iW7+"], status(2207).wz4TgF];
  obj4.send_failed = items13;
  const items14 = [status(2207).zWzOIQ, status(2207).lVEcDQ];
  obj4.sending = items14;
  let intl = tmp5(1114).intl;
  if (tmp12) {
    let stringResult = intl.string(tmp(2207)["YDd/RG"]);
  } else if (hasItem) {
    const obj5 = { count: friend_suggestions.length };
    stringResult = intl.formatToPlainString(tmp(2207).QWWdRE, obj5);
  } else {
    let tmp17 = str2;
    if (!tmp13) {
      tmp17 = status;
    }
    stringResult = intl.string(obj4[tmp17][0]);
  }
  const intl2 = tmp5(1114).intl;
  const string = intl2.string;
  if (tmp12) {
    let stringResult1 = string(tmp(2207).KANwqr);
  } else if (hasItem) {
    let truncated;
    if (result != null) {
      truncated = result.truncated;
    }
    const tmpResult2 = tmp(2207);
    string(truncated ? tmpResult2["5CIkdG"] : tmpResult2.lVEcDQ);
  } else {
    if (!tmp13) {
      str2 = status;
    }
    stringResult1 = string(obj4[str2][1]);
  }
  if ("send_failed" === status) {
    const intl4 = tmp5(1114).intl;
    stringResult3 = intl4.string(tmp(2207).wz4TgF);
  } else if ("not_connected" === status) {
    const intl3 = tmp5(1114).intl;
    const _HermesInternal2 = HermesInternal;
    stringResult3 = "" + stringResult + ". " + stringResult1 + " " + intl3.string(tmp(2207)["3ZLAT/"]);
  } else {
    const _HermesInternal = HermesInternal;
    stringResult3 = "" + stringResult + ". " + stringResult1;
  }
  if ("searching" !== status) {
    if ("linking" !== status) {
      if ("sending" !== status) {
        if ("private" === status) {
          let MagnifyingGlassIcon = tmp5(6915).LockIcon;
        } else if ("rate_limited" === status) {
          MagnifyingGlassIcon = tmp5(6073).ClockIcon;
        } else if ("ok" === status) {
          MagnifyingGlassIcon = tmp5(9526).SteamNeutralIcon;
        } else {
          if ("synced" !== status) {
            if ("saving_settings" !== status) {
              MagnifyingGlassIcon = tmp5(7075).CircleXIcon;
            }
          }
          MagnifyingGlassIcon = tmp5(12621).RefreshIcon;
        }
      }
      const items15 = [isScreenReaderEnabled];
      const focusEffect = tmp5(1509).useFocusEffect(
        obj2.useCallback(() => {
          if (isScreenReaderEnabled) {
            const _setTimeout = setTimeout;
            const timeout = setTimeout(() => closure_0(c2[38]).setAccessibilityFocus({ ref }), 300);
            return () => clearTimeout(closure_0);
          }
        }, items15),
      );
      const items16 = [hasItem, isScreenReaderEnabled, status, stringResult3, tmp4.sent.size];
      const effect = obj2.useEffect(() => {
        if (isScreenReaderEnabled) {
          if (obj.shouldAnnounceSteamContactSyncStatus(status, hasItem, ref.sent.size)) {
            if (tmpResult.isAndroid()) {
              ref = SteamContactSyncUtils.getSteamContactSyncFocusRef(status, ref1, ref2);
              const _setTimeout = setTimeout;
              const timeout = setTimeout(() => ref(c2[38]).setAccessibilityFocus({ ref }), 400);
              return () => clearTimeout(closure_1);
            } else {
              const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
              AccessibilityAnnouncer.announce(stringResult3, "polite");
            }
            tmpResult = PlatformUtils;
          }
          obj = SteamContactSyncUtils;
        }
      }, items16);
      ref = obj2.useRef(0);
      const items17 = [isScreenReaderEnabled, status, tmp4.sent.size];
      const effect1 = obj2.useEffect(() => {
        if ("sending" !== status) {
          let tmp3 = isScreenReaderEnabled;
          if (isScreenReaderEnabled) {
            tmp3 = closure_0.sent.size > ref.current;
          }
          if (tmp3) {
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            const intl = util.intl;
            AccessibilityAnnouncer.announce(intl.string(util.t.H0Ql7N), "polite");
          }
          ref.current = closure_0.sent.size;
        }
      }, items17);
      if (!tmp12) {
        if ("linking" !== status) {
          if (hasItem) {
            if (stateFromStores > 0) {
              const obj6 = { text: null, onPress: null };
              const intl8 = tmp5(1114).intl;
              const obj7 = { count: stateFromStores };
              obj6.text = intl8.formatToPlainString(tmp(2207).QavLSs, obj7);
              obj6.onPress = tmp4.addFriends;
              let obj10 = obj6;
            }
          }
          if ("synced" === status) {
            const obj8 = { text: null, onPress: null };
            const intl7 = tmp5(1114).intl;
            obj8.text = intl7.string(tmp(2207).SrECX3);
            obj8.onPress = tmp4.retry;
            obj10 = obj8;
          } else {
            if ("private" !== status) {
              const obj9 = { text: null, onPress: null };
              const intl6 = tmp5(1114).intl;
              obj9.text = intl6.string(tmp(2207)["7BaW5X"]);
              obj9.onPress = function onPress() {
                return closure_0.continueOnboarding();
              };
              obj10 = obj9;
            }
            if (tmp4.canRetry) {
              obj10 = { text: null, onPress: null };
              const intl5 = tmp5(1114).intl;
              obj10.text = intl5.string(tmp(2207).FlyRVl);
              obj10.onPress = tmp4.retry;
            }
          }
        }
        if (!tmp12) {
          if ("linking" !== status) {
            if (hasItem) {
              if (stateFromStores > 0) {
                const intl11 = tmp5(1114).intl;
                if (tmp4.sent.size > 0) {
                  let G7eYNa = tmp(2207)["7BaW5X"];
                } else {
                  G7eYNa = tmp(2207).G7eYNa;
                }
                intl11.string(G7eYNa);
              }
            }
            if ("private" !== status) {
              if ("failed" !== status) {
                const intl10 = tmp5(1114).intl;
                let stringResult5 = intl10.string(tmp(2207)["7BaW5X"]);
              }
              stringResult5 = null;
            }
          }
          const obj11 = { style: tmp3.container, children: null };
          const obj12 = { contentContainerStyle: tmp3.content, children: null };
          if (!tmp12) {
            if (!hasItem) {
              const obj13 = { style: tmp3.state, children: null };
              if ("linking" === status) {
                let tmp36Result = tmp36(SteamHeroMark, {});
              } else {
                const obj14 = {
                  accessible: false,
                  accessibilityElementsHidden: true,
                  importantForAccessibility: "no-hide-descendants",
                  children: null,
                };
                const obj15 = {
                  size: "custom",
                  style: tmp3.stateIcon,
                  color: tmp(575).colors.ICON_MUTED,
                  accessible: false,
                };
                obj14.children = tmp36(MagnifyingGlassIcon, obj15);
                tmp36Result = tmp36(tmp35, obj14);
              }
              const items18 = [tmp36Result, , ,];
              const obj16 = {
                ref,
                variant: "heading-xxl/semibold",
                color: "text-strong",
                style: tmp3.centered,
                children: stringResult,
              };
              items18[1] = tmp36(tmp5(5855).Heading, obj16);
              const obj17 = {
                ref: ref1,
                variant: "body-md/normal",
                color: "text-subtle",
                style: tmp3.centered,
                children: stringResult1,
              };
              items18[2] = tmp36(tmp5(5855).Text, obj17);
              let tmp36Result6 = null;
              if ("private" === status) {
                const obj18 = { style: tmp3.stateSteps, children: null };
                const obj19 = { variant: "body-sm/normal", color: "text-subtle", children: null };
                const intl13 = tmp5(1114).intl;
                obj19.children = intl13.string(tmp(2207).ruXIIJ);
                obj18.children = tmp36(tmp5(5855).Text, obj19);
                tmp36Result6 = tmp36(tmp35, obj18);
              }
              items18[3] = tmp36Result6;
              obj13.children = items18;
              obj12.children = closure_11(tmp35, obj13);
              const items19 = [tmp36(tmp37, obj12)];
              const obj20 = { style: tmp3.footer, children: null };
              const obj21 = {
                variant: "primary",
                size: "lg",
                text: null,
                onPress: null,
                disabled: null,
                loading: null,
              };
              ({ text: obj34.text, onPress: obj34.onPress } = obj10);
              let tmp49 = tmp48;
              if ("sending" !== status) {
                tmp49 = "linking" === status;
              }
              obj21.disabled = tmp49;
              let tmp50 = tmp48;
              if ("sending" !== status) {
                tmp50 = "linking" === status;
              }
              obj21.loading = tmp50;
              const items20 = [tmp36(tmp5(5869).Button, obj21)];
              let tmp36Result7 = null;
              if (null != stringResult5) {
                const obj22 = {
                  variant: "secondary",
                  size: "lg",
                  text: stringResult5,
                  disabled: tmp48,
                  onPress() {
                    return closure_0.continueOnboarding();
                  },
                };
                tmp36Result7 = tmp36(tmp5(5869).Button, obj22);
              }
              items20[1] = tmp36Result7;
              obj20.children = items20;
              items19[1] = closure_11(tmp35, obj20);
              obj11.children = items19;
              return closure_11(tmp35, obj11);
            }
          }
          const obj23 = { style: tmp3.header, children: null };
          let tmp34Result = null;
          if (hasItem) {
            const obj24 = { style: tmp3.connected, children: null };
            const items21 = [tmp36(tmp5(9526).SteamNeutralIcon, { size: "sm", accessible: false })];
            const obj25 = { variant: "body-sm/medium", color: "text-muted", children: null };
            const intl14 = tmp5(1114).intl;
            obj25.children = intl14.string(tmp(2207).zRaFky);
            items21[1] = tmp36(tmp5(5855).Text, obj25);
            obj24.children = items21;
            tmp34Result = closure_11(tmp35, obj24);
          }
          const items22 = [tmp34Result, , , ,];
          const obj26 = { ref, variant: "heading-xxl/semibold", color: "text-strong", children: stringResult };
          items22[1] = ref(tmp5(5855).Heading, obj26);
          const obj27 = { ref: ref1, variant: "body-md/normal", color: "text-subtle", children: stringResult1 };
          items22[2] = ref(tmp5(5855).Text, obj27);
          let tmp36Result8 = null;
          if ("not_connected" === status) {
            const obj28 = { ref: ref2, variant: "body-sm/normal", color: "text-feedback-critical", children: null };
            const intl15 = tmp5(1114).intl;
            obj28.children = intl15.string(tmp(2207)["3ZLAT/"]);
            tmp36Result8 = tmp36(tmp5(5855).Text, obj28);
          }
          items22[3] = tmp36Result8;
          let tmp36Result9 = null;
          if (tmp23) {
            const obj29 = { ref: ref2, variant: "body-sm/normal", color: "text-feedback-critical", children: null };
            const intl16 = tmp5(1114).intl;
            obj29.children = intl16.string(tmp(2207).wz4TgF);
            tmp36Result9 = tmp36(tmp5(5855).Text, obj29);
          }
          items22[4] = tmp36Result9;
          obj23.children = items22;
          const items23 = [closure_11(isScreenReaderEnabled, obj23)];
          if (tmp12) {
            let tmp36Result10 = tmp36(EclipseHero, {});
          } else {
            const obj30 = { children: null };
            const obj31 = {
              hasIcons: false,
              children: friend_suggestions.map((suggestion, index) => {
                const obj = {
                  suggestion,
                  match: null,
                  start: null,
                  end: null,
                  sent: null,
                  disabled: null,
                  onAdd: null,
                };
                let steam_matches;
                if (_undefined != null) {
                  steam_matches = _undefined.steam_matches;
                }
                obj.match = SteamContactSyncUtils.findSteamMatch(steam_matches, suggestion.suggested_user.id);
                obj.start = 0 === index;
                obj.end = index === friend_suggestions.length - 1;
                const sent = closure_0.sent;
                obj.sent = sent.has(suggestion.suggested_user.id);
                let tmp6 = "linking" === status;
                if (!tmp6) {
                  tmp6 = "saving_settings" === status;
                }
                if (!tmp6) {
                  tmp6 = "searching" === status;
                }
                if (!tmp6) {
                  tmp6 = "sending" === status;
                }
                obj.disabled = tmp6;
                obj.onAdd = closure_0.addFriend;
                return refs(closure_18, obj, suggestion.suggested_user.id);
              }),
            };
            const items24 = [tmp36(tmp5(7043).TableRowGroup, obj31)];
            const obj32 = { variant: "body-xs/normal", color: "text-muted", children: null };
            const intl17 = tmp5(1114).intl;
            obj32.children = intl17.string(tmp(2207)["e1L+ui"]);
            items24[1] = tmp36(tmp5(5855).Text, obj32);
            obj30.children = items24;
            tmp36Result10 = closure_11(closure_12, obj30);
          }
          const obj33 = { children: null };
          items23[1] = tmp36Result10;
          obj33.children = items23;
          closure_11(closure_12, obj33);
        }
        const intl12 = tmp5(1114).intl;
        stringResult5 = intl12.string(tmp(2207).X14dsP);
      }
      const obj35 = { text: null, onPress: null };
      const intl9 = tmp5(1114).intl;
      obj35.text = intl9.string(tmp(2207).SlVYOX);
      obj35.onPress = tmp4.connect;
      obj10 = obj35;
      const tmp5Result = tmp5(1509);
    }
  }
  MagnifyingGlassIcon = tmp5(7517).MagnifyingGlassIcon;
  const obj3 = require("useIsScreenReaderEnabled");
}
