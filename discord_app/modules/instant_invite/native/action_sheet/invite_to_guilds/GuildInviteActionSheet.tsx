// === Module 15514: GuildInviteActionSheet ===

// Module 15514 (GuildInviteActionSheet)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import native from "native" /* 1188 */;
import Text_Text from "Text/Text" /* 5736 */;
import Search_SearchBar from "Search/SearchBar" /* 7388 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7619 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7620 */;
import InstantInviteUtilsDefault from "InstantInviteUtils" /* 10567 */;
import _modDef15515 from "module_15515" /* 15515 */;
import _modDef15516 from "module_15516" /* 15516 */;
import GuildInviteRowDefault from "GuildInviteRow" /* 15517 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

require = fn;
function EmptyGuildList() {
  const obj = { containerStyle: closure_8().emptyStateContainer, title: null, body: null, darkSource: null, lightSource: null };
  const intl = util.intl;
  obj.title = intl.string(util.t["2bfiLk"]);
  const intl2 = util.intl;
  obj.body = intl2.string(util.t.V6nAfF);
  obj.darkSource = _modDef15515;
  obj.lightSource = _modDef15516;
  return timestampProducer(native.ThemedEmptyState, obj);
}
function GuildList(recipientId) {
  recipientId = recipientId.recipientId;
  const source = recipientId.source;
  _slicedToArray = undefined;
  dependencyMap = closure_8();
  let obj = recipientId(15512);
  [arr, arr2] = recipientId(15512).useServerInviteRows(recipientId, recipientId.query);
  if (0 === arr.length) {
    if (0 === arr2.length) {
      items = [];
    }
    let tmp5 = 0 === arr.length;
    if (!tmp5) {
      tmp5 = 0 === arr2.length;
    }
    _slicedToArray = tmp5;
    const obj2 = {
      renderItem(arg0) {
          ({ item, start, end } = arg0);
          return timestampProducer(GuildInviteRowDefault, { row: item, recipientId, source, start, end });
        },
      contentContainerStyle: null,
      sections: null,
      renderSectionHeader: null,
      stickySectionHeadersEnabled: true,
      keyExtractor: null,
      ListEmptyComponent: null
    };
    let num = 0;
    if (tmp5) {
      num = 24;
    }
    const obj3 = { paddingTop: num, paddingBottom: source(7320)().insets.bottom + source(575).space.PX_16 };
    obj2.contentContainerStyle = obj3;
    obj2.sections = items;
    obj2.renderSectionHeader = function renderSectionHeader(section) {
      section = section.section;
      let tmp = null;
      if (!closure_3) {
        let tmp2 = null;
        if (section.data.length > 0) {
          const obj = { style: sectionTitle.sectionTitle, variant: "body-sm/semibold", color: "text-default", children: section.title };
          tmp2 = timestampProducer(Text_Text.Text, obj);
        }
        tmp = tmp2;
      }
      return tmp;
    };
    obj2.keyExtractor = function keyExtractor(guild) {
      return guild.guild.id;
    };
    obj2.ListEmptyComponent = EmptyGuildList;
    return closure_6(tmp(13423).UserProfileStackedActionSheetSectionList, obj2);
  }
  const obj4 = { title: null, data: null };
  const intl = tmp(1113).intl;
  obj4.title = intl.string(recipientId(1113).t["u+Ithu"]);
  obj4.data = arr;
  items = [obj4, ];
  const obj5 = { title: null, data: null };
  const intl2 = tmp(1113).intl;
  obj5.title = intl2.string(recipientId(1113).t["c5T+X/"]);
  obj5.data = arr2;
  items[1] = obj5;
  const tmp3 = _slicedToArray(recipientId(15512).useServerInviteRows(recipientId, recipientId.query), 2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5218);
let obj2 = { content: { paddingHorizontal: nativeDefault.space.PX_16 }, searchbarWrapper: null, sectionTitle: null, emptyStateContainer: null };
let obj3 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.searchbarWrapper = { rowGap: 8, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
let obj4 = { rowGap: 8, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
obj2.sectionTitle = { paddingBottom: 6, paddingTop: 24, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
obj2.emptyStateContainer = { margin: 24 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/instant_invite/native/action_sheet/invite_to_guilds/GuildInviteActionSheet.tsx");

export default function GuildInviteActionSheet(arg0) {
  ({ recipientId, source } = arg0);
  const tmp = closure_8();
  const tmp2 = _slicedToArray(noop.useState(""), 2);
  closure_0 = tmp2[1];
  const obj = { title: null };
  const intl = util.intl;
  obj.title = intl.string(util.t.HvoZQD);
  const obj2 = { scrollable: true, startExpanded: true, header: timestampProducer(BottomSheetTitleHeader.BottomSheetTitleHeader, obj), contentStyles: tmp.content, children: null };
  const obj3 = { style: tmp.searchbarWrapper, children: null };
  const obj4 = {
    onChange: function handleQueryChange(arg0) {
      closure_0(arg0);
    },
    placeholder: null
  };
  const intl2 = util.intl;
  obj4.placeholder = intl2.string(util.t.uohsSv);
  items = [timestampProducer(Search_SearchBar.SearchBar, obj4), ];
  const obj5 = { variant: "body-xs/medium", color: "text-subtle", children: null };
  const intl3 = util.intl;
  const tmp3 = timestampProducer(BottomSheetTitleHeader.BottomSheetTitleHeader, obj);
  obj5.children = intl3.format(util.t["4UyUHh"], { xDays: InstantInviteUtilsDefault.INVITE_OPTIONS_7_DAYS.label });
  items[1] = timestampProducer(Text_Text.Text, obj5);
  obj3.children = items;
  const items1 = [metroImportDefault(View, obj3), timestampProducer(GuildList, { query: tmp2[0], recipientId, source })];
  obj2.children = items1;
  return metroImportDefault(Sheet_BottomSheet.BottomSheet, obj2);
};