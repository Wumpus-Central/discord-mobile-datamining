// === Module 6005: ? ===

// Module 6005
import _mod19 from "module_19" /* 19 */;
import _mod6002 from "module_6002" /* 6002 */;

const useContext = _mod19.useContext;

export (name) => {
  const tmp = useContext(_mod6002.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[name] || [];
  }
}