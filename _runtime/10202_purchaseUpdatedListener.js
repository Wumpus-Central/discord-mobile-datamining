// === Module 10202: purchaseUpdatedListener ===

// Module 10202 (purchaseUpdatedListener)
import _mod17 from "module_17" /* 17 */;
import _mod10190 from "module_10190" /* 10190 */;
import _mod10192 from "module_10192" /* 10192 */;
import productSk2Map from "productSk2Map" /* 10203 */;

const require = globalThis.__r;

const NativeEventEmitter = _mod17.NativeEventEmitter;

export (arg0, arg1) => {
  let fn = arg0;
  _require = arg0;
  dependencyMap = arg1;
  const obj = require("module_10192");
  const obj2 = new NativeEventEmitter(require("module_10192").getNativeModule());
  if (obj3.isIosStorekit2()) {
    fn = (arg0) => {
      closure_0(productSk2Map.transactionSk2ToPurchaseMap(arg0));
    };
  }
  obj3 = require("module_10190");
  if (require("module_10192").isAndroid) {
    const androidModule = tmp(10192).getAndroidModule();
    const tmpResult = tmp(10192);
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
export (arg0) => new NativeEventEmitter(_mod10192.getNativeModule()).addListener("purchase-error", arg0)
export (arg0) => {
  let addListenerResult = null;
  if (_mod10192.isIos) {
    addListenerResult = null;
    if (!tmpResult.isIosStorekit2()) {
      const obj3 = new NativeEventEmitter(_mod10192.getIosModule());
      addListenerResult = obj3.addListener("iap-promoted-product", arg0);
      const tmpResult2 = _mod10192;
    }
    tmpResult = _mod10190;
  }
  return addListenerResult;
}
export (arg0) => {
  let addListenerResult = null;
  if (_mod10192.isIos) {
    addListenerResult = null;
    if (tmpResult.isIosStorekit2()) {
      const obj3 = new NativeEventEmitter(_mod10192.getIosModule());
      addListenerResult = obj3.addListener("iap-transaction-updated", arg0);
      const tmpResult2 = _mod10192;
    }
    tmpResult = _mod10190;
  }
  return addListenerResult;
}