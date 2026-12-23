// discord_app/modules/conjure/voice/ConjureVoiceSessionCoordinator.tsx
import applyDefault from "../../../../_runtime/00012_apply.js";
import DispatcherDefault from "../../../Dispatcher.tsx";
import getChannelIdForEmbeddedSurfaceDefault from "../../embedded_apps/utils/getChannelIdForEmbeddedSurface.tsx";
import AudioActionCreatorsDefault from "../../../actions/AudioActionCreators.tsx";
import SpatialAudioForVoiceExperimentDefault from "../../voice_panel/SpatialAudioForVoiceExperiment.tsx";
import RPCErrorDefault from "../../rpc/RPCError.tsx";
import validateEmbeddedAppFrameDefault from "../../rpc/helpers/validateEmbeddedAppFrame.tsx";
import FramesStore from "../../frames/FramesStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import MediaEngineStore from "../../../stores/MediaEngineStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import VoiceStateStore from "../../../stores/VoiceStateStore.tsx";

let obj2 = fn;
const RPCErrors = fn(1071).RPCErrors;
const constants = fn(5752).SpatialAudioOverrideSource;
const Constants = fn(5600);
({ Features: closure_11, MediaEngineContextTypes: closure_12 } = Constants);
let closure_13 = { x: 0, y: 0, z: -1 };
let closure_14 = { isSpatial: true, distanceAttenuation: { enabled: true }, airAbsorption: { enabled: true } };
class ConjureVoiceSessionCoordinator {
  constructor() {
    obj = Object.create(new.target.prototype);
    closure_0 = obj;
    map = new Map();
    obj.sessions = map;
    obj.spatialHolder = null;
    obj.spatialAudioOverrides = {};
    obj.focusSequence = 0;
    obj.unsubscribeFrameLifecycle = null;
    obj.handleFrameLifecycleChange = function handleFrameLifecycleChange() {
      const sessions = obj.sessions;
      items = [...sessions.values()];
      for (const item10014 of items) {
        if (!item10014.pooled) {
          item10014.pooled = FramesStore.isFramePooled(item10014.frameId);
        }
        if (item10014.pooled) {
          if (!FramesStore.isFramePooled(item10014.frameId)) {
            let releaseSessionResult = obj.releaseSession(item10014);
          }
          continue;
        }
        let tmp12 = !FramesStore.isFrameVisible(item10014.frameId);
        let tmp13 = tmp12;
        if (item10014.backgrounded !== tmp12) {
          item10014.backgrounded = tmp13;
          if (!tmp13) {
            let sum = obj.focusSequence + 1;
            obj.focusSequence = sum;
            item10014.focusSequence = sum;
          }
        }
      }
      obj.syncSpatialHolder();
    };
    return obj;
  }
}
const prototype = ConjureVoiceSessionCoordinator.prototype;
prototype["getCapabilitiesForSocket"] = function getCapabilitiesForSocket(socket) {
  const self = this;
  const connectedRTCConnection = this.getConnectedRTCConnection();
  const obj = obj2(16844);
  return self.buildCapabilities(
    null != connectedRTCConnection &&
      self.canUseVoiceChannel(
        obj2(16844).validateEmbeddedAppFrameOnAnySurface(socket).frame,
        connectedRTCConnection.channelId,
      ),
  );
};
prototype["getParticipantsForSession"] = function getParticipantsForSession(socket, session_id) {
  return this.getParticipants(this.validateSession(socket, session_id).channelId);
};
prototype["getCapabilities"] = function getCapabilities() {
  return this.buildCapabilities(null != this.getConnectedRTCConnection());
};
prototype["buildCapabilities"] = function buildCapabilities(connected) {
  return {
    available: true,
    connected,
    participant_updates: true,
    binary_speaking: true,
    spatial: this.getSpatialCapabilities(),
  };
};
prototype["canUseVoiceChannel"] = function canUseVoiceChannel(frame, channelId) {
  let tmp2 = getChannelIdForEmbeddedSurfaceDefault(frame.surface) === channelId;
  if (!tmp2) {
    let isConjureApplicationResult = obj2(16846).isConjureApplication(frame.applicationId);
    if (isConjureApplicationResult) {
      let result = obj2(16846).isUserScopedConjureApplication(frame.applicationId);
      if (!result) {
        result = obj2(16846).isVoiceChannelInFrameGuild(frame, channelId);
        const tmp3Result2 = obj2(16846);
      }
      isConjureApplicationResult = result;
      const tmp3Result = obj2(16846);
    }
    tmp2 = isConjureApplicationResult;
    const obj = obj2(16846);
  }
  return tmp2;
};
prototype["getSpatialCapabilities"] = function getSpatialCapabilities() {
  let available = SpatialAudioForVoiceExperimentDefault.getConfig({
    location: "ConjureVoiceSessionCoordinator",
  }).enabled;
  if (available) {
    available = MediaEngineStore.supports(constants2.SPATIAL_AUDIO);
  }
  return {
    available,
    source_positioning: available,
    source_gain: false,
    source_spatial_blend: false,
    listener_pose: available,
    room_size: available,
    reflections: available,
    acoustics: available,
    max_sources: 50,
    max_updates_per_second: 20,
  };
};
prototype["getConnectedRTCConnection"] = function getConnectedRTCConnection() {
  const rTCConnection = RTCConnectionStore.getRTCConnection();
  let tmp = null;
  if (null != rTCConnection) {
    tmp = null;
    if ("RTC_CONNECTED" === rTCConnection.state) {
      tmp = null;
      if (null != rTCConnection.getMediaEngineConnectionId()) {
        tmp = rTCConnection;
      }
    }
  }
  return tmp;
};
prototype["getParticipants"] = function getParticipants(arg0) {
  const values = Object.values(VoiceStateStore.getVoiceStatesForChannel(arg0));
  return values.flatMap((userId) => {
    user = user.getUser(userId.userId);
    if (null == user) {
      items = [];
    } else {
      const obj = {
        user_id: userId.userId,
        username: null,
        global_name: null,
        avatar: null,
        mute: null,
        deaf: null,
        self_mute: null,
        self_deaf: null,
        self_video: null,
      };
      ({ username: obj.username, globalName } = user);
      if (globalName == null) {
        globalName = null;
      }
      obj.global_name = globalName;
      let avatar = user.avatar;
      if (avatar == null) {
        avatar = null;
      }
      obj.avatar = avatar;
      ({
        mute: obj.mute,
        deaf: obj.deaf,
        selfMute: obj.self_mute,
        selfDeaf: obj.self_deaf,
        selfVideo: obj.self_video,
      } = userId);
      items = [obj];
    }
    return items;
  });
};
prototype["start"] = function start(id) {
  const self = this;
  ({ frameId, applicationId, frame } = this.validateFrame(id));
  const connectedRTCConnection = this.getConnectedRTCConnection();
  if (connectedRTCConnection != null) {
    const mediaEngineConnectionId = connectedRTCConnection.getMediaEngineConnectionId();
  }
  if (null != connectedRTCConnection) {
    if (null != mediaEngineConnectionId) {
      if (self.canUseVoiceChannel(frame, connectedRTCConnection.channelId)) {
        const sessions = self.sessions;
        value = sessions.get(frameId);
        if (null != value) {
          self.releaseSession(value);
        }
        let focusSequence;
        if (value != null) {
          focusSequence = value.focusSequence;
        }
        if (focusSequence == null) {
          let num = 0;
          if (FramesStore.isFrameVisible(frameId)) {
            const sum = self.focusSequence + 1;
            self.focusSequence = sum;
            num = sum;
          }
          focusSequence = num;
        }
        const obj = {
          id: handleFrameLifecycleChange(1273).v4(),
          socketId: id.id,
          frameId,
          applicationId,
          channelId: connectedRTCConnection.channelId,
          rtcConnectionId: connectedRTCConnection.getRTCConnectionId(),
          mediaEngineConnectionId,
          spatialEnabled: false,
          acoustics: {},
          focusSequence,
          backgrounded: !FramesStore.isFrameVisible(frameId),
          pooled: FramesStore.isFramePooled(frameId),
          sources: [],
          appliedUserIds: null,
          updateTimer: null,
        };
        const _Set = Set;
        set = new Set();
        obj.appliedUserIds = set;
        if (self.hasMediaEngineConnection(obj)) {
          const sessions2 = self.sessions;
          const result = sessions2.set(frameId, obj);
          if (self.unsubscribeFrameLifecycle == null) {
            handleFrameLifecycleChange = self.handleFrameLifecycleChange;
            FramesStore.addChangeListener(handleFrameLifecycleChange);
            self.unsubscribeFrameLifecycle = () => FramesStore.removeChangeListener(handleFrameLifecycleChange);
          }
          obj2 = { type: "CONJURE_VOICE_ACCESS_STARTED", frameId, applicationId };
          DispatcherDefault.dispatch(obj2);
          return obj;
        } else {
          const obj4 = { errorCode: RPCErrors.INVALID_CHANNEL };
          const tmp31 = new RPCErrorDefault(obj4, "The voice connection is unavailable");
          throw tmp31;
        }
        const obj5 = handleFrameLifecycleChange(1273);
      } else {
        const obj7 = { errorCode: RPCErrors.UNAUTHORIZED_FOR_APPLICATION };
        const tmp5 = RPCErrorDefault;
        let str = "Only an app running in your voice channel can start a voice session";
        if (obj3.isConjureApplication(applicationId)) {
          str = "This app can only start a voice session in a voice channel in the server it is installed in";
        }
        const tmp52 = new tmp5(obj7, str);
        throw tmp52;
      }
    }
  }
  const obj9 = { errorCode: RPCErrors.INVALID_CHANNEL };
  const validateFrameResult = this.validateFrame(id);
  throw new RPCErrorDefault(
    { errorCode: RPCErrors.INVALID_CHANNEL },
    "Join a voice channel before starting a voice session",
  );
};
prototype["enableSpatial"] = function enableSpatial(socket, session_id) {
  const self = this;
  const validateSessionResult = this.validateSession(socket, session_id);
  if (this.getSpatialCapabilities().available) {
    validateSessionResult.spatialEnabled = true;
    self.syncSpatialHolder(validateSessionResult);
    const sessions = self.sessions;
    value = sessions.get(validateSessionResult.frameId);
    let spatialEnabled;
    if (value != null) {
      spatialEnabled = value.spatialEnabled;
    }
    obj2 = { errorCode: RPCErrors.INVALID_CHANNEL };
    const tmp20 = new RPCErrorDefault(obj2, "The voice connection is unavailable");
    throw tmp20;
  } else {
    const obj = { errorCode: RPCErrors.INVALID_COMMAND };
    const tmp8 = new RPCErrorDefault(obj, "Spatial voice is not supported by this client");
    throw tmp8;
  }
};
prototype["setAcoustics"] = function setAcoustics(socket, session_id, acoustics) {
  const self = this;
  if (this.getSpatialCapabilities().available) {
    obj2 = obj2(16847);
    const roomError = obj2.getRoomError(acoustics);
    if (null != roomError) {
      const obj3 = { errorCode: RPCErrors.INVALID_PAYLOAD };
      const tmp22 = new RPCErrorDefault(obj3, roomError);
      throw tmp22;
    } else {
      validateSessionResult.acoustics = tmp11(16847).toSpatialAudioOverrides(acoustics);
      const result = self.syncSpatialAudioOverrides();
      const tmp11Result = tmp11(16847);
    }
    tmp11 = obj2;
  } else {
    const obj = { errorCode: RPCErrors.INVALID_COMMAND };
    const tmp8 = new RPCErrorDefault(obj, "Spatial voice is not supported by this client");
    throw tmp8;
  }
  validateSessionResult = this.validateSession(socket, session_id);
};
prototype["disableSpatial"] = function disableSpatial(socket, session_id) {
  const validateSessionResult = this.validateSession(socket, session_id);
  validateSessionResult.spatialEnabled = false;
  this.retireSpatialClaim(validateSessionResult);
};
prototype["retireSpatialClaim"] = function retireSpatialClaim(validateSessionResult) {
  const self = this;
  if (this.spatialHolder !== validateSessionResult) {
    self.deactivateEffects(validateSessionResult);
  }
  self.syncSpatialHolder();
};
prototype["syncSpatialHolder"] = function syncSpatialHolder() {
  let tmp = validateSessionResult;
  if (validateSessionResult === undefined) {
    tmp = null;
  }
  const result = this.handOverSpatialHolder(tmp);
  const result1 = this.syncSpatialAudioOverrides();
};
prototype["handOverSpatialHolder"] = function handOverSpatialHolder(validateSessionResult) {
  const self = this;
  while (true) {
    let result = self.pickFocusedSpatialSession();
    let spatialHolder = self.spatialHolder;
    let tmp2 = spatialHolder === result;
    let tmp3 = tmp2;
    if (tmp2) {
      tmp3 = null != result;
    }
    if (tmp3) {
      tmp3 = result === validateSessionResult;
    }
    if (tmp2) {
      if (!tmp3) {
        break;
      }
    }
    self.spatialHolder = result;
    if (!tmp3) {
      tmp3 = null == spatialHolder;
    }
    if (!tmp3) {
      let deactivateEffectsResult = self.deactivateEffects(spatialHolder);
    }
    if (null != result) {
      if (!self.activateEffects(result)) {
        self.spatialHolder = null;
        continue;
      }
    }
  }
};
prototype["syncSpatialAudioOverrides"] = function syncSpatialAudioOverrides() {
  const self = this;
  const sessions = this.sessions;
  items = [...sessions.values()];
  if (items.some((spatialEnabled) => spatialEnabled.spatialEnabled)) {
    const spatialHolder = self.spatialHolder;
    let acoustics;
    if (spatialHolder != null) {
      acoustics = spatialHolder.acoustics;
    }
    let mergeResult = applyDefault.merge({}, closure_14, acoustics);
  } else {
    mergeResult = {};
  }
  if (!obj3.isEqual(mergeResult, self.spatialAudioOverrides)) {
    self.spatialAudioOverrides = mergeResult;
    const result = AudioActionCreatorsDefault.setSpatialAudioOverrides(mergeResult, constants.CONJURE);
    const tmp6Result = AudioActionCreatorsDefault;
  }
  obj3 = applyDefault;
};
prototype["pickFocusedSpatialSession"] = function pickFocusedSpatialSession() {
  let tmp = null;
  const sessions = this.sessions;
  const values = sessions.values();
  for (const item10011 of values) {
    let spatialEnabled = item10011.spatialEnabled;
    if (spatialEnabled) {
      spatialEnabled = !item10011.backgrounded;
    }
    if (spatialEnabled) {
      let tmp6 = null == tmp;
      if (!tmp6) {
        tmp6 = item10011.focusSequence > tmp.focusSequence;
      }
      spatialEnabled = tmp6;
    }
    if (spatialEnabled) {
      tmp = item10011;
    }
    continue;
  }
  return tmp;
};
prototype["update"] = function update(id, id, arg2, arr) {
  const self = this;
  closure_0 = arg2;
  const validateSessionResult = this.validateSession(id, id);
  if (validateSessionResult.spatialEnabled) {
    if (arr.length > 50) {
      obj2 = { errorCode: RPCErrors.INVALID_PAYLOAD };
      const tmp24 = new RPCErrorDefault(obj2, "Spatial voice supports at most 50 sources");
      throw tmp24;
    } else {
      importDefault = self.getParticipantIds(validateSessionResult.channelId);
      dependencyMap = AuthenticationStore.getId();
      const _Set = Set;
      validateSessionResult.sources = arr.map((user_id) => {
        user_id = user_id.user_id;
        if (user_id !== closure_2) {
          if (set.has(user_id)) {
            if (!set.has(user_id)) {
              set.add(user_id);
              obj2 = { userId: user_id, position: null };
              obj2.position = obj2(16848).toListenerRelativePosition(closure_0, user_id.position);
              return obj2;
            }
          }
        }
        const obj4 = { errorCode: RPCErrors.INVALID_PAYLOAD };
        throw new RPCErrorDefault(
          { errorCode: RPCErrors.INVALID_PAYLOAD },
          "Invalid spatial voice source " + user_id.user_id,
        );
      });
      if (self.spatialHolder === validateSessionResult) {
        self.scheduleApply(validateSessionResult);
      }
      set = new Set();
    }
  } else {
    const obj = { errorCode: RPCErrors.INVALID_COMMAND };
    const tmp8 = new RPCErrorDefault(obj, "Enable spatial voice on this session before sending a spatial snapshot");
    throw tmp8;
  }
};
prototype["stop"] = function stop(id, id) {
  this.releaseSession(this.validateSession(id, id));
};
prototype["validateEventSubscription"] = function validateEventSubscription(socket, session_id) {
  this.validateSession(socket, session_id);
};
prototype["getParticipantsForEventSubscription"] = function getParticipantsForEventSubscription(socket, id) {
  try {
    const self = this;
    return this.getParticipants(this.validateSession(socket, id).channelId);
  } catch (err) {
    return [];
  }
};
prototype["getActiveSessionIdsForChannel"] = function getActiveSessionIdsForChannel(channelId) {
  closure_0 = channelId;
  const rTCConnection = RTCConnectionStore.getRTCConnection();
  const sessions = this.sessions;
  items = [...sessions.values()];
  const found = items.filter((channelId) => {
    let tmp = channelId.channelId === closure_0;
    if (tmp) {
      tmp = null != closure_1;
    }
    if (tmp) {
      tmp = closure_1.channelId === channelId.channelId;
    }
    if (tmp) {
      tmp = closure_1.getRTCConnectionId() === channelId.rtcConnectionId;
    }
    if (tmp) {
      tmp = closure_1.getMediaEngineConnectionId() === channelId.mediaEngineConnectionId;
    }
    return tmp;
  });
  return found.map((id) => id.id);
};
prototype["releaseSocket"] = function releaseSocket(id) {
  const self = this;
  const sessions = this.sessions;
  items = [...sessions.values()];
  for (const item10014 of items) {
    if (item10014.socketId === arg0) {
      let releaseSessionResult = self.releaseSession(tmp);
    }
    continue;
  }
};
prototype["releaseUnlessChannel"] = function releaseUnlessChannel(channelId) {
  const self = this;
  const sessions = this.sessions;
  items = [...sessions.values()];
  for (const item10014 of items) {
    if (item10014.channelId !== arg0) {
      let releaseSessionResult = self.releaseSession(tmp);
    }
    continue;
  }
};
prototype["release"] = function release() {
  const self = this;
  const sessions = this.sessions;
  items = [...sessions.values()];
  for (const item10012 of items) {
    let releaseSessionResult = self.releaseSession(item10012);
    continue;
  }
};
prototype["releaseSession"] = function releaseSession(value) {
  const self = this;
  const sessions = this.sessions;
  if (sessions.get(value.frameId) === value) {
    const sessions2 = self.sessions;
    sessions2.delete(value.frameId);
    self.retireSpatialClaim(value);
    obj2 = { type: "CONJURE_VOICE_ACCESS_ENDED", frameId: value.frameId };
    DispatcherDefault.dispatch(obj2);
    if (0 === self.sessions.size) {
      const unsubscribeFrameLifecycle = self.unsubscribeFrameLifecycle;
      if (unsubscribeFrameLifecycle != null) {
        const result = unsubscribeFrameLifecycle();
      }
      self.unsubscribeFrameLifecycle = null;
    }
  }
};
prototype["reconcileParticipants"] = function reconcileParticipants() {
  const self = this;
  const sessions = this.sessions;
  items = [...sessions.values()];
  for (const item10012 of items) {
    let reconcileSessionResult = self.reconcileSession(item10012);
    continue;
  }
};
prototype["reconcileSession"] = function reconcileSession(item10012) {
  const self = this;
  const rTCConnection = RTCConnectionStore.getRTCConnection();
  if (null != rTCConnection) {
    if (rTCConnection.channelId === item10012.channelId) {
      if (rTCConnection.getRTCConnectionId() === item10012.rtcConnectionId) {
        if (rTCConnection.getMediaEngineConnectionId() === item10012.mediaEngineConnectionId) {
          if (item10012.spatialEnabled) {
            if (!self.getSpatialCapabilities().available) {
              item10012.spatialEnabled = false;
              item10012.sources = [];
              self.retireSpatialClaim(item10012);
            }
          }
          self.getParticipantIds(item10012.channelId);
          const sources = item10012.sources;
          item10012.sources = sources.filter((userId) => set.has(userId.userId));
          items = [];
          HermesBuiltin.arraySpread(item10012.appliedUserIds, 0);
          const found = items.filter((item) => !set.has(item));
          if (0 !== found.length) {
            if (
              self.withMediaEngineConnection(item10012, (setUserPosition) => {
                for (const item10006 of found) {
                  let setUserPositionResult = arg0.setUserPosition(item10006, closure_13);
                  continue;
                }
              })
            ) {
              for (const item10054 of found) {
                let appliedUserIds = arg0.appliedUserIds;
                let deleteResult = appliedUserIds.delete(item10054);
                continue;
              }
            } else {
              self.demoteFromSpatial(item10012);
              self.syncSpatialHolder();
            }
          }
        }
      }
    }
  }
  self.releaseSession(item10012);
};
prototype["deactivateEffects"] = function deactivateEffects(spatialHolder) {
  this.cancelPendingUpdate(spatialHolder);
  this.clearAppliedSources(spatialHolder);
};
prototype["demoteFromSpatial"] = function demoteFromSpatial(appliedUserIds) {
  appliedUserIds.spatialEnabled = false;
  appliedUserIds = appliedUserIds.appliedUserIds;
  appliedUserIds.clear();
  this.cancelPendingUpdate(appliedUserIds);
};
prototype["activateEffects"] = function activateEffects(result) {
  const self = this;
  this.cancelPendingUpdate(result);
  result = this.resetParticipantEffects(result);
  let flag = this.applySources(result);
  if (!flag) {
    self.demoteFromSpatial(result);
    flag = false;
  }
  return flag;
};
prototype["scheduleApply"] = function scheduleApply(validateSessionResult) {
  const self = this;
  closure_0 = validateSessionResult;
  if (null == validateSessionResult.updateTimer) {
    const _setTimeout = setTimeout;
    validateSessionResult.updateTimer = setTimeout(() => {
      closure_0.updateTimer = null;
      if (self.spatialHolder === closure_0) {
        if (!self.applySources(closure_0)) {
          self.demoteFromSpatial(closure_0);
          self.syncSpatialHolder();
        }
      }
    }, 50);
  }
};
prototype["applySources"] = function applySources(sources) {
  closure_0 = sources;
  sources = sources.sources;
  set = new Set(sources.map((userId) => userId.userId));
  items = [...sources.appliedUserIds];
  closure_2 = items.filter((item) => !set.has(item));
  const result = this.withMediaEngineConnection(sources, (setUserPosition) => {
    for (const item10006 of closure_2) {
      let setUserPositionResult = arg0.setUserPosition(item10006, closure_13);
      continue;
    }
    for (const item10017 of tmp3) {
      let setUserPositionResult1 = arg0.setUserPosition(item10017.userId, item10017.position);
      continue;
    }
  });
  if (result) {
    sources.appliedUserIds = set;
  }
  return result;
};
prototype["clearAppliedSources"] = function clearAppliedSources(appliedUserIds) {
  closure_0 = appliedUserIds;
  if (0 !== appliedUserIds.appliedUserIds.size) {
    const self = this;
    const result = this.withMediaEngineConnection(appliedUserIds, (setUserPosition) => {
      for (const item10007 of tmp) {
        let setUserPositionResult = arg0.setUserPosition(item10007, closure_13);
        continue;
      }
    });
    appliedUserIds = appliedUserIds.appliedUserIds;
    appliedUserIds.clear();
  }
};
prototype["resetParticipantEffects"] = function resetParticipantEffects(result) {
  const self = this;
  const channelId = result;
  const id = AuthenticationStore.getId();
  result = this.withMediaEngineConnection(result, (setUserPosition) => {
    const participantIds = self.getParticipantIds(channelId.channelId);
    for (const item10011 of participantIds) {
      if (item10011 !== closure_0) {
        let setUserPositionResult = arg0.setUserPosition(tmp2, closure_13);
      }
      continue;
    }
  });
};
prototype["getParticipantIds"] = function getParticipantIds(channelId) {
  return new Set(Object.keys(VoiceStateStore.getVoiceStatesForChannel(channelId)));
};
prototype["hasMediaEngineConnection"] = function hasMediaEngineConnection(item10012) {
  return this.withMediaEngineConnection(item10012, () => {});
};
prototype["withMediaEngineConnection"] = function withMediaEngineConnection(item10012, arg1) {
  closure_1 = arg1;
  c2 = false;
  const mediaEngine = MediaEngineStore.getMediaEngine();
  mediaEngine.eachConnection((mediaEngineConnectionId) => {
    if (mediaEngineConnectionId.mediaEngineConnectionId === item10012.mediaEngineConnectionId) {
      c2 = true;
      closure_1(mediaEngineConnectionId);
    }
  }, constants3.DEFAULT);
  return c2;
};
prototype["cancelPendingUpdate"] = function cancelPendingUpdate(updateTimer) {
  if (null != updateTimer.updateTimer) {
    const _clearTimeout = clearTimeout;
    clearTimeout(updateTimer.updateTimer);
    updateTimer.updateTimer = null;
  }
};
prototype["validateFrame"] = function validateFrame(arg0) {
  const frame = validateEmbeddedAppFrameDefault(arg0).frame;
  return {
    frame,
    frameId: frame.id,
    applicationId: frame.applicationId,
    channelId: getChannelIdForEmbeddedSurfaceDefault(frame.surface),
  };
};
prototype["validateSession"] = function validateSession(id, id) {
  const self = this;
  const validateFrameResult = this.validateFrame(id);
  const sessions = this.sessions;
  value = sessions.get(validateFrameResult.frameId);
  if (null != value) {
    if (value.id === id) {
      if (value.socketId === id.id) {
        if (value.applicationId === validateFrameResult.applicationId) {
          const rTCConnection = RTCConnectionStore.getRTCConnection();
          if (null != rTCConnection) {
            if (rTCConnection.channelId === value.channelId) {
              if (rTCConnection.getRTCConnectionId() === value.rtcConnectionId) {
                if (rTCConnection.getMediaEngineConnectionId() === value.mediaEngineConnectionId) {
                  return value;
                }
              }
            }
          }
          self.releaseSession(value);
          const obj = { errorCode: RPCErrors.INVALID_CHANNEL };
          const tmp10 = new RPCErrorDefault(obj, "The voice session was invalidated");
          throw tmp10;
        }
      }
    }
  }
  throw new RPCErrorDefault({ errorCode: RPCErrors.INVALID_COMMAND }, "Unknown or stale voice session");
};
obj2 = Object.create(ConjureVoiceSessionCoordinator.prototype);
obj2.sessions = new Map();
obj2.spatialHolder = null;
obj2.spatialAudioOverrides = {};
obj2.focusSequence = 0;
obj2.unsubscribeFrameLifecycle = null;
obj2.handleFrameLifecycleChange = function handleFrameLifecycleChange() {
  const sessions = obj.sessions;
  items = [...sessions.values()];
  for (const item10014 of items) {
    if (!item10014.pooled) {
      item10014.pooled = FramesStore.isFramePooled(item10014.frameId);
    }
    if (item10014.pooled) {
      if (!FramesStore.isFramePooled(item10014.frameId)) {
        let releaseSessionResult = obj.releaseSession(item10014);
      }
      continue;
    }
    let tmp12 = !FramesStore.isFrameVisible(item10014.frameId);
    let tmp13 = tmp12;
    if (item10014.backgrounded !== tmp12) {
      item10014.backgrounded = tmp13;
      if (!tmp13) {
        let sum = obj.focusSequence + 1;
        obj.focusSequence = sum;
        item10014.focusSequence = sum;
      }
    }
  }
  obj.syncSpatialHolder();
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/voice/ConjureVoiceSessionCoordinator.tsx");

export default obj2;
export const MAX_SOURCES = 50;
