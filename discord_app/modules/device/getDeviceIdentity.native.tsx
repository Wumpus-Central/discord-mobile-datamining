// discord_app/modules/device/getDeviceIdentity.native.tsx
import PlatformUtils from "../../utils/PlatformUtils.tsx";
import DeviceUtils from "../../utils/native/DeviceUtils.tsx";
import DeviceType from "../../../discord_common/js/packages/discord-native-types/DeviceType.tsx";
import normalizeDeviceModel from "normalizeDeviceModel.tsx";
import size from "../../../_runtime/metro/00002__.js";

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
