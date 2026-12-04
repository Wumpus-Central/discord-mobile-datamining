// === Module 10120: purchaseUpdatedListener ===

// Module 10120 (purchaseUpdatedListener)
import _mod17 from "module_17" /* 17 */;
import _mod10108 from "module_10108" /* 10108 */;
import _mod10110 from "module_10110" /* 10110 */;
import productSk2Map from "productSk2Map" /* 10121 */;

const require = globalThis.__r;

const NativeEventEmitter = _mod17.NativeEventEmitter;

export (arg0, arg1) => {
  let fn = arg0;
  _require = arg0;
  dependencyMap = arg1;
  const obj = require("module_10110");
  const obj2 = new NativeEventEmitter(require("module_10110").getNativeModule());
  if (obj3.isIosStorekit2()) {
    fn = (arg0) => {
      closure_0(productSk2Map.transactionSk2ToPurchaseMap(arg0));
    };
  }
  obj3 = require("module_10108");
  if (require("module_10110").isAndroid) {
    const androidModule = tmp(10110).getAndroidModule();
    const tmpResult = tmp(10110);
    androidModule.startListening().catch((error) => {
      if (closure_1) {
        tmp(error);
      } else {
        throw error;
      }
    });
    const startListeningResult = androidModule.startListening();
  }
  return obj2.addListener("purchase-updated", fn);
}
export (arg0) => new NativeEventEmitter(_mod10110.getNativeModule()).addListener("purchase-error", arg0)
export (arg0) => {
  let addListenerResult = null;
  if (_mod10110.isIos) {
    addListenerResult = null;
    if (!tmpResult.isIosStorekit2()) {
      const obj3 = new NativeEventEmitter(_mod10110.getIosModule());
      addListenerResult = obj3.addListener("iap-promoted-product", arg0);
      const tmpResult2 = _mod10110;
    }
    tmpResult = _mod10108;
  }
  return addListenerResult;
}
export (arg0) => {
  let addListenerResult = null;
  if (_mod10110.isIos) {
    addListenerResult = null;
    if (tmpResult.isIosStorekit2()) {
      const obj3 = new NativeEventEmitter(_mod10110.getIosModule());
      addListenerResult = obj3.addListener("iap-transaction-updated", arg0);
      const tmpResult2 = _mod10110;
    }
    tmpResult = _mod10108;
  }
  return addListenerResult;
}