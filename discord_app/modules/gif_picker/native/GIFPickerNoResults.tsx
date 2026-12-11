// discord_app/modules/gif_picker/native/GIFPickerNoResults.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import useExpressionPickerInsetsDefault from "../../expression_picker/native/useExpressionPickerInsets.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = fn;
const ScrollView = fn(17).ScrollView;
fn(1071).GIFPickerResultTypes;
const jsx = fn(21).jsx;
const createStyles = fn(5238);
const obj = {
  emptyStateContainer: { padding: 0, flex: 1 },
  emptyStateBody: { color: nativeDefault.colors.TEXT_SUBTLE },
  emptyStateImage: null,
};
let obj3 = { color: nativeDefault.colors.TEXT_SUBTLE };
obj.emptyStateImage = { marginBottom: nativeDefault.space.PX_8, marginTop: 0 };
let closure_7 = createStyles.createStyles(obj);
const obj4 = { marginBottom: nativeDefault.space.PX_8, marginTop: 0 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/gif_picker/native/GIFPickerNoResults.tsx");

export default noop.memo(function GIFPickerNoResults(inActionSheet) {
  inActionSheet = inActionSheet.inActionSheet;
  importDefault = undefined;
  ({ categoryType, favoritesQuery } = inActionSheet);
  const tmp = closure_7();
  const safeAreaBottomKeyboardAware = useExpressionPickerInsetsDefault({
    hasCategories: false,
  }).safeAreaBottomKeyboardAware;
  items = [safeAreaBottomKeyboardAware];
  const memo = noop.useMemo(() => ({ paddingBottom: safeAreaBottomKeyboardAware, flex: 1 }), items);
  const searchEmptySource = safeAreaBottomKeyboardAware(11115).useSearchEmptySource();
  if (categoryType === GIFPickerResultTypes.FAVORITES) {
    const intl2 = tmp4(1113).intl;
    let stringResult = intl2.string(tmp4(1113).t.ZH4o6l);
  } else {
    const intl = tmp4(1113).intl;
    stringResult = intl.string(tmp4(1113).t["5dX4UM"]);
  }
  importDefault = stringResult;
  const items1 = [stringResult, favoritesQuery];
  const effect = noop.useEffect(() => {
    const timeout = setTimeout(() => {
      const AccessibilityAnnouncer = safeAreaBottomKeyboardAware(dependencyMap[9]).AccessibilityAnnouncer;
      return AccessibilityAnnouncer.announce(closure_1_1, "polite");
    }, 1000);
    return () => clearTimeout(closure_0);
  }, items1);
  const obj2 = safeAreaBottomKeyboardAware(11115);
  const modalDismissGuardRefreshControl = safeAreaBottomKeyboardAware(11119).useModalDismissGuardRefreshControl();
  if (inActionSheet) {
    let BottomSheetScrollView = tmp4(6990).BottomSheetScrollView;
  } else {
    BottomSheetScrollView = ScrollView;
  }
  const obj3 = {
    contentContainerStyle: memo,
    keyboardShouldPersistTaps: "always",
    refreshControl: null,
    children: null,
  };
  let tmp10;
  if (inActionSheet) {
    tmp10 = modalDismissGuardRefreshControl;
  }
  obj3.refreshControl = tmp10;
  obj3.children = jsx(safeAreaBottomKeyboardAware(1188).RefreshEmptyState, {
    source: searchEmptySource,
    body: stringResult,
    bodyStyle: tmp.emptyStateBody,
    containerStyle: tmp.emptyStateContainer,
    imageStyle: tmp.emptyStateImage,
  });
  return (
    <BottomSheetScrollView contentContainerStyle={memo} keyboardShouldPersistTaps="always" refreshControl={null}>
      {null}
    </BottomSheetScrollView>
  );
});
