// === Module 19671: useEdgeOnlySwipeExit ===

// Module 19671 (useEdgeOnlySwipeExit)
import MainTabsNavigatorPanelContext from "MainTabsNavigatorPanelContext" /* 12293 */;
import noop from "module_19" /* 19 */;

const MainTabsNavigatorPanelContextDefault = MainTabsNavigatorPanelContext;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/useEdgeOnlySwipeExit.tsx");

export default function useEdgeOnlySwipeExit(edgeSwipeOnlyActive) {
  closure_0 = edgeSwipeOnlyActive;
  const edgeSwipeOnly = noop.useContext(MainTabsNavigatorPanelContextDefault).edgeSwipeOnly;
  const context = noop.useContext(MainTabsNavigatorPanelContext.MainTabsChannelScreenStackContext);
  let edgeSwipeOnly1;
  if (context != null) {
    edgeSwipeOnly1 = context.edgeSwipeOnly;
  }
  if (edgeSwipeOnly1 == null) {
    edgeSwipeOnly1 = null;
  }
  items = [edgeSwipeOnlyActive, edgeSwipeOnly, edgeSwipeOnly1];
  const effect = noop.useEffect(() => {
    if (closure_0) {
      let result = edgeSwipeOnly.set(true);
      if (edgeSwipeOnly1 != null) {
        let result1 = edgeSwipeOnly1.set(true);
      }
      return () => {
        const result = edgeSwipeOnly.set(false);
        if (edgeSwipeOnly1 != null) {
          const result1 = edgeSwipeOnly1.set(false);
        }
      };
    }
  }, items);
};