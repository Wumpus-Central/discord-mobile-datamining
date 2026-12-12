// === Module 19576: SearchScreenLayout ===

// Module 19576 (SearchScreenLayout)
import AppFreezerDefault from "AppFreezer" /* 18995 */;
import useSearchMessageResultsVisibilityDefault from "useSearchMessageResultsVisibility" /* 19577 */;
import SearchTabsLayoutDefault from "SearchTabsLayout" /* 19579 */;
import AutocompleteScreenDefault from "AutocompleteScreen" /* 19692 */;
import noop from "module_19" /* 19 */;
import SearchQueryStore from "SearchQueryStore" /* 13337 */;

const require = fn;
function SearchFreezeContainer(visible) {
  visible = visible.visible;
  ({ children, containerStyle } = visible);
  const tmp = closure_8();
  const obj = { manualFreeze: !visible, placeholder: null, children: null };
  items = [containerStyle, visible ? tmp.visible : tmp.hidden];
  obj.children = hasOwnProperty(View, { style: items, "aria-hidden": !visible, children });
  return hasOwnProperty(AppFreezerDefault, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5244);
let closure_8 = createStyles.createStyles({ hidden: { opacity: 0 }, visible: { flex: 1 } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/components/layout/SearchScreenLayout.tsx");

export default noop.memo(function SearchScreenLayout(width) {
  const searchContext = width.searchContext;
  const containerStyle = width.containerStyle;
  items = [SearchQueryStore];
  const items1 = [searchContext];
  const stateFromStores = searchContext(504).useStateFromStores(items, () => SearchQueryStore.isAutocompleteVisible(searchContext), items1);
  useSearchMessageResultsVisibilityDefault(searchContext, !stateFromStores);
  const obj2 = { children: null };
  const obj = searchContext(504);
  const items2 = [closure_5(SearchFreezeContainer, { visible: !stateFromStores, containerStyle, children: closure_5(SearchTabsLayoutDefault, { searchContext, width: width.width }) }), ];
  const obj3 = { visible: !stateFromStores, containerStyle, children: closure_5(SearchTabsLayoutDefault, { searchContext, width: width.width }) };
  items2[1] = closure_5(SearchFreezeContainer, { visible: stateFromStores, containerStyle, children: closure_5(AutocompleteScreenDefault, { searchContext }) });
  obj2.children = items2;
  return closure_7(closure_6, obj2);
});