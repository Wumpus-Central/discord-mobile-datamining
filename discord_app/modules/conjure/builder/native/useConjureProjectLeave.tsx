// discord_app/modules/conjure/builder/native/useConjureProjectLeave.tsx
import RootNavigationRef from "../../../main_tabs_v2/RootNavigationRef.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/useConjureProjectLeave.tsx");

export default function useConjureProjectLeave(onBack) {
  ({ home: require, isShowing } = onBack);
  onBack = onBack.onBack;
  const onClose = onBack.onClose;
  onBack.useRef(false);
  onBack.useRef({ isShowing, onBack });
  const layoutEffect = onBack.useLayoutEffect(() => {
    closure_5.current = { isShowing, onBack };
  });
  const callback = onBack.useCallback(() => {
    let current = ref.current;
    if (current) {
      const current2 = ref2.current;
      current = current2.isShowing();
    }
    if (current) {
      ref.current = false;
      const current3 = ref2.current;
      current3.onBack();
    }
  }, []);
  const conjureProjectLeaveRequests = require("conjureProjectLeaveRequests").useConjureProjectLeaveRequests(
    onBack.projectId,
    (type) => {
      if ("moved" === type.type) {
        closure_4.current = type.guildId !== require;
        callback();
      } else if (isShowing()) {
        onClose();
      }
    },
  );
  items = [callback];
  const effect = onBack.useEffect(() => {
    let rootNavigationRef = RootNavigationRef.getRootNavigationRef();
    if (rootNavigationRef != null) {
      rootNavigationRef.addListener("state", callback);
    }
    return () => {
      const rootNavigationRef = require("RootNavigationRef").getRootNavigationRef();
      if (rootNavigationRef != null) {
        rootNavigationRef.removeListener("state", callback);
      }
      const obj = require("RootNavigationRef");
    };
  }, items);
}
