// === Module 7494: SceneLoadingIndicator ===

// Module 7494 (SceneLoadingIndicator)
import ActivityIndicator_ActivityIndicator from "ActivityIndicator/ActivityIndicator" /* 6787 */;
import NavScrim from "NavScrim" /* 7495 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5315);
let closure_5 = createStyles.createStyles({ loadingContainer: { flex: 1, paddingTop: 40 } });
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Navigator/native/SceneLoadingIndicator.native.tsx");

export function SceneLoadingIndicator() {
  const obj = { style: closure_5().loadingContainer, children: null };
  items = [React3(ActivityIndicator_ActivityIndicator.ActivityIndicator, {}), React3(NavScrim.NavScrim, {})];
  obj.children = items;
  return React4(View, obj);
}