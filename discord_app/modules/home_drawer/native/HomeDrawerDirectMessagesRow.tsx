// === Module 18497: HomeDrawerDirectMessagesRow ===

// Module 18497 (HomeDrawerDirectMessagesRow)
import initialize from "initialize" /* 504 */;
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import Text_Text from "Text/Text" /* 5707 */;
import HomeDrawerExperiment from "HomeDrawerExperiment" /* 15819 */;
import HomeDrawerShared from "HomeDrawerShared" /* 18494 */;
import noop from "module_19" /* 19 */;
import PresenceStore from "PresenceStore" /* 5569 */;
import RelationshipStore from "RelationshipStore" /* 5128 */;

require = fn;
function HomeDrawerDMsRow() {
  const tmp = closure_9();
  items = [RelationshipStore, PresenceStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    friendIDs = friendIDs.getFriendIDs();
    return friendIDs.filter((item) => status.getStatus(item) !== constants.OFFLINE).length;
  });
  let tmp5 = null;
  if (stateFromStores > 0) {
    const obj2 = { style: tmp.subtitle, children: null };
    const obj3 = { style: tmp.onlineDot };
    const items1 = [metroImportDefault(View, obj3), ];
    const obj4 = { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: null };
    const intl = util.intl;
    const obj5 = { numFriends: stateFromStores };
    obj4.children = intl.format(util.t.N5UIKr, obj5);
    items1[1] = metroImportDefault(Text_Text.Text, obj4);
    obj2.children = items1;
    tmp5 = React5(View, obj2);
  }
  const obj6 = { title: null, subtitle: null };
  const obj7 = { variant: "body-md/medium", color: "text-default", lineClamp: 1, children: null };
  const intl2 = util.intl;
  obj7.children = intl2.string(util.t.YUU0RF);
  obj6.title = metroImportDefault(Text_Text.Text, obj7);
  obj6.subtitle = tmp5;
  return metroImportDefault(HomeDrawerShared.HomeDrawerSharedItem, obj6);
}
const View = fn(17).View;
const StatusTypes = fn(1071).StatusTypes;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5186);
let obj2 = { subtitle: { flexDirection: "row", alignItems: "center", gap: 4 }, onlineDot: null };
let size = { width: 8, height: 8, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
obj2.onlineDot = size;
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/home_drawer/native/HomeDrawerDirectMessagesRow.tsx");

export default function HomeDrawerDMsRowWrapper() {
  const MobileHomeDrawerExperiment = HomeDrawerExperiment.MobileHomeDrawerExperiment;
  let tmp2 = null;
  if (MobileHomeDrawerExperiment.useConfig({ location: "dm-expanded-children" }).enableHome) {
    tmp2 = null;
    if (!tmp) {
      tmp2 = metroImportDefault(HomeDrawerDMsRow, {});
    }
  }
  return tmp2;
};