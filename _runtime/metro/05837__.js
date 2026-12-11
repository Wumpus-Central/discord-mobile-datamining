// === Module 5837: ? ===

// Module 5837
import _mod19 from "module_19" /* 19 */;
import _mod5834 from "module_5834" /* 5834 */;

const useContext = _mod19.useContext;

export (name) => {
  const tmp = useContext(_mod5834.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[name] || [];
  }
}