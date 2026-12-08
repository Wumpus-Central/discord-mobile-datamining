// discord_app/stores/CertifiedDeviceStore.tsx
import applyDefault from "../../_runtime/00012_apply.js";
import initializeDefault from "../../discord_common/js/packages/flux/index.tsx";
import Storage2 from "../../discord_common/js/packages/storage/Storage.tsx";
import DispatcherDefault from "../Dispatcher.tsx";
import CertifiedDeviceStoreRemovalExperiment from "../modules/media_engine/CertifiedDeviceStoreRemovalExperiment.tsx";
import ApexExperimentStore from "../modules/experiments/apex/ApexExperimentStore.tsx";

require = fn;
function handleSetAudioDevice(arg0) {
  let tmp2 = closure_8;
  if (closure_8) {
    tmp2 = null != dependencyMap[tmp];
  }
  if (tmp2) {
    const isCertifiedDeviceStoreRemovalEnabled =
      CertifiedDeviceStoreRemovalExperiment.getIsCertifiedDeviceStoreRemovalEnabled(
        "CertifiedDeviceStore.audioDeviceSelect",
        true,
      );
  }
  return false;
}
const DeviceTypes = fn(5401).DeviceTypes;
const CertifiedDeviceStore = "CertifiedDeviceStore";
let closure_6 = {};
const dependencyMap = {};
let closure_8 = false;
const Store = initializeDefault.Store;
class CertifiedDeviceStore extends Store {}
const prototype = CertifiedDeviceStore.prototype;
prototype["initialize"] = function initialize() {
  items = [ApexExperimentStore];
  this.syncWith(items, () => true);
  const Storage = Storage2.Storage;
  value = Storage.get(CertifiedDeviceStore);
  if (null != value) {
    let item = applyDefault.forEach(value, (arr, arg1) => {
      const item = arr.forEach((type) => {
        if (tmp) {
          type.hardwareMute = false;
        }
      });
      if (null != dependencyMap[arg1]) {
        const item1 = arr.forEach((item) => {
          delete tmp3[tmp2];
          return tmp;
        });
      }
      dependencyMap[arg1] = dependencyMap[arg1];
      const item2 = arr.forEach((id) => {
        closure_1_7[id.id] = id;
        return id;
      });
    });
  }
};
prototype["isCertified"] = function isCertified(found) {
  let tmp2;
  if (null != dependencyMap[found]) {
    if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
      tmp2 = tmp;
    }
    obj = CertifiedDeviceStoreRemovalExperiment;
  }
  return null != tmp2;
};
prototype["getCertifiedDevice"] = function getCertifiedDevice(inputDeviceId) {
  let tmp2;
  if (null != dependencyMap[inputDeviceId]) {
    if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
      tmp2 = tmp;
    }
    obj = CertifiedDeviceStoreRemovalExperiment;
  }
  return tmp2;
};
prototype["getCertifiedDeviceName"] = function getCertifiedDeviceName(inputDeviceId, name) {
  let combined = name;
  const certifiedDevice = this.getCertifiedDevice(inputDeviceId);
  if (null != certifiedDevice) {
    const _HermesInternal = HermesInternal;
    combined = "" + certifiedDevice.vendor.name + " " + certifiedDevice.model.name;
  }
  return combined;
};
prototype["getCertifiedDeviceByType"] = function getCertifiedDeviceByType(arg0) {
  closure_0 = arg0;
  const found = applyDefault.find(dependencyMap, (type) => type.type === closure_0);
  let tmp4;
  if (null != found) {
    let tmp6;
    if (null != dependencyMap[found.id]) {
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp6 = tmp5;
      }
      obj = CertifiedDeviceStoreRemovalExperiment;
    }
    tmp4 = tmp6;
  }
  return tmp4;
};
prototype["isHardwareMute"] = function isHardwareMute(arg0) {
  let tmp2;
  if (null != dependencyMap[arg0]) {
    if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
      tmp2 = tmp;
    }
    obj = CertifiedDeviceStoreRemovalExperiment;
  }
  let flag2 = false;
  if (null != tmp2) {
    flag2 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.hardwareMute;
    const tmp6 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.hardwareMute;
  }
  return flag2;
};
prototype["hasEchoCancellation"] = function hasEchoCancellation(inputDeviceId) {
  let tmp2;
  if (null != dependencyMap[inputDeviceId]) {
    if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
      tmp2 = tmp;
    }
    obj = CertifiedDeviceStoreRemovalExperiment;
  }
  let flag2 = false;
  if (null != tmp2) {
    flag2 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.echoCancellation;
    const tmp6 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.echoCancellation;
  }
  return flag2;
};
prototype["hasNoiseSuppression"] = function hasNoiseSuppression(inputDeviceId) {
  let tmp2;
  if (null != dependencyMap[inputDeviceId]) {
    if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
      tmp2 = tmp;
    }
    obj = CertifiedDeviceStoreRemovalExperiment;
  }
  let flag2 = false;
  if (null != tmp2) {
    flag2 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.noiseSuppression;
    const tmp6 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.noiseSuppression;
  }
  return flag2;
};
prototype["hasAutomaticGainControl"] = function hasAutomaticGainControl(inputDeviceId) {
  let tmp2;
  if (null != dependencyMap[inputDeviceId]) {
    if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
      tmp2 = tmp;
    }
    obj = CertifiedDeviceStoreRemovalExperiment;
  }
  let flag2 = false;
  if (null != tmp2) {
    flag2 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.automaticGainControl;
    const tmp6 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.automaticGainControl;
  }
  return flag2;
};
prototype["getVendor"] = function getVendor(arg0) {
  let tmp2;
  if (null != dependencyMap[arg0]) {
    if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
      tmp2 = tmp;
    }
    obj = CertifiedDeviceStoreRemovalExperiment;
  }
  let vendor = null;
  if (null != tmp2) {
    vendor = tmp2.vendor;
  }
  return vendor;
};
prototype["getModel"] = function getModel(arg0) {
  let tmp2;
  if (null != dependencyMap[arg0]) {
    if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
      tmp2 = tmp;
    }
    obj = CertifiedDeviceStoreRemovalExperiment;
  }
  let model = null;
  if (null != tmp2) {
    model = tmp2.model;
  }
  return model;
};
CertifiedDeviceStore.displayName = "CertifiedDeviceStore";
const certifiedDeviceStore = new CertifiedDeviceStore(DispatcherDefault, {
  CERTIFIED_DEVICES_SET: function handleSetCertifiedDevices(arg0) {
    ({ applicationId, devices } = arg0);
    if (null != closure_6[applicationId]) {
      const item = arr.forEach((item) => {
        delete tmp3[tmp2];
        return tmp;
      });
    }
    closure_6[applicationId] = devices;
    const item1 = devices.forEach((id) => {
      closure_1_7[id.id] = id;
      return id;
    });
    const Storage = Storage2.Storage;
    const result = Storage.set(CertifiedDeviceStore, closure_6);
  },
  VOICE_CHANNEL_SELECT: function handleVoiceChannelSelect(channelId) {
    channelId = channelId.channelId;
    closure_8 = null != channelId;
    let isEmptyResult = null == channelId || channelId === channelId.currentVoiceChannelId;
    if (!isEmptyResult) {
      isEmptyResult = applyDefault.isEmpty(closure_7);
    }
    if (!isEmptyResult) {
      const isCertifiedDeviceStoreRemovalEnabled =
        CertifiedDeviceStoreRemovalExperiment.getIsCertifiedDeviceStoreRemovalEnabled(
          "CertifiedDeviceStore.voiceChannelSelect",
          true,
        );
    }
    return false;
  },
  AUDIO_SET_INPUT_DEVICE: handleSetAudioDevice,
  AUDIO_SET_OUTPUT_DEVICE: handleSetAudioDevice,
});
const size = fn(2);
let result = size.fileFinishedImporting("stores/CertifiedDeviceStore.tsx");

export default certifiedDeviceStore;
