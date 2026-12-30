// discord_app/modules/conjure/app_channel/native/ConjureAppChannelBottomBar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Pressables from "../../../../design/void/Pressables/native/Pressables.tsx";
import openChannelSecondaryViewChatDefault from "../../../app_channels/native/openChannelSecondaryViewChat.tsx";
import ArrowsUpDownIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowsUpDownIcon.tsx";
import closeAndExitAppChannelDefault from "../../../app_channels/native/closeAndExitAppChannel.tsx";
import conjureHeaderOverlayBridge from "conjureHeaderOverlayBridge.tsx";
import openConjureAppChannelSheetDefault from "openConjureAppChannelSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const Constants = fn(1071);
({ ChannelTypes: closure_6, ME: metroImportDefault } = Constants);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let PX_12 = nativeDefault.space.PX_12;
let createStyles = fn(5398);
let closure_11 = createStyles.createStyles((arg0, left, paddingTop) => {
  const obj = { flexShrink: 0, width: "100%", paddingTop, paddingBottom: null, paddingLeft: null, paddingRight: null };
  const _Math = Math;
  const space = nativeDefault.space;
  if (isIOSResult) {
    const diff = arg0 - space.PX_20;
    let maxResult = max(diff, nativeDefault.space.PX_8);
    let tmp5 = importDefault;
  } else {
    maxResult = max(arg0, space.PX_8);
    tmp5 = importDefault;
  }
  const obj3 = { bar: null, identityButton: null };
  obj.paddingBottom = maxResult + PX_12;
  obj.paddingLeft = tmp5(575).space.PX_16;
  obj.paddingRight = tmp5(575).space.PX_16;
  obj3.bar = obj;
  const rect = {
    position: "absolute",
    top: 0,
    bottom: 0,
    left,
    right: left,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: tmp5(575).space.PX_4,
  };
  obj3.identityButton = rect;
  return obj3;
});
createStyles = fn(5398);
let obj3 = {
  row: {
    position: "relative",
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sideSlot: { minWidth: 44, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 },
  rightSlot: { justifyContent: "flex-end" },
  squircleButton: null,
  titleRow: null,
  appName: null,
  unreadBadge: null,
  unreadBadgeMask: null,
  mentionBadge: null,
  viewTabs: null,
  viewTabsContent: null,
  viewPill: null,
  viewPillSelected: null,
};
let size = {
  position: "relative",
  width: 44,
  height: 44,
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  alignItems: "center",
  justifyContent: "center",
};
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3.squircleButton = size;
let obj4 = { minWidth: 44, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj3.titleRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_4,
  maxWidth: "100%",
};
obj3.appName = { flexShrink: 1 };
obj3.unreadBadge = { position: "absolute", top: -3, right: -3 };
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_4,
  maxWidth: "100%",
};
obj3.unreadBadgeMask = { color: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj3.mentionBadge = { position: "absolute", top: -6, right: -6 };
const obj6 = { color: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj3.viewTabs = { marginBottom: nativeDefault.space.PX_8 };
let obj7 = { marginBottom: nativeDefault.space.PX_8 };
obj3.viewTabsContent = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  paddingHorizontal: nativeDefault.space.PX_4,
  flexGrow: 1,
  justifyContent: "center",
};
let obj8 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  paddingHorizontal: nativeDefault.space.PX_4,
  flexGrow: 1,
  justifyContent: "center",
};
obj3.viewPill = {
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  alignItems: "center",
  justifyContent: "center",
};
const obj9 = {
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  alignItems: "center",
  justifyContent: "center",
};
obj3.viewPillSelected = {
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
  borderColor: nativeDefault.colors.BORDER_STRONG,
};
let closure_12 = createStyles.createStyles(obj3);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelBottomBar.tsx");

