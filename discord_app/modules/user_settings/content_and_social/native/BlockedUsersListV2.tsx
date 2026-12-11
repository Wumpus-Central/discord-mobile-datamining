// === Module 16832: BlockedUsersListV2 ===

// Module 16832 (BlockedUsersListV2)
import initialize from "initialize" /* 504 */;
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import native from "native" /* 1188 */;
import Text_Text from "Text/Text" /* 5762 */;
import TableRowGroup from "TableRowGroup" /* 6947 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7624 */;
import useAnalyticsLocations from "useAnalyticsLocations" /* 7666 */;
import BlockedIllustration from "BlockedIllustration" /* 16833 */;
import BlockedUserRowV2Default from "BlockedUserRowV2" /* 16840 */;
import noop from "module_19" /* 19 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;

const useAnalyticsLocationsDefault = useAnalyticsLocations;

require = fn;
function BlockedUsersList(userIds) {
  userIds = userIds.userIds;
  const tmp = closure_7();
  useAnalyticsLocationsDefault;
  if (0 === userIds.length) {
    const obj = { Illustration: BlockedIllustration.BlockedIllustration, body: null };
    const intl = util.intl;
    obj.body = intl.string(util.t.nnsFif);
    let tmp7 = hasOwnProperty(native.EmptyState, obj);
  } else {
    const obj2 = { value: tmp4, children: null };
    const obj3 = { bottom: true, style: tmp.list, children: null };
    const obj4 = { children: null };
    const obj5 = { style: tmp.sectionLabelStyle, variant: "body-sm/semibold", color: "text-default", children: null };
    const intl2 = util.intl;
    const obj6 = { numberOfBlockedUsers: userIds.length };
    obj5.children = intl2.formatToPlainString(util.t["c+JVEB"], obj6);
    items = [hasOwnProperty(Text_Text.Text, obj5), ];
    const obj7 = { hasIcons: true, children: userIds.map((userId) => closure_1_5(BlockedUserRowV2Default, { userId }, userId)) };
    const intl3 = util.intl;
    items[1] = hasOwnProperty(TableRowGroup.TableRowGroup, obj7, intl3.string(util.t.PFOUKW));
    obj4.children = items;
    obj3.children = timestampProducer(ScrollView, obj4);
    obj2.children = hasOwnProperty(common_SafeAreaView.SafeAreaPaddingView, obj3);
    tmp7 = hasOwnProperty(useAnalyticsLocations.AnalyticsLocationProvider, obj2);
  }
  return tmp7;
}
const ScrollView = fn(17).ScrollView;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5242);
let obj2 = { list: { flex: 1, paddingTop: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 }, sectionLabelStyle: null };
let obj3 = { flex: 1, paddingTop: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 };
obj2.sectionLabelStyle = { marginTop: nativeDefault.space.PX_12, marginBottom: nativeDefault.space.PX_8 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/content_and_social/native/BlockedUsersListV2.tsx");

export default function ConnectedBlockedUsersList() {
  items = [RelationshipStore];
  return hasOwnProperty(BlockedUsersList, { userIds: initialize.useStateFromStoresArray(items, () => blockedIDs.getBlockedIDs()) });
};