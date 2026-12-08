// === Module 5789: ? ===

// Module 5789
import _mod19 from "module_19" /* 19 */;
import _mod5786 from "module_5786" /* 5786 */;

const useContext = _mod19.useContext;

export (name) => {
  const tmp = useContext(_mod5786.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[name] || [];
  }
}