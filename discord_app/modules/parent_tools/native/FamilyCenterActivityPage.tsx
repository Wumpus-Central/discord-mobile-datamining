// discord_app/modules/parent_tools/native/FamilyCenterActivityPage.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import common_SafeAreaView from "../../../components_native/common/SafeAreaView.tsx";
import useUserLinks from "../hooks/useUserLinks.tsx";
import useShowParentAgeLockoutDefault from "../hooks/useShowParentAgeLockout.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const FamilyCenterDataConfirmationDefault = tmp2(12609);
const FamilyCenterLockedParentDefault = tmp2(16943);
const FamilyCenterParentalConsentNoticeDefault = tmp2(16945);
const FamilyCenterParentVerificationNoticeDefault = tmp2(16947);
const FamilyCenterActivityBannerDefault = tmp2(16948);
const FamilyCenterFeatureRowDefault = tmp2(16958);
const FamilyCenterActivityCardDefault = tmp2(16962);
require = fn;
get_ActivityIndicator = fn(17);
({ View: c3, ScrollView: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5244);
let obj2 = { scrollView: { flex: 1 }, dataConfirmation: { marginTop: nativeDefault.space.PX_8 }, container: null };
let obj3 = { marginTop: nativeDefault.space.PX_8 };
obj2.container = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterActivityPage.tsx");

export default function FamilyCenterActivityPage() {
  let dataConfirmation = closure_8();
  let tmp = dependencyMap;
  let tmp2 = importDefault;
  const activeLinkUserIds = useUserLinks.useActiveLinkUserIds();
  const tmp3 = useShowParentAgeLockoutDefault();
  const obj2 = { style: dataConfirmation.scrollView, children: null };
  const obj3 = { style: dataConfirmation.container, children: null };
  if (tmp3) {
    let tmp4Result = hasOwnProperty(FamilyCenterLockedParentDefault, { showDisconnect: true });
  } else {
    tmp4Result = hasOwnProperty(FamilyCenterParentalConsentNoticeDefault, {});
  }
  items = [tmp4Result];
  if (tmp3) {
    const obj4 = { bottom: true, children: null };
    items[1] = null;
    obj3.children = items;
    obj4.children = metroImportDefault(React3, obj3);
    obj2.children = hasOwnProperty(common_SafeAreaView.SafeAreaPaddingView, obj4);
    return hasOwnProperty(React4, obj2);
  } else if (0 === activeLinkUserIds.length) {
    const obj5 = { children: null };
    const items1 = [
      hasOwnProperty(FamilyCenterParentVerificationNoticeDefault, {}),
      hasOwnProperty(FamilyCenterActivityBannerDefault, {}),
      hasOwnProperty(FamilyCenterFeatureRowDefault, {}),
    ];
    const obj6 = { style: null, children: null };
    dataConfirmation = dataConfirmation.dataConfirmation;
    obj6.style = dataConfirmation;
    tmp2 = FamilyCenterDataConfirmationDefault;
    tmp = hasOwnProperty(tmp2, {});
    obj6.children = tmp;
    items1[3] = hasOwnProperty(React3, obj6);
    obj5.children = items1;
    let tmp4Result1 = metroImportDefault(timestampProducer, obj5);
  } else {
    tmp4Result1 = hasOwnProperty(FamilyCenterActivityCardDefault, {});
  }
}
