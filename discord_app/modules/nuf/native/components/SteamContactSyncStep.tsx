// discord_app/modules/nuf/native/components/SteamContactSyncStep.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import TableCheckboxRow from "../../../../design/components/TableRow/native/TableCheckboxRow.native.tsx";
import TableRow from "../../../../design/components/TableRow/native/TableRow.native.tsx";
import _mod7675 from "../../../../../_runtime/metro/07675__.js";
import _mod7676 from "../../../../../_runtime/metro/07676__.js";
import _mod7677 from "../../../../../_runtime/metro/07677__.js";
import ClydeIcon from "../../../../design/components/Icon/native/redesign/generated/ClydeIcon.tsx";
import SteamFriendMatchingExperimentDefault from "../SteamFriendMatchingExperiment.tsx";
import LocalSvgDefault from "../../../svg/native/LocalSvg.tsx";
import _mod15744 from "../../../../../_runtime/metro/15744__.js";
import SteamContactSyncUtils from "../SteamContactSyncUtils.tsx";
import useSteamContactSyncDefault from "../useSteamContactSync.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";

const AvatarUtilsDefault = tmp3(1419);
const _modDef2240 = tmp3(2240);
const FastImageDefault = tmp3(6121);
const InviteButtonDefault = tmp3(10992);
require = fn;
function SteamHeroMark() {
  const tmp = closure_15(0);
  const obj = native;
  if (obj2.isThemeLight(obj.useThemeContext().theme)) {
    let tmp2Result = _mod7676;
  } else {
    tmp2Result = _mod7677;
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
function EclipseHero(landing) {
  let flag = landing.landing;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_15(0);
  const obj = {
    style: flag ? tmp.introHero : tmp.hero,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj2 = { style: tmp.eclipse, children: null };
  const obj3 = { style: tmp.discordMark, children: null };
  const size = { asset: _mod15744, width: sum, height: sum };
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
const InviteSendStates = fn(6037).InviteSendStates;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11, Fragment: closure_12 } = jsxProd);
const sum = nativeDefault.space.PX_96 + nativeDefault.space.PX_24;
let closure_14 = (7 * sum) / 8;
const createStyles = fn(5398);
let closure_15 = createStyles.createStyles((arg0) => {
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  const obj = {
    container: { flex: 1, paddingTop: num, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
    content: null,
    introContent: null,
    introHeader: null,
    introHero: null,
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
    selection: null,
    footer: null,
  };
  const obj2 = { flex: 1, paddingTop: num, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
  obj.content = { flexGrow: 1, padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 };
  obj.introContent = { justifyContent: "center" };
  const obj3 = { flexGrow: 1, padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 };
  obj.introHeader = { gap: nativeDefault.space.PX_8 };
  obj.introHero = { alignItems: "center" };
  const obj4 = { gap: nativeDefault.space.PX_8 };
  obj.header = { gap: nativeDefault.space.PX_12 };
  const obj5 = { gap: nativeDefault.space.PX_12 };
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
  const obj6 = { alignItems: "center", paddingVertical: nativeDefault.space.PX_8 };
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
  const obj7 = {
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
  const obj8 = {
    padding: nativeDefault.space.PX_16,
    borderRadius: nativeDefault.radii.md,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  obj.stackedInfo = { gap: nativeDefault.space.PX_16 };
  const obj9 = { gap: nativeDefault.space.PX_16 };
  obj.steamAvatarPlaceholder = {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  };
  const obj10 = {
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
  const obj11 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.connected = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  const obj12 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  obj.selection = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
  };
  const obj13 = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
  };
  obj.footer = {
    flexShrink: 0,
    padding: nativeDefault.space.PX_16,
    paddingBottom: arg0 + nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_12,
  };
  return obj;
});
let closure_18 = noop.memo(function MatchRow(arg0) {
  ({ sent, disabled, onAdd: require, batch, checked, onSelect: importDefault } = arg0);
  dependencyMap = undefined;
  let steamMatchIdentity;
  let suggested_user;
  ({ suggestion, match, start, end } = arg0);
  const tmp = closure_15(0);
  let obj = dependencyMap;
  let tmp3 = importDefault;
  const token = useToken.useToken(nativeDefault.modules.mobile.TABLE_ROW_LABEL_TEXT_STYLE);
  const token1 = useToken.useToken(nativeDefault.modules.mobile.TABLE_ROW_LABEL_COLOR);
  [tmp7, c2] = steamMatchIdentity(suggested_user.useState(null), 2);
  const tmp6 = steamMatchIdentity(suggested_user.useState(null), 2);
  steamMatchIdentity = SteamContactSyncUtils.getSteamMatchIdentity(match, tmp7);
  let username = steamMatchIdentity.displayName;
  if (username == null) {
    username = steamMatchIdentity.username;
  }
  let formatToPlainStringResult = null;
  if (null != steamMatchIdentity.friendSince) {
    const intl = util.intl;
    const obj5 = { date: steamMatchIdentity.friendSince };
    formatToPlainStringResult = intl.formatToPlainString(_modDef2240["7B2V7j"], obj5);
  }
  let username2 = formatToPlainStringResult;
  if (null != steamMatchIdentity.displayName) {
    username2 = steamMatchIdentity.username;
  }
  suggested_user = suggestion.suggested_user;
  items = [RelationshipStore];
  const stateFromStores = initialize.useStateFromStores(items, () =>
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
  const intl2 = util.intl;
  const t = util.t;
  const stringResult = intl2.string(sent ? t.dVT149 : t.OYkgVk);
  const tmp2Result = initialize;
  const discordMatchIdentity = SteamContactSyncUtils.getDiscordMatchIdentity(suggested_user);
  const name = discordMatchIdentity.name;
  let formatToPlainStringResult1 = null;
  if (null != discordMatchIdentity.username) {
    const intl3 = util.intl;
    const obj6 = { username: discordMatchIdentity.username };
    formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2240["TNHE/d"], obj6);
  }
  if (!batch) {
    let tmp16 = stringResult;
  } else {
    tmp16 = null;
  }
  const items1 = [tmp16, , , , ,];
  let formatToPlainStringResult2 = null;
  if (null != steamMatchIdentity.displayName) {
    const intl4 = util.intl;
    const obj7 = { name: steamMatchIdentity.displayName };
    formatToPlainStringResult2 = intl4.formatToPlainString(_modDef2240.MYCqlY, obj7);
  }
  items1[1] = formatToPlainStringResult2;
  let formatToPlainStringResult3 = null;
  if (null != steamMatchIdentity.username) {
    const intl5 = util.intl;
    const obj8 = { username: steamMatchIdentity.username };
    formatToPlainStringResult3 = intl5.formatToPlainString(_modDef2240.oGho4N, obj8);
  }
  items1[2] = formatToPlainStringResult3;
  items1[3] = formatToPlainStringResult;
  let formatToPlainStringResult4 = null;
  if (null != name) {
    const intl6 = util.intl;
    const obj9 = { name };
    formatToPlainStringResult4 = intl6.formatToPlainString(_modDef2240.cu1gOC, obj9);
  }
  items1[4] = formatToPlainStringResult4;
  items1[5] = formatToPlainStringResult1;
  const found = items1.filter(Boolean);
  const obj10 = { start, end, label: null, labelLineClamp: 1, disabled: null, accessibilityLabel: null };
  const obj11 = { style: tmp.stackedInfo, children: null };
  let tmp21Result = null;
  const joined = found.join(", ");
  if (steamMatchIdentity.hasIdentity) {
    const obj12 = { style: tmp.discordIdentity, children: null };
    const obj13 = {
      style: tmp.avatarContainer,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    if (null != steamMatchIdentity.avatarURL) {
      const obj14 = {
        source: null,
        style: null,
        resizeMode: "cover",
        onError: null,
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
      };
      const obj15 = { uri: steamMatchIdentity.avatarURL };
      obj14.source = obj15;
      obj14.style = tmp.avatar;
      obj14.onError = function onError() {
        return _undefined(steamMatchIdentity.avatarURL);
      };
      let tmp27 = closure_10(FastImageDefault, obj14);
      let tmp26 = closure_10;
    } else {
      const obj16 = { style: null, children: null };
      const items2 = [,];
      ({ avatar: arr3[0], steamAvatarPlaceholder: arr3[1] } = tmp);
      obj16.style = items2;
      const obj17 = {
        source: _mod7675,
        style: tmp.steamNameIcon,
        resizeMode: "contain",
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
      };
      obj16.children = closure_10(FastImageDefault, obj17);
      tmp26 = closure_10;
      tmp27 = closure_10(closure_6, obj16);
      const tmp3Result = FastImageDefault;
    }
    const items3 = [tmp27];
    let tmp26Result = null;
    if (null != steamMatchIdentity.avatarURL) {
      const obj18 = { style: tmp.platformBadge, children: null };
      const obj19 = {
        source: _mod7675,
        style: tmp.platformBadgeIcon,
        resizeMode: "contain",
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
      };
      obj18.children = tmp26(FastImageDefault, obj19);
      tmp26Result = tmp26(closure_6, obj18);
      const tmp3Result4 = FastImageDefault;
    }
    items3[1] = tmp26Result;
    obj13.children = items3;
    const items4 = [closure_11(closure_6, obj13)];
    const obj20 = { style: tmp.discordText, children: null };
    let tmp26Result3 = null;
    if (null != username) {
      const obj21 = { variant: token, color: token1, lineClamp: 1, includeFontPadding: true, children: username };
      tmp26Result3 = tmp26(Text_Text.Text, obj21);
    }
    const items5 = [tmp26Result3];
    let tmp26Result4 = null;
    if (null != username2) {
      const obj22 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, children: username2 };
      tmp26Result4 = tmp26(Text_Text.Text, obj22);
    }
    items5[1] = tmp26Result4;
    obj20.children = items5;
    items4[1] = closure_11(closure_6, obj20);
    obj12.children = items4;
    tmp21Result = closure_11(closure_6, obj12);
  }
  const items6 = [tmp21Result];
  const obj23 = { style: tmp.discordIdentity, children: null };
  const obj24 = {
    style: tmp.avatarContainer,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj25 = {
    source: null,
    style: null,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
  };
  const tmp2Result2 = SteamContactSyncUtils;
  const tmp3Result5 = FastImageDefault;
  obj25.source = AvatarUtilsDefault.getUserAvatarSource(suggested_user, false, 40);
  obj25.style = tmp.avatar;
  const items7 = [closure_10(tmp3Result5, obj25)];
  const obj26 = { style: tmp.platformBadge, children: null };
  const tmp3Result6 = AvatarUtilsDefault;
  obj26.children = closure_10(ClydeIcon.ClydeIcon, {
    size: "xxs",
    color: nativeDefault.colors.TEXT_MUTED,
    accessible: false,
  });
  items7[1] = closure_10(closure_6, obj26);
  obj24.children = items7;
  const items8 = [closure_11(closure_6, obj24)];
  const obj28 = { style: tmp.discordText, children: null };
  let tmp33Result = null;
  if (null != name) {
    const obj29 = { variant: token, color: token1, lineClamp: 1, includeFontPadding: true, children: name };
    tmp33Result = closure_10(Text_Text.Text, obj29);
  }
  const items9 = [tmp33Result];
  let tmp33Result4 = null;
  if (null != formatToPlainStringResult1) {
    const obj30 = {
      variant: "body-sm/normal",
      color: "text-muted",
      lineClamp: 1,
      children: formatToPlainStringResult1,
    };
    tmp33Result4 = closure_10(Text_Text.Text, obj30);
  }
  items9[1] = tmp33Result4;
  obj28.children = items9;
  items8[1] = closure_11(closure_6, obj28);
  obj23.children = items8;
  items6[1] = closure_11(closure_6, obj23);
  obj11.children = items6;
  obj10.label = closure_11(closure_6, obj11);
  obj10.disabled = disabled;
  obj10.accessibilityLabel = joined;
  if (batch) {
    if (!sent) {
      const obj31 = {};
      const merged = Object.assign(obj10);
      if (checked) {
        checked = stateFromStores === RelationshipTypes.NONE;
      }
      obj31.checked = checked;
      obj31.onPress = function onPress(arg0) {
        return importDefault(suggested_user.id, arg0);
      };
      return closure_10(TableCheckboxRow.TableCheckboxRow, obj31);
    }
  }
  const obj32 = {};
  const merged1 = Object.assign(obj10);
  if (sent) {
    tmp3 = InviteButtonDefault;
    obj = {
      sendState: InviteSendStates.SENT,
      onPressSend() {
        return require(suggested_user.id);
      },
    };
    let tmp33Result5 = closure_10(tmp3, obj);
  } else {
    const obj33 = {
      accessibilityRole: "none",
      text: stringResult,
      variant: "secondary",
      size: "sm",
      disabled,
      onPress() {
        return require(suggested_user.id);
      },
    };
    tmp33Result5 = closure_10(components_Button_Button.Button, obj33);
  }
  obj32.trailing = tmp33Result5;
  obj32.onPress = function onPress() {
    return require(suggested_user.id);
  };
  closure_10(TableRow.TableRow, obj32);
  const obj27 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED, accessible: false };
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/nuf/native/components/SteamContactSyncStep.tsx");

export default function SteamContactSyncStep(navigation) {
  navigation = navigation.navigation;
  let ref2;
  closure_10 = undefined;
  closure_11 = undefined;
  let result1;
  let continueOnboarding;
  let callback;
  let disabled;
  let stringResult3;
  let tmp3 =
    "batch" ===
    SteamFriendMatchingExperimentDefault.useConfig({ location: "mobile_nuf_steam_contact_sync" }).selectionStyle;
  importDefault = tmp3;
  ({ bottom, top } = useSafeAreaInsetsDefault());
  const tmp5 = useSteamContactSyncDefault(navigation.route.params.onComplete);
  dependencyMap = tmp5;
  const tmp4 = useSafeAreaInsetsDefault();
  items = [ref2];
  const items1 = [,];
  ({ selected: arr2[0], sent: arr2[1] } = tmp5);
  const stateFromStores = navigation(504).useStateFromStores(
    items,
    () =>
      SteamContactSyncUtils.countSteamContactSyncAddableFriends(closure_2.selected, closure_2.sent, (arg0) =>
        relationshipType.getRelationshipType(arg0),
      ),
    items1,
  );
  const status = tmp5.status;
  const result = tmp5.result;
  noop = result;
  let ref = noop.useRef(null);
  const ref1 = noop.useRef(null);
  ref2 = noop.useRef(null);
  const obj2 = navigation(504);
  const tmp7 = ref2;
  const isScreenReaderEnabled = navigation(5908).useIsScreenReaderEnabled();
  let friend_suggestions;
  if (result != null) {
    friend_suggestions = result.friend_suggestions;
  }
  if (friend_suggestions == null) {
    friend_suggestions = [];
  }
  const obj4 = navigation(5908);
  const items2 = [tmp7];
  const items3 = [friend_suggestions, tmp5.sent];
  const stateFromStores1 = navigation(504).useStateFromStores(
    items2,
    () => {
      const obj = SteamContactSyncUtils;
      return obj.countSteamContactSyncAddableFriends(
        new Set(friend_suggestions.map((suggested_user) => suggested_user.suggested_user.id)),
        closure_2.sent,
        (arg0) => relationshipType.getRelationshipType(arg0),
      );
    },
    items3,
  );
  closure_10 = tmp14;
  const items4 = ["ok", "sending", "send_failed"];
  const tmp15 = items4.includes(status) && friend_suggestions.length > 0;
  closure_11 = tmp15;
  const tmp6Result = navigation(504);
  result1 = navigation(15745).shouldShowSteamContactSyncHeaderSkip(status, tmp15);
  let num = 0;
  if (!result1) {
    num = top;
  }
  const tmp17Result = disabled(bottom, num);
  continueOnboarding = tmp5.continueOnboarding;
  const items5 = [continueOnboarding];
  callback = obj3.useCallback(() => continueOnboarding("skip"), items5);
  const items6 = [navigation, result1, callback, status];
  const layoutEffect = obj3.useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: result1,
      headerRight(arg0) {
        let tmp = null;
        if (result1) {
          const obj = {};
          const merged = Object.assign(arg0);
          obj.disabled = "sending" === status;
          obj.onPress = onPress;
          tmp = closure_10(closure_1(dependencyMap[33]), obj);
          const tmp6 = closure_1(dependencyMap[33]);
        }
        return tmp;
      },
    });
  }, items6);
  let tmp22 = tmp21;
  if ("intro" !== status) {
    tmp22 = "not_connected" === status;
  }
  let tmp24 = tmp23;
  if ("linking" !== status) {
    tmp24 = "saving_settings" === status;
  }
  if (!tmp24) {
    tmp24 = "searching" === status;
  }
  if (!tmp24) {
    tmp24 = "sending" === status;
  }
  disabled = tmp24;
  let str5 = "exhausted";
  let tmp25 = "exhausted" === status;
  if (!tmp25) {
    tmp25 = "failed" === status && !tmp5.canRetry;
    const tmp26 = "failed" === status && !tmp5.canRetry;
  }
  const obj5 = {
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
  const items7 = [_modDef2240.mHSHxr, _modDef2240.HjYonM];
  obj5.linking = items7;
  const items8 = [_modDef2240.xqdwvV, _modDef2240.LhrX2c];
  obj5.saving_settings = items8;
  const items9 = [_modDef2240["SH0Ox/"], _modDef2240.C09pN7];
  obj5.searching = items9;
  const items10 = [_modDef2240["+xCooa"]];
  let allMatchesFiltered;
  if (result != null) {
    allMatchesFiltered = result.allMatchesFiltered;
  }
  let tmpResult = _modDef2240;
  items10[1] = allMatchesFiltered ? tmpResult.qx6Ati : tmpResult["1wIT4G"];
  obj5.ok = items10;
  const items11 = [_modDef2240["3UcyRs"], _modDef2240.ATnSMN];
  obj5.private = items11;
  const items12 = [_modDef2240.huOqGt, _modDef2240.mkAWL4];
  obj5.rate_limited = items12;
  const items13 = [_modDef2240["H/iW7+"], _modDef2240.ypQt8y];
  obj5.failed = items13;
  const items14 = [_modDef2240["H/iW7+"], _modDef2240["5vL4AB"]];
  obj5.settings_failed = items14;
  const items15 = [_modDef2240.Ib33Zx, _modDef2240.ujkMbv];
  obj5.exhausted = items15;
  const items16 = [_modDef2240.P1RWr3, _modDef2240.exvUoJ];
  obj5.synced = items16;
  const items17 = [_modDef2240["H/iW7+"], _modDef2240.wz4TgF];
  obj5.send_failed = items17;
  const items18 = [_modDef2240.zWzOIQ, _modDef2240.lVEcDQ];
  obj5.sending = items18;
  let intl = tmp6(1114).intl;
  if (tmp22) {
    let stringResult = intl.string(tmp(2240)["YDd/RG"]);
  } else if (tmp15) {
    const obj6 = { count: friend_suggestions.length };
    stringResult = intl.formatToPlainString(tmp(2240).QWWdRE, obj6);
  } else {
    let tmp29 = str5;
    if (!tmp25) {
      tmp29 = status;
    }
    stringResult = intl.string(obj5[tmp29][0]);
  }
  const intl2 = tmp6(1114).intl;
  const string = intl2.string;
  if (tmp22) {
    let stringResult1 = string(tmp(2240).KANwqr);
  } else if (tmp15) {
    let truncated;
    if (result != null) {
      truncated = result.truncated;
    }
    const tmpResult3 = tmp(2240);
    string(truncated ? tmpResult3["5CIkdG"] : tmpResult3.lVEcDQ);
  } else {
    if (!tmp25) {
      str5 = status;
    }
    stringResult1 = string(obj5[str5][1]);
  }
  if ("send_failed" === status) {
    const intl4 = tmp6(1114).intl;
    stringResult3 = intl4.string(tmp(2240).wz4TgF);
  } else if ("not_connected" === status) {
    const intl3 = tmp6(1114).intl;
    const _HermesInternal2 = HermesInternal;
    stringResult3 = "" + stringResult + ". " + stringResult1 + " " + intl3.string(tmp(2240)["3ZLAT/"]);
  } else {
    const _HermesInternal = HermesInternal;
    stringResult3 = "" + stringResult + ". " + stringResult1;
  }
  if ("searching" !== status) {
    if (!tmp23) {
      if ("sending" !== status) {
        if ("private" === status) {
          let MagnifyingGlassIcon = tmp6(6985).LockIcon;
        } else if ("rate_limited" === status) {
          MagnifyingGlassIcon = tmp6(6143).ClockIcon;
        } else if ("ok" === status) {
          MagnifyingGlassIcon = tmp6(9617).SteamNeutralIcon;
        } else {
          if ("synced" !== status) {
            if ("saving_settings" !== status) {
              MagnifyingGlassIcon = tmp6(7145).CircleXIcon;
            }
          }
          MagnifyingGlassIcon = tmp6(12847).RefreshIcon;
        }
      }
      const items19 = [isScreenReaderEnabled];
      const focusEffect = tmp6(1510).useFocusEffect(
        obj3.useCallback(() => {
          if (isScreenReaderEnabled) {
            const _setTimeout = setTimeout;
            const timeout = setTimeout(() => navigation(closure_2[41]).setAccessibilityFocus({ ref }), 300);
            return () => clearTimeout(closure_0);
          }
        }, items19),
      );
      const items20 = [tmp15, isScreenReaderEnabled, status, stringResult3, tmp5.sent.size];
      const effect = obj3.useEffect(() => {
        if (isScreenReaderEnabled) {
          if (obj.shouldAnnounceSteamContactSyncStatus(status, closure_11, closure_2.sent.size)) {
            if (tmpResult.isAndroid()) {
              SteamContactSyncUtils.getSteamContactSyncFocusRef(status, ref1, ref2);
              const _setTimeout = setTimeout;
              const timeout = setTimeout(() => navigation(closure_2[41]).setAccessibilityFocus({ ref }), 400);
              return () => clearTimeout(closure_1);
            } else {
              const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
              AccessibilityAnnouncer.announce(stringResult3, "polite");
            }
            tmpResult = PlatformUtils;
          }
          obj = SteamContactSyncUtils;
        }
      }, items20);
      ref = obj3.useRef(0);
      const items21 = [isScreenReaderEnabled, status, tmp5.sent.size];
      const effect1 = obj3.useEffect(() => {
        if ("sending" !== status) {
          let tmp3 = isScreenReaderEnabled;
          if (isScreenReaderEnabled) {
            tmp3 = closure_2.sent.size > ref.current;
          }
          if (tmp3) {
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            const intl = util.intl;
            AccessibilityAnnouncer.announce(intl.string(util.t.H0Ql7N), "polite");
          }
          ref.current = closure_2.sent.size;
        }
      }, items21);
      if (!tmp22) {
        if (!tmp23) {
          if (tmp15) {
            if (stateFromStores > 0) {
              const obj7 = { text: null, onPress: null };
              const intl8 = tmp6(1114).intl;
              const obj8 = { count: stateFromStores };
              obj7.text = intl8.formatToPlainString(tmp(2240).QavLSs, obj8);
              obj7.onPress = tmp5.addFriends;
              let obj11 = obj7;
            }
          }
          if ("synced" === status) {
            const obj9 = { text: null, onPress: null };
            const intl7 = tmp6(1114).intl;
            obj9.text = intl7.string(tmp(2240).SrECX3);
            obj9.onPress = tmp5.retry;
            obj11 = obj9;
          } else {
            if ("private" !== status) {
              const obj10 = { text: null, onPress: null };
              const intl6 = tmp6(1114).intl;
              obj10.text = intl6.string(tmp(2240)["7BaW5X"]);
              obj10.onPress = function onPress() {
                return closure_2.continueOnboarding("continue");
              };
              obj11 = obj10;
            }
            if (tmp5.canRetry) {
              obj11 = { text: null, onPress: null };
              const intl5 = tmp6(1114).intl;
              obj11.text = intl5.string(tmp(2240).FlyRVl);
              obj11.onPress = tmp5.retry;
            }
          }
        }
        let tmp44 = null;
        if (!tmp22) {
          tmp44 = null;
          if (!tmp23) {
            if (!tmp15) {
              if ("private" !== status) {
                if ("failed" !== status) {
                  const intl10 = tmp6(1114).intl;
                  let stringResult4 = intl10.string(tmp(2240)["7BaW5X"]);
                }
                stringResult4 = null;
              }
            }
            const intl11 = tmp6(1114).intl;
            if (tmp5.sent.size > 0) {
              let G7eYNa = tmp(2240)["7BaW5X"];
            } else {
              G7eYNa = tmp(2240).G7eYNa;
            }
            intl11.string(G7eYNa);
          }
        }
        const obj12 = { style: tmp17Result.container, children: null };
        const items22 = [tmp17Result.content];
        let introContent = tmp21;
        if (tmp21) {
          introContent = tmp17Result.introContent;
        }
        const obj13 = { contentContainerStyle: null, children: null };
        items22[1] = introContent;
        obj13.contentContainerStyle = items22;
        if (!tmp22) {
          if (!tmp15) {
            const obj14 = { style: tmp17Result.state, children: null };
            if (tmp23) {
              let tmp50Result = tmp50(stringResult3, {});
            } else {
              const obj15 = {
                accessible: false,
                accessibilityElementsHidden: true,
                importantForAccessibility: "no-hide-descendants",
                children: null,
              };
              const obj16 = {
                size: "custom",
                style: tmp17Result.stateIcon,
                color: tmp(575).colors.ICON_MUTED,
                accessible: false,
              };
              obj15.children = tmp50(MagnifyingGlassIcon, obj16);
              tmp50Result = tmp50(tmp49, obj15);
            }
            const items23 = [tmp50Result, , ,];
            const obj17 = {
              ref,
              variant: "heading-xxl/semibold",
              color: "text-strong",
              style: tmp17Result.centered,
              children: stringResult,
            };
            items23[1] = tmp50(tmp6(5925).Heading, obj17);
            const obj18 = {
              ref: ref1,
              variant: "body-md/normal",
              color: "text-subtle",
              style: tmp17Result.centered,
              children: stringResult1,
            };
            items23[2] = tmp50(tmp6(5925).Text, obj18);
            let tmp50Result7 = null;
            if ("private" === status) {
              const obj19 = { style: tmp17Result.stateSteps, children: null };
              const obj20 = { variant: "body-sm/normal", color: "text-subtle", children: null };
              const intl12 = tmp6(1114).intl;
              obj20.children = intl12.string(tmp(2240).ruXIIJ);
              obj19.children = tmp50(tmp6(5925).Text, obj20);
              tmp50Result7 = tmp50(tmp49, obj19);
            }
            items23[3] = tmp50Result7;
            obj14.children = items23;
            let tmp48Result = tmp48(tmp49, obj14);
          }
          obj13.children = tmp48Result;
          const items24 = [tmp50(tmp51, obj13)];
          const obj21 = { style: tmp17Result.footer, children: null };
          const obj22 = { variant: "primary", size: "lg", text: null, onPress: null, disabled: null, loading: null };
          ({ text: obj41.text, onPress: obj41.onPress } = obj11);
          let tmp70 = tmp69;
          if ("sending" !== status) {
            tmp70 = tmp23;
          }
          obj22.disabled = tmp70;
          let tmp71 = tmp69;
          if ("sending" !== status) {
            tmp71 = tmp23;
          }
          obj22.loading = tmp71;
          const items25 = [tmp50(tmp6(5939).Button, obj22)];
          let tmp50Result8 = null;
          if (null != tmp44) {
            const obj23 = {
              variant: "secondary",
              size: "lg",
              text: tmp44,
              disabled: tmp69,
              onPress() {
                return closure_2.continueOnboarding(
                  SteamContactSyncUtils.getSteamContactSyncSecondaryCompletionReason(status, closure_2.sent.size),
                );
              },
            };
            tmp50Result8 = tmp50(tmp6(5939).Button, obj23);
          }
          items25[1] = tmp50Result8;
          obj21.children = items25;
          items24[1] = tmp48(tmp49, obj21);
          obj12.children = items24;
          return tmp48(tmp49, obj12);
        }
        let tmp50Result9 = null;
        if (tmp21) {
          tmp50Result9 = tmp50(ref, { landing: true });
        }
        const items26 = [tmp50Result9, , ,];
        const items27 = [tmp17Result.header];
        let introHeader = tmp21;
        if (tmp21) {
          introHeader = tmp17Result.introHeader;
        }
        const obj24 = { style: null, children: null };
        items27[1] = introHeader;
        obj24.style = items27;
        let tmp48Result4 = null;
        if (tmp15) {
          const obj25 = { style: tmp17Result.connected, children: null };
          const items28 = [tmp50(tmp6(9617).SteamNeutralIcon, { size: "sm", accessible: false })];
          const obj26 = { variant: "body-sm/medium", color: "text-muted", children: null };
          const intl13 = tmp6(1114).intl;
          obj26.children = intl13.string(tmp(2240).zRaFky);
          items28[1] = tmp50(tmp6(5925).Text, obj26);
          obj25.children = items28;
          tmp48Result4 = tmp48(tmp49, obj25);
        }
        const items29 = [tmp48Result4, , , ,];
        const obj27 = { ref, variant: "heading-xxl/semibold", color: "text-strong", style: null, children: null };
        let centered;
        if (tmp21) {
          centered = tmp17Result.centered;
        }
        obj27.style = centered;
        obj27.children = stringResult;
        items29[1] = closure_10(tmp6(5925).Heading, obj27);
        const obj28 = { ref: ref1, variant: "body-md/normal", color: "text-subtle", style: null, children: null };
        let centered1;
        if (tmp21) {
          centered1 = tmp17Result.centered;
        }
        obj28.style = centered1;
        obj28.children = stringResult1;
        items29[2] = closure_10(tmp6(5925).Text, obj28);
        let tmp50Result10 = null;
        if ("not_connected" === status) {
          const obj29 = { ref: ref2, variant: "body-sm/normal", color: "text-feedback-critical", children: null };
          const intl14 = tmp6(1114).intl;
          obj29.children = intl14.string(tmp(2240)["3ZLAT/"]);
          tmp50Result10 = tmp50(tmp6(5925).Text, obj29);
        }
        items29[3] = tmp50Result10;
        let tmp50Result11 = null;
        if (tmp35) {
          const obj30 = { ref: ref2, variant: "body-sm/normal", color: "text-feedback-critical", children: null };
          const intl15 = tmp6(1114).intl;
          obj30.children = intl15.string(tmp(2240).wz4TgF);
          tmp50Result11 = tmp50(tmp6(5925).Text, obj30);
        }
        items29[4] = tmp50Result11;
        obj24.children = items29;
        items26[1] = closure_11(ref1, obj24);
        let tmp50Result12 = null;
        if (tmp22) {
          tmp50Result12 = null;
          if (!tmp21) {
            tmp50Result12 = tmp50(ref, {});
          }
        }
        items26[2] = tmp50Result12;
        let tmp48Result6 = null;
        if (!tmp22) {
          let tmp48Result5 = null;
          if (tmp3) {
            const obj31 = { style: tmp17Result.selection, children: null };
            const obj32 = { variant: "body-sm/normal", color: "text-muted", children: null };
            const intl16 = tmp6(1114).intl;
            const obj33 = { count: stateFromStores };
            obj32.children = intl16.formatToPlainString(tmp(2240).MKzgz6, obj33);
            const items30 = [tmp50(tmp6(5925).Text, obj32)];
            const intl17 = tmp6(1114).intl;
            const tmpResult4 = tmp(2240);
            const obj34 = {
              size: "sm",
              variant: "tertiary",
              text: intl17.string(tmp14 ? tmpResult4["/nlKCk"] : tmpResult4.NiHVFX),
              disabled: null,
              onPress: null,
            };
            if (!tmp24) {
              tmp24 = 0 === stateFromStores1;
            }
            obj34.disabled = tmp24;
            obj34.onPress = function onPress() {
              return closure_2.selectFriends(
                friend_suggestions.map((suggested_user) => suggested_user.suggested_user.id),
                !closure_10,
              );
            };
            items30[1] = tmp50(tmp6(5939).Button, obj34);
            obj31.children = items30;
            tmp48Result5 = tmp48(tmp49, obj31);
          }
          const obj35 = { children: null };
          const items31 = [tmp48Result5, ,];
          const obj36 = {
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
                batch: null,
                checked: null,
                onSelect: null,
              };
              let steam_matches;
              if (_undefined != null) {
                steam_matches = _undefined.steam_matches;
              }
              obj.match = SteamContactSyncUtils.findSteamMatch(steam_matches, suggestion.suggested_user.id);
              obj.start = 0 === index;
              obj.end = index === friend_suggestions.length - 1;
              const sent = closure_2.sent;
              obj.sent = sent.has(suggestion.suggested_user.id);
              obj.disabled = disabled;
              obj.onAdd = closure_2.addFriend;
              obj.batch = batch;
              const selected = closure_2.selected;
              obj.checked = selected.has(suggestion.suggested_user.id);
              obj.onSelect = function onSelect(arg0, arg1) {
                items = [arg0];
                return closure_1_2.selectFriends(items, arg1);
              };
              return refs(closure_18, obj, suggestion.suggested_user.id);
            }),
          };
          items31[1] = tmp50(tmp6(7113).TableRowGroup, obj36);
          const obj37 = { variant: "body-xs/normal", color: "text-muted", children: null };
          const intl18 = tmp6(1114).intl;
          obj37.children = intl18.string(tmp(2240)["e1L+ui"]);
          items31[2] = tmp50(tmp6(5925).Text, obj37);
          obj35.children = items31;
          tmp48Result6 = tmp48(tmp56, obj35);
        }
        const obj38 = { children: null };
        items26[3] = tmp48Result6;
        obj38.children = items26;
        tmp48Result = tmp48(tmp56, obj38);
        tmp51 = ref;
      }
      const obj39 = { text: null, onPress: null };
      const intl9 = tmp6(1114).intl;
      obj39.text = intl9.string(tmp(2240).SlVYOX);
      obj39.onPress = tmp5.connect;
      obj11 = obj39;
      const tmp6Result4 = tmp6(1510);
    }
  }
  MagnifyingGlassIcon = tmp6(7587).MagnifyingGlassIcon;
}
