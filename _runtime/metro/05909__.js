// === Module 5909: ? ===

// Module 5909
import _mod19 from "module_19" /* 19 */;
import _mod5906 from "module_5906" /* 5906 */;

const useContext = _mod19.useContext;

export (name) => {
  const tmp = useContext(_mod5906.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[name] || [];
  }
}