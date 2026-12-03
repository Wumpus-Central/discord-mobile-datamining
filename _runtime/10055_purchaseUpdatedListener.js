// _runtime/10055_purchaseUpdatedListener.js
import _mod17 from "metro/00017__.js";
import _mod10043 from "metro/10043__.js";
import _mod10045 from "metro/10045__.js";
import productSk2Map from "10056_productSk2Map.js";

const require = globalThis.__r;

const NativeEventEmitter = _mod17.NativeEventEmitter;

export (arg0, arg1) => {
  let fn = arg0;
  _require = arg0;
  dependencyMap = arg1;
  const obj = require("metro/10045__.js");
  const obj2 = new NativeEventEmitter(require("metro/10045__.js").getNativeModule());
  if (obj3.isIosStorekit2()) {
    fn = (arg0) => {
      closure_0(productSk2Map.transactionSk2ToPurchaseMap(arg0));
    };
  }
  obj3 = require("metro/10043__.js");
  if (require("metro/10045__.js").isAndroid) {
    const androidModule = tmp(10045).getAndroidModule();
    const tmpResult = tmp(10045);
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
export (arg0) => new NativeEventEmitter(_mod10045.getNativeModule()).addListener("purchase-error", arg0)
export (arg0) => {
  let addListenerResult = null;
  if (_mod10045.isIos) {
    addListenerResult = null;
    if (!tmpResult.isIosStorekit2()) {
      const obj3 = new NativeEventEmitter(_mod10045.getIosModule());
      addListenerResult = obj3.addListener("iap-promoted-product", arg0);
      const tmpResult2 = _mod10045;
    }
    tmpResult = _mod10043;
  }
  return addListenerResult;
}
export (arg0) => {
  let addListenerResult = null;
  if (_mod10045.isIos) {
    addListenerResult = null;
    if (tmpResult.isIosStorekit2()) {
      const obj3 = new NativeEventEmitter(_mod10045.getIosModule());
      addListenerResult = obj3.addListener("iap-transaction-updated", arg0);
      const tmpResult2 = _mod10045;
    }
    tmpResult = _mod10043;
  }
  return addListenerResult;
}