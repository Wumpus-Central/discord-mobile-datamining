// === Module 6002: ? ===

// Module 6002
import _mod19 from "module_19" /* 19 */;
import _mod5999 from "module_5999" /* 5999 */;

const useContext = _mod19.useContext;

export (name) => {
  const tmp = useContext(_mod5999.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[name] || [];
  }
}