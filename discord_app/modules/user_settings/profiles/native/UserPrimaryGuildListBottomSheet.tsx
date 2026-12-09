// discord_app/modules/user_settings/profiles/native/UserPrimaryGuildListBottomSheet.tsx
import applyDefault from "../../../../../_runtime/00012_apply.js";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import GuildIconDefault from "../../../guild/native/GuildIcon.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import Form from "../../../../design/void/Form/native/index.tsx";
import GuildTagAnalytics from "../../../guild_tag/GuildTagAnalytics.tsx";
import openGuildTagCreateFlowDefault from "../../../guild_tag/native/openGuildTagCreateFlow.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const GuildTagBadgeSize = fn(8397).GuildTagBadgeSize;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5204);
let obj = {
  titleContainer: { paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  guildIcon: { marginLeft: 4 },
  tag: { padding: 2 },
  tagStyles: null,
  divider: null,
  itemTrailingStyle: null,
  searchContainer: null,
  searchRow: null,
  searchField: null,
  emptyState: null,
  noResults: null,
};
const PlatformUtils = fn(1381);
let num = 18;
if (PlatformUtils.isAndroid()) {
  num = 16;
}
obj.tagStyles = { lineHeight: num };
obj.divider = { backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
obj.itemTrailingStyle = { flexDirection: "row", alignItems: "center", gap: 8, height: 20 };
obj.searchContainer = { paddingHorizontal: 16, paddingTop: 16 };
obj.searchRow = { flexDirection: "row", alignItems: "center", gap: 8 };
obj.searchField = { flex: 1 };
obj.emptyState = { alignItems: "center" };
obj.noResults = { padding: 16, textAlign: "center" };
let closure_10 = createStyles.createStyles(obj);
let closure_11 = noop.memo(function Item(item) {
  item = item.item;
  ({ selected, onSelectGuild: importDefault } = item);
  ({ start, end, showNoneIcon } = item);
  const tmp = closure_10();
  if (item != null) {
    const profile = item.profile;
  }
  let guildTagBadgeUrl = null != item;
  if (guildTagBadgeUrl) {
    let badge;
    if (profile != null) {
      badge = profile.badge;
    }
    guildTagBadgeUrl = item(8669).getGuildTagBadgeUrl(item.id, badge, GuildTagBadgeSize.SIZE_24);
    let obj = item(8669);
  }
  const radioA11yNative = item(5265).useRadioA11yNative({ selected });
  ({ accessibilityRole, accessibilityState } = radioA11yNative);
  const obj3 = {
    start,
    end,
    onPress() {
      let id;
      if (item != null) {
        id = item.id;
      }
      if (id == null) {
        id = null;
      }
      closure_1_1(id);
      ActionSheetActionCreatorsDefault.hideActionSheet();
    },
    label: null,
    icon: null,
    accessibilityRole: null,
    accessibilityState: null,
    trailing: null,
  };
  if (null != item) {
    let name = item.name;
  } else {
    const intl = tmp7(1113).intl;
    name = intl.string(tmp7(1113).t.PoWNfe);
  }
  obj3.label = name;
  if (null != item) {
    const obj4 = { style: tmp.guildIcon, guild: item, size: tmp7(6668).GuildIconSizes.SMALL_32 };
    let tmp10Result = closure_7(GuildIconDefault, obj4);
  } else {
    tmp10Result = null;
    if (showNoneIcon) {
      const obj5 = { IconComponent: tmp7(11700).DenyIcon };
      tmp10Result = closure_7(tmp7(6817).TableRow.Icon, obj5);
    }
  }
  obj3.icon = tmp10Result;
  obj3.accessibilityRole = accessibilityRole;
  obj3.accessibilityState = accessibilityState;
  const obj6 = { style: tmp.itemTrailingStyle, children: null };
  let tmp10Result2 = null != item;
  if (tmp10Result2) {
    tmp10Result2 = null != profile;
  }
  if (tmp10Result2) {
    const obj12 = {
      containerStyles: null,
      textStyle: null,
      guildTag: null,
      guildBadge: null,
      badgeSize: null,
      textVariant: "heading-sm/semibold",
      textColor: "text-strong",
    };
    ({ tag: obj7.containerStyles, tagStyles: obj7.textStyle } = tmp);
    const tag = profile.tag;
    obj12.guildTag = tag;
    obj12.guildBadge = guildTagBadgeUrl;
    obj12.badgeSize = GuildTagBadgeSize.SIZE_16;
    tmp10Result2 = closure_7(tmp7(9330).BaseGuildTagChiplet, obj12);
  }
  items = [tmp10Result2, closure_7(item(6910).FormRadio, { selected })];
  obj6.children = items;
  obj3.trailing = closure_8(View, obj6);
  return closure_7(item(6817).TableRow, obj3);
});
const UserPrimaryGuildListBottomSheet = "UserPrimaryGuildListBottomSheet";
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/UserPrimaryGuildListBottomSheet.tsx");

export default function UserPrimaryGuildListBottomSheet(availableGuilds) {
  availableGuilds = availableGuilds.availableGuilds;
  const selectedGuildId = availableGuilds.selectedGuildId;
  ({ onSelectGuild: dependencyMap, isUserProfileEditingRefresh } = availableGuilds);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  let first;
  let ref;
  c7 = undefined;
  let memo;
  let memo1;
  const tmp = closure_10();
  noop = tmp;
  let intl = availableGuilds(1113).intl;
  const string = intl.string;
  const t = availableGuilds(1113).t;
  if (isUserProfileEditingRefresh) {
    let stringResult = string(t["DUD+5n"]);
    let tmp6 = tmp2;
  } else {
    stringResult = string(t.Fo0g9x);
    tmp6 = tmp2;
  }
  function handleCreateGuildTag() {
    const result = GuildTagAnalytics.trackServerTagCreateClicked(UserPrimaryGuildListBottomSheet, false);
    ActionSheetActionCreatorsDefault.hideActionSheet();
    openGuildTagCreateFlowDefault(c7, AnalyticsLocationDefault.USER_SETTINGS_GUILD_TAG_CREATE_UPSELL);
  }
  const tmp7 = isUserProfileEditingRefresh(noop.useState(""), 2);
  first = tmp7[0];
  ref = noop.useRef(null);
  const guildTagCreationUpsell = tmp6(14587).useGuildTagCreationUpsell(UserPrimaryGuildListBottomSheet);
  ({ creatableGuilds: c7, isUpsellVisible } = guildTagCreationUpsell);
  items = [availableGuilds];
  memo = noop.useMemo(() => applyDefault.sortBy(availableGuilds, (name) => name.name.toLowerCase()), items);
  const items1 = [memo, first];
  memo1 = noop.useMemo(() => {
    let formatted = first.trim().toLowerCase();
    if ("" === formatted) {
      items = [null];
      HermesBuiltin.arraySpread(memo, 1);
      let found = items;
    } else {
      found = memo.filter((name) => {
        formatted = name.name.toLowerCase();
        let hasItem = formatted.includes(formatted);
        if (!hasItem) {
          const profile = name.profile;
          let flag;
          if (profile != null) {
            if (profile.tag != null) {
              const formatted1 = str2.toLowerCase();
              flag = formatted1.includes(formatted);
            }
          }
          if (flag == null) {
            flag = false;
          }
          hasItem = flag;
        }
        return hasItem;
      });
    }
    return found;
  }, items1);
  const items2 = [first];
  const effect = noop.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      current.scrollToOffset({ offset: 0, animated: false });
    }
  }, items2);
  const items3 = [memo1, first];
  const effect1 = noop.useEffect(() => {
    if ("" !== first.trim()) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const intl = util.intl;
      const obj = { count: memo1.length };
      AccessibilityAnnouncer.announce(intl.formatToPlainString(util.t.ZGVL3g, obj), "polite");
    }
  }, items3);
  if (0 === availableGuilds.length) {
    if (null == selectedGuildId) {
      if (isUpsellVisible) {
        let obj = { children: null };
        let obj2 = { title: stringResult, subtitle: null };
        const intl7 = tmp6(1113).intl;
        obj2.subtitle = intl7.string(tmp6(1113).t["NV+MBV"]);
        const items4 = [c7(tmp6(7612).BottomSheetTitleHeader, obj2)];
        const obj3 = { style: tmp.emptyState, children: null };
        const obj4 = { text: null, onPress: null };
        const intl8 = tmp6(1113).intl;
        obj4.text = intl8.string(tmp6(1113).t["65zBhE"]);
        obj4.onPress = handleCreateGuildTag;
        obj3.children = c7(tmp6(5739).Button, obj4);
        items4[1] = c7(first, obj3);
        obj.children = items4;
        return memo(tmp6(7669).ActionSheet, obj);
      }
    }
  }
  const obj5 = { placeholder: null, accessibilityLabel: null, onChange: null };
  const intl2 = tmp6(1113).intl;
  obj5.placeholder = intl2.string(tmp6(1113).t.uohsSv);
  const intl3 = tmp6(1113).intl;
  obj5.accessibilityLabel = intl3.string(tmp6(1113).t.uohsSv);
  obj5.onChange = tmp7[1];
  const tmp16 = c7(tmp6(7381).SearchBar, obj5);
  const obj6 = { scrollable: true, startExpanded: !isUserProfileEditingRefresh, header: null, children: null };
  const tmp6Result = tmp6(14587);
  const items5 = [
    c7(first, {
      style: tmp.titleContainer,
      children: c7(tmp6(5725).Text, {
        variant: "heading-lg/semibold",
        color: "mobile-text-heading-primary",
        accessibilityRole: "header",
        children: stringResult,
      }),
    }),
  ];
  const obj8 = { style: tmp.searchContainer, children: null };
  let tmp17Result = tmp16;
  if (isUpsellVisible) {
    const obj9 = { style: tmp.searchRow, children: null };
    const obj10 = { style: tmp.searchField, children: tmp16 };
    const items6 = [tmp15(tmp19, obj10)];
    const obj11 = { text: null, accessibilityLabel: null, variant: "secondary", size: "lg", onPress: null };
    const intl4 = tmp6(1113).intl;
    obj11.text = intl4.string(tmp6(1113).t.CumH4u);
    const intl5 = tmp6(1113).intl;
    obj11.accessibilityLabel = intl5.string(tmp6(1113).t.xO5QzM);
    obj11.onPress = handleCreateGuildTag;
    items6[1] = tmp15(tmp6(5739).Button, obj11);
    obj9.children = items6;
    tmp17Result = tmp17(tmp19, obj9);
  }
  const obj12 = { children: null };
  obj8.children = tmp17Result;
  items5[1] = c7(first, obj8);
  obj12.children = items5;
  obj6.header = memo(memo1, obj12);
  const obj13 = {
    ref,
    maintainVisibleContentPosition: { disabled: true },
    accessibilityRole: "radiogroup",
    accessibilityLabel: stringResult,
    keyboardShouldPersistTaps: "handled",
    ListEmptyComponent: null,
    ItemSeparatorComponent: null,
    data: null,
    contentContainerStyle: null,
    keyExtractor: null,
    renderItem: null,
  };
  const obj14 = { variant: "body-md/normal", color: "text-muted", style: tmp.noResults, children: null };
  const intl6 = tmp6(1113).intl;
  obj14.children = intl6.formatToPlainString(tmp6(1113).t.ZGVL3g, { count: 0 });
  obj13.ListEmptyComponent = c7(tmp6(5725).Text, obj14);
  obj13.ItemSeparatorComponent = function ItemSeparatorComponent() {
    return metroImportDefault(Form.FormDivider, { iconPush: true, style: divider.divider });
  };
  obj13.data = memo1;
  obj13.contentContainerStyle = { padding: 16 };
  obj13.keyExtractor = function keyExtractor(id) {
    let str = "none-guild-type";
    if (null != id) {
      str = id.id;
    }
    return str;
  };
  obj13.renderItem = function renderItem(arg0) {
    ({ item, index } = arg0);
    const obj = {
      start: 0 === index,
      end: index === memo1.length - 1,
      item,
      selected: null,
      onSelectGuild: null,
      showNoneIcon: null,
    };
    let tmp3 = selectedGuildId;
    if (selectedGuildId == null) {
      tmp3 = null;
    }
    let id;
    if (item != null) {
      id = item.id;
    }
    if (id == null) {
      id = null;
    }
    obj.selected = tmp3 === id;
    obj.onSelectGuild = onSelectGuild;
    obj.showNoneIcon = isUserProfileEditingRefresh;
    return metroImportDefault(closure_11, obj);
  };
  obj6.children = c7(tmp6(7587).BottomSheetFlashList, obj13);
  return c7(tmp6(7613).BottomSheet, obj6);
}
