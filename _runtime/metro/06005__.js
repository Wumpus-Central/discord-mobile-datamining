// _runtime/metro/06005__.js
import _mod19 from "00019__.js";
import _mod6002 from "06002__.js";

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