export default function ConjureAppChannelBottomBar(channel) {
  channel = channel.channel;
  const frameId = channel.frameId;
  const safeAreaTop = channel.safeAreaTop;
  const onMinimize = channel.onMinimize;
  const onOpenChat = channel.onOpenChat;
  let flag = channel.isNavigationScreen;
  ({ iframeId, safeAreaBottom, chatButtonRef } = channel);
  if (flag === undefined) {
    flag = true;
  }
  ({ viewTargets, activeViewKey: closure_6, onSelectView } = channel);
  const onReorderViews = channel.onReorderViews;
  let name;
  let length;
  let onPress;
  let mentionBadge = length();
  let Badge = channel;
  let obj = safeAreaTop;
  const navigation = channel(safeAreaTop[7]).useNavigation();
  const obj2 = channel(safeAreaTop[7]);
  const appChannelApplication = channel(safeAreaTop[8]).useAppChannelApplication(channel);
  const tmp4 = frameId(safeAreaTop[9])(channel);
  let tmp6 = tmp5;
  if (channel.type === constants.DM) {
    tmp6 = !Badge(obj[10]).isDMAppChannelOpenedFromPin(channel.id);
    const BadgeResult = Badge(obj[10]);
  }
  let tmp7 = !tmp5;
  let tmp8 = tmp7;
  if (channel.type === constants.DM) {
    let tmp9 = !tmp6;
    if (!tmp6) {
      let projectHasBotSurfaceResult = null == tmp4;
      if (!projectHasBotSurfaceResult) {
        projectHasBotSurfaceResult = Badge(obj[11]).projectHasBotSurface(tmp4);
        const BadgeResult1 = Badge(obj[11]);
      }
      tmp9 = projectHasBotSurfaceResult;
    }
    tmp8 = tmp9;
  }
  let str = frameId(obj[12])(channel);
  name = undefined;
  if (appChannelApplication != null) {
    name = appChannelApplication.name;
  }
  if (name == null) {
    name = str;
  }
  let tmp13 = null != viewTargets;
  if (tmp13) {
    tmp13 = viewTargets.length > 1;
  }
  if (tmp13) {
    tmp13 = null != onSelectView;
  }
  items = [onReorderViews];
  length = onMinimize.useMemo(() => {
    if (null == onReorderViews) {
      items = [];
    } else {
      const obj = { IconComponent: ArrowsUpDownIcon.ArrowsUpDownIcon, label: null, action: null };
      const intl = util.intl;
      obj.label = intl.string(_modDef4499["i/26hH"]);
      obj.action = tmp;
      items = [obj];
    }
    return items;
  }, items);
  if (channel.type !== constants.DM) {
    let name1;
    if (appChannelApplication != null) {
      name1 = appChannelApplication.name;
    }
    tmp7 = null != name1;
  }
  if (tmp7) {
    tmp7 = null != str;
  }
  if (tmp7) {
    tmp7 = "" !== str.trim();
  }
  if (tmp7) {
    let replaced = str
      .toLowerCase()
      .replace(
        /(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u088F-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5C\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDC\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7CE\uA7CF\uA7D2\uA7D4\uA7DD-\uA7F1\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC5-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD889-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD09-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86D[\uDF3A-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD888[\uDFB0-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g,
        "",
      );
    if ("" === replaced) {
      replaced = str.trim().toLowerCase();
      const str5 = str.trim();
    }
    const str3 = str.toLowerCase();
    let replaced1 = appChannelApplication.name
      .toLowerCase()
      .replace(
        /(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u088F-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5C\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDC\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7CE\uA7CF\uA7D2\uA7D4\uA7DD-\uA7F1\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC5-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD889-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD09-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86D[\uDF3A-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD888[\uDFB0-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g,
        "",
      );
    if ("" === replaced1) {
      replaced1 = str6.trim().toLowerCase();
      const str8 = str6.trim();
    }
    tmp7 = replaced !== replaced1;
    const str7 = appChannelApplication.name.toLowerCase();
  }
  let obj3 = channel(safeAreaTop[8]);
  const channelChatUnread = Badge(obj[16]).useChannelChatUnread(channel.id);
  ({ mentionCount, hasUnread } = channelChatUnread);
  const tmp18 = frameId(obj[17])(channel, true);
  onPress = tmp18;
  let IconComponent;
  if (tmp18 != null) {
    IconComponent = tmp18.IconComponent;
  }
  if (null != IconComponent) {
    onPress = undefined;
    if (tmp18 != null) {
      onPress = tmp18.onPress;
    }
    if (null != onPress) {
      if (tmp8) {
        const sum = 88 + tmp3(obj[4]).space.PX_8;
        let sum1 = sum + tmp3(obj[4]).space.PX_12;
      }
      if (null != onOpenChat) {
        PX_12 = tmp3(obj[4]).space.PX_0;
      } else {
        PX_12 = tmp3(obj[4]).space.PX_12;
      }
      const tmp23Result = name(safeAreaBottom, sum1, PX_12);
      const items1 = [frameId, iframeId, safeAreaTop];
      const effect = obj6.useEffect(() => {
        if (null != frameId) {
          const rect = { height: 0, top: null, left: 0, right: 0 };
          const _Math = Math;
          rect.top = Math.round(safeAreaTop);
          const result = conjureHeaderOverlayBridge.postConjureHeaderInsets(tmp, rect);
        }
      }, items1);
      const items2 = [frameId];
      const effect1 = obj6.useEffect(
        () =>
          null != frameId
            ? () => {
                const result = channel(safeAreaTop[18]).postConjureHeaderInsets(frameId, {
                  height: 0,
                  top: 0,
                  left: 0,
                  right: 0,
                });
              }
            : undefined,
        items2,
      );
      const items3 = [channel.id];
      const items4 = [, ,];
      ({ guild_id: arr5[0], id: arr5[1] } = channel);
      items4[2] = onOpenChat;
      const callback = obj6.useCallback(() => {
        openConjureAppChannelSheetDefault(channel.id);
      }, items3);
      const items5 = [onMinimize, channel, navigation, flag];
      const callback1 = obj6.useCallback(() => {
        if (null == onOpenChat) {
          let guild_id = channel.guild_id;
          if (guild_id == null) {
            guild_id = metroImportDefault;
          }
          openChannelSecondaryViewChatDefault(guild_id, channel.id);
        } else {
          tmp();
        }
      }, items4);
      if (null != onMinimize) {
        if (!tmp6) {
          let XSmallIcon = Badge(obj[22]).ArrowLargeLeftIcon;
        }
        let intl = Badge(obj[14]).intl;
        const string = intl.string;
        if (tmp6) {
          let stringResult = string(tmp3(obj[15]).HOiFJu);
        } else {
          if (null != onMinimize) {
            let VkMnR2 = Badge(obj[14]).t["13/7kX"];
          } else {
            VkMnR2 = Badge(obj[14]).t.VkMnR2;
          }
          stringResult = string(VkMnR2);
        }
        let obj4 = { style: tmp23Result.bar, accessibilityLabel: null, children: null };
        const intl2 = Badge(obj[14]).intl;
        obj4.accessibilityLabel = intl2.string(Badge(obj[14]).t.BIYAqa);
        let tmp34Result = null;
        if (tmp13) {
          const obj5 = {
            horizontal: true,
            showsHorizontalScrollIndicator: false,
            style: null,
            contentContainerStyle: null,
            accessibilityRole: "tablist",
            accessibilityLabel: null,
            children: null,
          };
          ({ viewTabs: obj9.style, viewTabsContent: obj9.contentContainerStyle } = mentionBadge);
          const intl3 = Badge(obj[14]).intl;
          let str9 = name;
          if (name == null) {
            str9 = "";
          }
          const obj7 = { name: str9 };
          obj5.accessibilityLabel = intl3.formatToPlainString(tmp3(obj[15]).vlRbjR, obj7);
          obj5.children = viewTargets.map((item) => {
            closure_0 = item;
            const previewTargetKeyResult = channel(safeAreaTop[24]).previewTargetKey(item);
            const selected = tmp4;
            let obj = channel(safeAreaTop[24]);
            let str = name;
            if (name == null) {
              str = "";
            }
            const previewTabLabel = channel(safeAreaTop[24]).getPreviewTabLabel(item, str);
            items = [mentionBadge.viewPill];
            let viewPillSelected = null;
            if (previewTargetKeyResult === closure_6) {
              viewPillSelected = mentionBadge.viewPillSelected;
            }
            const obj3 = {
              style: items,
              accessibilityRole: "tab",
              accessibilityState: { selected: previewTargetKeyResult === closure_6 },
              onPress() {
                return onSelectView(closure_0);
              },
              children: null,
            };
            items[1] = viewPillSelected;
            let str2 = "text-subtle";
            if (previewTargetKeyResult === closure_6) {
              str2 = "text-strong";
            }
            obj3.children = onReorderViews(channel(safeAreaTop[26]).Text, {
              variant: "body-sm/medium",
              color: str2,
              lineClamp: 1,
              children: previewTabLabel,
            });
            let tmp6Result = onReorderViews(channel(safeAreaTop[25]).PressableOpacity, obj3, previewTargetKeyResult);
            if (0 !== length.length) {
              const obj4 = {
                triggerOnLongPress: true,
                items: tmp9,
                children(ref) {
                  let viewPillSelected = null;
                  const merged = Object.assign(ref, Object.assign({ ref: 0 }));
                  const obj = { ref: ref.ref };
                  const merged1 = Object.assign(merged);
                  items = [mentionBadge.viewPill];
                  if (selected) {
                    viewPillSelected = mentionBadge.viewPillSelected;
                  }
                  items[1] = viewPillSelected;
                  obj.style = items;
                  obj.accessibilityRole = "tab";
                  obj.accessibilityState = { selected };
                  obj.onPress = function onPress() {
                    return onSelectView(item);
                  };
                  let str = "text-subtle";
                  if (selected) {
                    str = "text-strong";
                  }
                  obj.children = React5(Text_Text.Text, {
                    variant: "body-sm/medium",
                    color: str,
                    lineClamp: 1,
                    children: previewTabLabel,
                  });
                  return React5(Pressables.PressableOpacity, obj);
                },
              };
              tmp6Result = onReorderViews(channel(safeAreaTop[27]).ContextMenu, obj4, previewTargetKeyResult);
            }
            return tmp6Result;
          });
          tmp34Result = onReorderViews(onOpenChat, obj5);
        }
        const items6 = [tmp34Result];
        const obj8 = { style: mentionBadge.row, children: null };
        const obj10 = { style: mentionBadge.sideSlot, children: null };
        const obj11 = {
          style: mentionBadge.squircleButton,
          accessibilityRole: "button",
          accessibilityLabel: stringResult,
          onPress: tmp29,
          children: null,
        };
        const obj12 = { size: "sm", color: tmp3(obj[4]).colors.INTERACTIVE_ICON_DEFAULT };
        obj11.children = onReorderViews(XSmallIcon, obj12);
        obj10.children = onReorderViews(Badge(obj[25]).PressableOpacity, obj11);
        const items7 = [onReorderViews(flag, obj10), ,];
        const obj13 = {
          style: tmp23Result.identityButton,
          accessibilityRole: "button",
          accessibilityLabel: null,
          onPress: null,
          children: null,
        };
        const intl4 = Badge(obj[14]).intl;
        const _HermesInternal = HermesInternal;
        obj13.accessibilityLabel = "" + name + ", " + intl4.string(Badge(obj[14]).t.OBr7Cw);
        obj13.onPress = callback;
        const obj14 = { style: mentionBadge.titleRow, children: null };
        const obj15 = {
          variant: "body-md/semibold",
          color: "text-default",
          lineClamp: 1,
          style: mentionBadge.appName,
          children: name,
        };
        const items8 = [onReorderViews(Badge(obj[26]).Text, obj15)];
        const obj16 = { size: "xxs", color: tmp3(obj[4]).colors.INTERACTIVE_ICON_DEFAULT };
        items8[1] = onReorderViews(Badge(obj[28]).ChevronSmallDownIcon, obj16);
        obj14.children = items8;
        const items9 = [mentionBadge(flag, obj14)];
        let tmp36Result = null;
        if (tmp7) {
          const obj17 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: null };
          const _HermesInternal2 = HermesInternal;
          obj17.children = "#" + str;
          tmp36Result = tmp36(Badge(obj[26]).Text, obj17);
        }
        items9[1] = tmp36Result;
        obj13.children = items9;
        items7[1] = mentionBadge(Badge(obj[25]).PressableOpacity, obj13);
        const obj18 = { style: null, children: null };
        const items10 = [,];
        ({ sideSlot: arr11[0], rightSlot: arr11[1] } = mentionBadge);
        obj18.style = items10;
        let tmp36Result3 = null;
        if (null != IconComponent) {
          let onPress1;
          if (tmp18 != null) {
            onPress1 = tmp18.onPress;
          }
          tmp36Result3 = null;
          if (null != onPress1) {
            const obj19 = {
              style: mentionBadge.squircleButton,
              accessibilityRole: "button",
              accessibilityLabel: null,
              onPress: null,
              children: null,
            };
            let accessibilityLabel = tmp18.accessibilityLabel;
            if (accessibilityLabel == null) {
              const intl5 = Badge(obj[14]).intl;
              accessibilityLabel = intl5.string(Badge(obj[14]).t.w4m945);
            }
            obj19.accessibilityLabel = accessibilityLabel;
            obj19.onPress = function onPress() {
              onPress = onPress.onPress;
              let onPressResult;
              if (onPress != null) {
                onPressResult = onPress({});
              }
              return onPressResult;
            };
            const obj20 = { size: "sm", color: tmp3(obj[4]).colors.INTERACTIVE_ICON_DEFAULT };
            obj19.children = tmp36(IconComponent, obj20);
            tmp36Result3 = tmp36(Badge(obj[25]).PressableOpacity, obj19);
          }
        }
        const items11 = [tmp36Result3];
        if (!tmp8) {
          items11[1] = null;
          obj18.children = items11;
          items7[2] = tmp31(tmp32, obj18);
          obj8.children = items7;
          items6[1] = tmp31(tmp32, obj8);
          obj4.children = items6;
          return tmp31(tmp32, obj4);
        } else {
          const obj21 = {
            ref: chatButtonRef,
            style: mentionBadge.squircleButton,
            accessibilityRole: "button",
            accessibilityLabel: null,
            onPress: null,
            children: null,
          };
          const intl6 = Badge(obj[14]).intl;
          obj21.accessibilityLabel = intl6.string(Badge(obj[14]).t.kkKapG);
          obj21.onPress = callback1;
          const obj22 = { size: "sm", color: tmp3(obj[4]).colors.INTERACTIVE_ICON_DEFAULT };
          const items12 = [tmp36(Badge(obj[29]).ChatIcon, obj22)];
          if (mentionCount > 0) {
            Badge = Badge(obj[30]).Badge;
            obj = { value: mentionCount, style: null };
            mentionBadge = mentionBadge.mentionBadge;
            obj.style = mentionBadge;
            let tmp36Result4 = tmp36(Badge, obj);
          } else {
            tmp36Result4 = null;
            if (hasUnread) {
              const obj23 = {
                size: Badge(obj[31]).CHANNEL_BADGE_SIZE,
                maskSize: 2,
                maskColor: mentionBadge.unreadBadgeMask.color,
                style: mentionBadge.unreadBadge,
              };
              tmp36Result4 = tmp36(tmp3(obj[31]), obj23);
              const tmp3Result = tmp3(obj[31]);
            }
          }
          items12[1] = tmp36Result4;
          obj21.children = items12;
          tmp31(Badge(obj[25]).PressableOpacity, obj21);
        }
      }
      XSmallIcon = Badge(obj[23]).XSmallIcon;
    }
  }
  sum1 = 44 + tmp3(obj[4]).space.PX_12;
}
export function getBottomBarDefaultHeight(bottom) {
  const _Math = Math;
  const space = nativeDefault.space;
  if (isIOSResult) {
    const diff = bottom - space.PX_20;
    let maxResult = max(diff, nativeDefault.space.PX_8);
  } else {
    maxResult = max(bottom, space.PX_8);
  }
  return 44 + (maxResult + PX_12);
}
