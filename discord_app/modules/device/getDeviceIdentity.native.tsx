// === Module 18718: getDeviceIdentity ===

// Module 18718 (getDeviceIdentity)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import DeviceUtils from "DeviceUtils" /* 5161 */;
import DeviceType from "DeviceType" /* 18717 */;
import normalizeDeviceModel from "normalizeDeviceModel" /* 18719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getDeviceIdentity.native.tsx");

export function getDeviceIdentity() {
  let deviceName = DeviceUtils.getDeviceName();
  if (deviceName == null) {
    deviceName = null;
  }
  const obj2 = { name: deviceName, model: null, os: null, type: null };
  const tmpResult = normalizeDeviceModel;
  let deviceModel = null;
  if (!tmpResult6.isIOS()) {
    deviceModel = DeviceUtils.getDeviceModel();
    const tmpResult7 = DeviceUtils;
  }
  obj2.model = tmpResult.normalizeDeviceModel(deviceModel);
  tmpResult6 = PlatformUtils;
  let oS = PlatformUtils.getOS();
  if (oS == null) {
    oS = null;
  }
  obj2.os = oS;
  const tmpResult8 = PlatformUtils;
  const tmpResult9 = DeviceType;
  obj2.type = tmpResult9.parseDeviceType(DeviceUtils.getDeviceType());
  return Promise.resolve(obj2);
}