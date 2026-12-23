// discord_common/js/packages/media-engine/BaseConnection.tsx
import VideoQualityManager from "VideoQualityManager.tsx";
import ConnectionEventFramerateReducer from "ConnectionEventFramerateReducer.tsx";
import discord_common_BaseConnectionEvent from "BaseConnectionEvent.tsx";
import _modDef5641 from "../../../../_runtime/metro/05641__.js";
import flatRestDefault from "../../../../_runtime/05670_flatRest.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import TypedEventEmitter from "../../shared/utils/TypedEventEmitter.tsx";

require = fn;
const Constants = fn(5602);
({
  ConnectionStates: closure_4,
  DEFAULT_VOICE_BITRATE: hasOwnProperty,
  MediaTypes: closure_6,
  ResolutionTypes: metroImportDefault,
  MediaEngineContextTypes: closure_8,
  VIDEO_QUALITY_FRAMERATE: closure_9,
  SIMULCAST_HQ_QUALITY: closure_10,
} = Constants);
let closure_11 = 0;
class BaseConnection extends tmp3 {
  constructor(arg0, arg1) {
    tmp4 = new BaseConnection(tmp3, tmp2, global, tmp);
    tmp5 = +closure_11;
    closure_11 = tmp5 + 1;
    tmp4.mediaEngineConnectionId = `WebRTC-${tmp5}`;
    tmp4.destroyed = false;
    tmp4.audioSSRC = 0;
    tmp4.videoSSRC = 0;
    tmp4.selfDeaf = false;
    tmp4.selfMute = false;
    tmp4.localMutes = {};
    tmp4.disabledLocalVideos = {};
    tmp4.localVolumes = {};
    tmp4.isActiveOutputSinksEnabled = false;
    map = new Map();
    tmp4.activeOutputSinks = map;
    tmp4.videoSupported = false;
    tmp4.useElectronVideo = false;
    tmp4.spatialAudioEnabled = false;
    tmp4.spatialAudioActive = false;
    tmp4.voiceBitrate = DEFAULT_VOICE_BITRATE;
    tmp4.remoteSinkWantsMaxFramerate = VIDEO_QUALITY_FRAMERATE;
    set = new Set();
    tmp4.wantsPriority = set;
    tmp4.localSpeakingFlags = {};
    tmp4.videoReady = false;
    tmp4.videoStreamParameters = [];
    tmp4.remoteVideoSinkWants = { any: 100 };
    tmp4.localVideoSinkWants = { any: 100 };
    tmp4.connectionState = ConnectionStates.CONNECTING;
    tmp4.onDesktopEncodingOptionsSet = function onDesktopEncodingOptionsSet(arg0, arg1, arg2) {};
    set1 = new Set();
    tmp4.experimentFlags = set1;
    tmp4.calcMaxBitrateFunc = function calcMaxBitrateFunc(size1) {
      return null;
    };
    tmp4.context = global;
    tmp4.userId = fn;
    videoQualityManager = new closure_0(closure_2[3]).VideoQualityManager(global, tmp4);
    tmp4.videoQualityManager = videoQualityManager;
    _default = new closure_0(closure_2[4]).default(tmp4, tmp4.videoQualityManager);
    tmp4.framerateReducer = _default;
    return tmp4;
  }
}
const prototype = BaseConnection.prototype;
Object.defineProperty(prototype, "daveWasmAbortCount", {
  get: function daveWasmAbortCount() {},
  set: undefined,
});
prototype["destroy"] = function destroy() {
  this.destroyed = true;
  const framerateReducer = this.framerateReducer;
  framerateReducer.destroy();
  this.setConnectionState(constants.DISCONNECTED);
  this.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.Destroy, this);
  this.removeAllListeners();
};
prototype["getLocalMute"] = function getLocalMute(id) {
  return this.localMutes[id] || false;
};
prototype["getLocalVideoDisabled"] = function getLocalVideoDisabled(arg0) {
  let flag = this.disabledLocalVideos[arg0];
  if (flag == null) {
    flag = false;
  }
  return flag;
};
prototype["setLocalVideoDisabled"] = function setLocalVideoDisabled(arg0, arg1) {
  this.disabledLocalVideos[arg0] = arg1;
  this.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.LocalVideoDisabled, arg0, arg1);
};
prototype["getHasActiveVideoOutputSink"] = function getHasActiveVideoOutputSink(arg0) {
  const activeOutputSinks = this.activeOutputSinks;
  let hasItem = activeOutputSinks.has(arg0);
  if (hasItem) {
    const activeOutputSinks2 = this.activeOutputSinks;
    hasItem = activeOutputSinks2.get(arg0).size > 0;
  }
  return hasItem;
};
prototype["setHasActiveVideoOutputSink"] = function setHasActiveVideoOutputSink(arg0, arg1, arg2) {
  const self = this;
  const activeOutputSinks = this.activeOutputSinks;
  const hasActiveVideoOutputSink = this.getHasActiveVideoOutputSink(arg0);
  set = activeOutputSinks.get(arg0);
  if (set == null) {
    const _Set = Set;
    set = new Set();
  }
  if (arg1) {
    set.add(arg2);
  } else {
    set.delete(arg2);
  }
  const activeOutputSinks2 = self.activeOutputSinks;
  const result = activeOutputSinks2.set(arg0, set);
  const hasActiveVideoOutputSink1 = self.getHasActiveVideoOutputSink(arg0);
  self.isActiveOutputSinksEnabled = true;
  if (hasActiveVideoOutputSink !== hasActiveVideoOutputSink1) {
    self.emit(
      discord_common_BaseConnectionEvent.BaseConnectionEvent.ActiveSinksChange,
      arg0,
      hasActiveVideoOutputSink1,
    );
  }
};
prototype["getActiveOutputSinkTrackingEnabled"] = function getActiveOutputSinkTrackingEnabled() {
  return this.isActiveOutputSinksEnabled;
};
prototype["setUseElectronVideo"] = function setUseElectronVideo(mediaEngine) {
  this.useElectronVideo = mediaEngine;
};
prototype["setClipRecordUser"] = function setClipRecordUser(arg0, arg1, arg2) {};
prototype["setRemoteAudioHistory"] = function setRemoteAudioHistory(arg0) {};
prototype["setQualityDecoupling"] = function setQualityDecoupling(arg0) {};
prototype["presentDesktopSourcePicker"] = function presentDesktopSourcePicker(arg0) {};
prototype["getStreamParameters"] = function getStreamParameters() {
  return _modDef5641(this.videoStreamParameters);
};
prototype["setExperimentFlag"] = function setExperimentFlag(arg0, arg1) {
  const experimentFlags = this.experimentFlags;
  if (arg1) {
    experimentFlags.add(arg0);
  } else {
    experimentFlags.delete(arg0);
  }
};
prototype["setConnectionState"] = function setConnectionState(DISCONNECTED) {
  const logger = this.logger;
  logger.info("Connection state change: " + this.connectionState + " => " + DISCONNECTED);
  this.connectionState = DISCONNECTED;
  this.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.ConnectionStateChange, this.connectionState);
};
prototype["updateVideoQuality"] = function updateVideoQuality(React6) {
  const self = this;
  const videoStreamParameters = this.videoStreamParameters;
  let num = videoStreamParameters.findIndex((quality) => 100 === quality.quality);
  if (-1 === num) {
    num = 0;
  }
  const result = self.applyQualityConstraints({}, self.videoStreamParameters[num].ssrc);
  ({ quality, constraints } = result);
  const tmp2 = _modDef5641(self.videoStreamParameters);
  if (null != quality) {
    ({ bitrateMax: tmp2[num].maxBitrate, bitrateMin: tmp2[num].minBitrate, bitrateTarget } = quality);
    if (bitrateTarget == null) {
      bitrateTarget = 0;
    }
    tmp2[num].targetBitrate = bitrateTarget;
    if (null != quality.encode) {
      tmp2[num].maxPixelCount = quality.encode.pixelCount;
      tmp2[num].maxFrameRate = quality.encode.framerate;
    }
  }
  self.videoStreamParameters = tmp2;
  let num2 = 0;
  let tmp3 = constraints;
  let tmp4 = quality;
  let tmp5 = constraints;
  let tmp6 = quality;
  if (0 < self.videoStreamParameters.length) {
    do {
      let tmp10 = tmp3;
      let tmp11 = tmp4;
      if (num2 !== num) {
        let result1 = self.applyQualityConstraints({}, self.videoStreamParameters[num2].ssrc);
        ({ quality: quality2, constraints: constraints2 } = result1);
        if (null != quality2) {
          ({
            bitrateMax: self.videoStreamParameters[num2].maxBitrate,
            bitrateMin: self.videoStreamParameters[num2].minBitrate,
            bitrateTarget: bitrateTarget2,
          } = quality2);
          if (bitrateTarget2 == null) {
            bitrateTarget2 = 0;
          }
          self.videoStreamParameters[num2].targetBitrate = bitrateTarget2;
          if (null != quality2.encode) {
            self.videoStreamParameters[num2].maxPixelCount = quality2.encode.pixelCount;
            self.videoStreamParameters[num2].maxFrameRate = quality2.encode.framerate;
          }
        }
        tmp10 = tmp3;
        tmp11 = tmp4;
        if (100 === self.videoStreamParameters[num2].quality) {
          tmp10 = constraints2;
          tmp11 = quality2;
        }
      }
      num2 = num2 + 1;
      tmp3 = tmp10;
      tmp4 = tmp11;
      tmp5 = tmp10;
      tmp6 = tmp11;
    } while (num2 < self.videoStreamParameters.length);
  }
  tmp5.streamParameters = _modDef5641(self.videoStreamParameters);
  const prop = self.videoStreamParameters;
  items = [
    ...prop.map((maxPixelCount) => {
      let num = maxPixelCount.maxPixelCount;
      if (num == null) {
        num = 0;
      }
      return num;
    }),
  ];
  tmp5.remoteSinkWantsPixelCount = Math.max.apply(items);
  if (null != React6) {
    let obj = flatRestDefault(tmp5, React6);
  } else {
    obj = {};
    const merged = Object.assign(tmp5);
  }
  const logger = self.logger;
  logger.verbose("updateVideoQuality: " + JSON.stringify(obj));
  const result2 = self.updateVideoQualityCore(obj, tmp6);
};
prototype["applyVideoQualityMode"] = function applyVideoQualityMode(mode) {
  const self = this;
  if (this.context === constants3.DEFAULT) {
    const videoQualityManager = self.videoQualityManager;
    videoQualityManager.setQualityOverwrite(VideoQualityManager.VIDEO_QUALITY_MODES_TO_OVERWRITES[mode]);
    self.updateVideoQuality();
  }
};
prototype["overwriteQualityForTesting"] = function overwriteQualityForTesting(qualityOverwrite) {
  const videoQualityManager = this.videoQualityManager;
  videoQualityManager.setQualityOverwrite(qualityOverwrite);
  this.updateVideoQuality();
};
prototype["applyQualityConstraints"] = function applyQualityConstraints() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const videoQualityManager = this.videoQualityManager;
  return videoQualityManager.applyQualityConstraints(obj, arg1);
};
prototype["initializeStreamParameters"] = function initializeStreamParameters(items) {
  const self = this;
  const found = items.filter(
    (type) => (type.type === constants.VIDEO || type.type === tmp.SCREEN) && typeof type.rid === "string",
  );
  this.videoStreamParameters = found.map((ssrc) => {
    const videoQualityManager = self.videoQualityManager;
    const quality = videoQualityManager.getQuality(ssrc.ssrc);
    const obj = {
      type: ssrc.type,
      active: ssrc.active,
      rid: ssrc.rid,
      ssrc: ssrc.ssrc,
      rtxSsrc: ssrc.rtxSsrc,
      quality: ssrc.quality,
      maxBitrate: null,
      maxFrameRate: null,
      maxResolution: null,
    };
    let num = ssrc.quality;
    if (num == null) {
      num = 100;
    }
    if (num < 100) {
      let bitrateMax = quality.bitrateMax / 4;
    } else {
      bitrateMax = quality.bitrateMax;
    }
    obj.maxBitrate = bitrateMax;
    const capture = quality.capture;
    let framerate;
    if (capture != null) {
      framerate = capture.framerate;
    }
    obj.maxFrameRate = framerate;
    const size = { type: constants2.FIXED, width: null, height: null };
    const capture2 = quality.capture;
    let width;
    if (capture2 != null) {
      width = capture2.width;
    }
    size.width = width;
    const capture3 = quality.capture;
    let height;
    if (capture3 != null) {
      height = capture3.height;
    }
    size.height = height;
    obj.maxResolution = size;
    return obj;
  });
};
prototype["getLocalWant"] = function getLocalWant(arg0) {
  const self = this;
  let num = arg0;
  closure_0 = arg0;
  const videoStreamParameters = this.videoStreamParameters;
  let someResult = videoStreamParameters.some((ssrc) => {
    let tmp = ssrc.ssrc === closure_0;
    if (tmp) {
      tmp = ssrc.quality === refs;
    }
    return tmp;
  });
  if (!someResult) {
    someResult = undefined === num;
  }
  if (num == null) {
    const first = self.videoStreamParameters[0];
    let ssrc;
    if (first != null) {
      ssrc = first.ssrc;
    }
    num = ssrc;
  }
  if (num == null) {
    num = 0;
  }
  if (null != self.remoteVideoSinkWants[num]) {
    if (tmp5 > 0) {
      return tmp5;
    }
  }
  let any = self.remoteVideoSinkWants.any;
  if (null != any) {
    return any;
  }
  let num4 = 0;
  if (self.context === constants3.DEFAULT || someResult) {
    num4 = 100;
  }
  any = num4;
};
prototype["getRemoteVideoSinkWants"] = function getRemoteVideoSinkWants(any) {
  return this.remoteVideoSinkWants[any];
};
prototype["getRemoteVideoSinkPixelCount"] = function getRemoteVideoSinkPixelCount(arg0) {
  let num = 0;
  if (undefined !== arg0) {
    const self = this;
    const pixelCounts = this.remoteVideoSinkWants.pixelCounts;
    let num2;
    if (pixelCounts != null) {
      num2 = pixelCounts[arg0];
    }
    if (num2 == null) {
      num2 = 0;
    }
    num = num2;
  }
  return num;
};
prototype["emitStats"] = function emitStats() {
  const self = this;
  return (async () => {
    closure_1 = tmp5;
    await self.getStats();
    closure_128_0 = value;
    if (null != closure_128_0) {
      closure_129_0.emit(tmp2(c2[5]).BaseConnectionEvent.Stats, closure_128_0);
    }
    return closure_128_0;
  })();
};
prototype["getSpatialAudioEnabled"] = function getSpatialAudioEnabled() {
  return this.spatialAudioEnabled;
};
prototype["setSpatialAudioEnabled"] = function setSpatialAudioEnabled(arg0) {
  const self = this;
  let tmp = arg0;
  if (arg0) {
    tmp = self.context === constants3.DEFAULT;
  }
  self.spatialAudioEnabled = tmp;
};
prototype["getSpatialAudioActive"] = function getSpatialAudioActive() {
  return this.spatialAudioActive;
};
prototype["setSpatialAudioActive"] = function setSpatialAudioActive(arg0) {
  const self = this;
  let tmp = arg0;
  if (arg0) {
    tmp = self.context === constants3.DEFAULT;
  }
  self.spatialAudioActive = tmp;
};
prototype["setCalcMaxBitrateFunc"] = function setCalcMaxBitrateFunc(calcMaxBitrateFunc) {
  this.calcMaxBitrateFunc = calcMaxBitrateFunc;
};
prototype["setFakeGoLiveEncodePixelCount"] = function setFakeGoLiveEncodePixelCount(arg0) {
  const videoQualityManager = this.videoQualityManager;
  const result = videoQualityManager.setFakeGoLiveEncodePixelCount(arg0);
};
let size = fn(2);
let result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/BaseConnection.tsx");

export default BaseConnection;
export const BaseConnectionEvent = fn(5640).BaseConnectionEvent;
