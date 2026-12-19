// discord_app/modules/voice_panel/native/card/VoicePanelGridAlignmentSentry.tsx
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import _toArray from "../../../../../_runtime/00717__toArray.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelRTCStore from "../../../calls/ChannelRTCStore.tsx";
import RTCConnectionStore from "../../../../stores/RTCConnectionStore.tsx";

const require = globalThis.__r;

const require = fn;
const VoicePanelModes = fn(11954).VoicePanelModes;
const ParticipantTypes = fn(5493).ParticipantTypes;
const map = new Map();
let c12 = false;
let closure_13 = { code: "(function VoicePanelGridAlignmentSentryTsx1(){let[mode,workletVoicePanelModesPanel,focused]=this.__closure;return mode.get()===workletVoicePanelModesPanel&&focused.get()==null;})" };
let closure_14 = { code: "(function VoicePanelGridAlignmentSentryTsx2(current,previous){let[scheduleOnRN,setIsGridShown]=this.__closure;if(current!==previous)scheduleOnRN(setIsGridShown,current);})" };
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/card/VoicePanelGridAlignmentSentry.tsx");

export function useVoicePanelGridAlignmentCardRef(id) {
  closure_0 = id;
  items = [id];
  return noop.useCallback((arg0) => {
    closure_0 = arg0;
    if (null != arg0) {
      const result = map.set(closure_0, arg0);
      return () => {
        if (map.get(closure_0) === closure_0) {
          map.delete(closure_0);
        }
      };
    }
  }, items);
}
export function useVoicePanelGridAlignmentSentry(chunkedParticipants) {
  const context = isCall.useContext(VoicePanelStateContextDefault);
  let channelId = context.channelId;
  _require = channelId;
  const channelType = context.channelType;
  const contentDimensions = context.contentDimensions;
  const controlsSpecs = context.controlsSpecs;
  const focused = context.focused;
  const guildId = context.guildId;
  isCall = context.isCall;
  let isDockEnabled = context.isDockEnabled;
  const layoutManager = context.layoutManager;
  const mode = context.mode;
  const safeArea = context.safeArea;
  const scrollPosition = context.scrollPosition;
  const windowDimensions = context.windowDimensions;
  const managerSubscription = require("VoicePanelCardLayoutManager").useManagerSubscription(layoutManager);
  const tmp5 = guildId(isCall.useState(() => {
    let tmp = mode.get() === VoicePanelModes.PANEL;
    if (tmp) {
      tmp = null == focused.get();
    }
    return tmp;
  }), 2);
  let first = tmp5[0];
  let obj = isCall;
  let obj2 = require("VoicePanelCardLayoutManager");
  let tmp3 = _require;
  items = [first, mode, mode.PANEL, focused];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp7, tmp8, tmp9, tmp10] = items;
  class VoicePanelGridAlignmentSentryTsx1 {
    constructor() {
      tmp = closure_0.get() === closure_1;
      if (tmp) {
        tmp2 = closure_2;
        tmp3 = null;
        tmp = null == closure_2.get();
      }
      return tmp;
    }
  }
  let items1 = [tmp8, tmp9, tmp10];
  VoicePanelGridAlignmentSentryTsx1.__closure = items1;
  VoicePanelGridAlignmentSentryTsx1.__workletHash = 12849026295230;
  VoicePanelGridAlignmentSentryTsx1.__initData = tmp7;
  let items2 = [closure_14, tmp3(1714).scheduleOnRN, tmp5[1]];
  _require = undefined;
  importDefault = undefined;
  [tmp11, tmp12, tmp13] = items2;
  class VoicePanelGridAlignmentSentryTsx2 {
    constructor(arg0, arg1) {
      if (chunkedParticipants !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, chunkedParticipants);
      }
      return;
    }
  }
  const items3 = [tmp12, tmp13];
  VoicePanelGridAlignmentSentryTsx2.__closure = items3;
  VoicePanelGridAlignmentSentryTsx2.__workletHash = 8102363439194;
  VoicePanelGridAlignmentSentryTsx2.__initData = tmp11;
  const animatedReaction = require("../../../../../_runtime/metro/01661__.js").useAnimatedReaction(VoicePanelGridAlignmentSentryTsx1, VoicePanelGridAlignmentSentryTsx2);
  const items4 = [first, managerSubscription, chunkedParticipants, channelId, channelType, contentDimensions, controlsSpecs, focused, guildId, isCall, isDockEnabled, layoutManager, mode, safeArea, scrollPosition, windowDimensions];
  const effect = obj.useEffect(() => {
    function describeCard(id) {
      ({ type, x, y, width, height } = id);
      const participant = isDockEnabled.getParticipant(c0, id.id);
      const obj = { itemType: type, participantType: null, hasVideo: null, layout: null };
      let str = "none";
      if (null != participant) {
        str = safeArea[participant.type];
      }
      obj.participantType = str;
      let tmp3 = null != participant;
      if (tmp3) {
        tmp3 = c1(describeCard[12])(participant);
      }
      obj.hasVideo = tmp3;
      obj.layout = { x, y, width, height };
      return obj;
    }
    closure_3 = async function _check() {
      if (isDockEnabled === 2) {
        isDockEnabled = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp5 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          isDockEnabled = 2;
          if (0 === isCall) {
            if (arg0 === 1) {
              isDockEnabled = 3;
              throw value;
            } else if (arg0 === 2) {
              isDockEnabled = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              const screen = tmp2;
              closure_132_0 = undefined;
              closure_132_1 = undefined;
              closure_132_2 = undefined;
              closure_132_3 = undefined;
              closure_132_4 = undefined;
              closure_132_5 = undefined;
              closure_132_6 = undefined;
              closure_132_7 = undefined;
              if (mode.get() === constants.PANEL) {
                if (null == tmp3.get()) {
                  let channelId = 0;
                  cardCoordsMap = cardCoordsMap.getCardCoordsMap();
                  items = [];
                  channelId = HermesBuiltin.arraySpread(cardCoordsMap.values(), channelId);
                  closure_132_0 = items;
                  const arr6 = controlsSpecs(items.filter((id) => map.has(id.id)));
                  first = arr6[0];
                  closure_132_1 = first;
                  const substr = arr6.slice(1);
                  if (null != first) {
                    let obj4 = { sharedAxis: "y", card: substr.find((item) => Math.abs(item.y - closure_1_1.y) < 0.5) };
                    let items1 = [obj4, ];
                    let obj5 = { sharedAxis: "x", card: substr.find((item) => Math.abs(item.x - closure_1_1.x) < 0.5) };
                    items1[1] = obj5;
                    const flatMapResult = items1.flatMap((card) => {
                      card = card.card;
                      if (null != card) {
                        const obj = { sharedAxis: tmp, card };
                        items = [obj];
                        let items1 = items;
                      } else {
                        items1 = [];
                      }
                      return items1;
                    });
                    closure_132_2 = flatMapResult;
                    if (0 !== flatMapResult.length) {
                      const items2 = [first];
                      closure_1 = 1;
                      closure_1 = HermesBuiltin.arraySpread(flatMapResult.map((card) => card.card), closure_1);
                      isCall = 1;
                      isDockEnabled = 1;
                      let obj6 = {
                        value: Promise.all(items2.map((id) => {
                                          closure_0 = map.get(id.id);
                                          return new Promise((fn) => {
                                            closure_0 = fn;
                                            if (null == closure_0) {
                                              return fn(null);
                                            } else {
                                              obj.measureInWindow(/* F149041 */ function() { ... });
                                            }
                                            obj = closure_0;
                                          });
                                        })),
                        done: false
                      };
                      return obj6;
                    }
                  }
                }
              }
              isDockEnabled = 3;
            }
          } else if (arg0 === 1) {
            isDockEnabled = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_132_3 = value;
            closure_132_4 = controlsSpecs(closure_132_3);
            closure_132_5 = closure_132_4[0];
            closure_132_6 = closure_132_4.slice(1);
            if (!closure_133_0) {
              if (!c12) {
                if (null != closure_132_5) {
                  closure_132_7 = closure_132_2.flatMap((item, index) => {
                    ({ sharedAxis, card } = item);
                    if (null != isCall[index]) {
                      const _Math = Math;
                      if (Math.abs(tmp[sharedAxis] - screen[sharedAxis]) > 1) {
                        const obj = { sharedAxis, anchor: null, card: null };
                        ({ type, x, y, width, height } = closure_1_1);
                        participant = participant.getParticipant(channelId, closure_1_1.id);
                        const obj3 = { itemType: type, participantType: null, hasVideo: null, layout: null };
                        let str = "none";
                        let str2 = "none";
                        if (null != participant) {
                          str2 = dependencyMap[participant.type];
                        }
                        obj3.participantType = str2;
                        let tmp9 = null != participant;
                        if (tmp9) {
                          tmp9 = closure_1(none[12])(participant);
                        }
                        const obj4 = {};
                        obj3.hasVideo = tmp9;
                        const size = { x, y, width, height };
                        obj3.layout = size;
                        const merged = Object.assign(obj3);
                        obj4.screen = screen;
                        obj.anchor = obj4;
                        ({ type: type2, x: x2, y: y2, width: width2, height: height2 } = card);
                        const participant1 = participant.getParticipant(channelId, card.id);
                        const obj5 = { itemType: type2, participantType: null, hasVideo: null, layout: null };
                        if (null != participant1) {
                          str = dependencyMap[participant1.type];
                        }
                        obj5.participantType = str;
                        let tmp18 = null != participant1;
                        if (tmp18) {
                          tmp18 = closure_1(none[12])(participant1);
                        }
                        const obj6 = {};
                        obj5.hasVideo = tmp18;
                        const size1 = { x: x2, y: y2, width: width2, height: height2 };
                        obj5.layout = size1;
                        const merged1 = Object.assign(obj5);
                        obj6.screen = tmp;
                        obj.card = obj6;
                        items = [obj];
                      }
                      return [];
                    }
                  });
                  if (0 !== closure_132_7.length) {
                    c12 = true;
                    const obj8 = { fingerprint: ["voice-panel-grid-misaligned"], extra: null };
                    const obj9 = { misaligned: closure_132_7, cards: null, windowDimensions: null, contentDimensions: null, safeArea: null, scrollPosition: null, controlsMode: null, channelId: null, guildId: null, channelType: null, isCall: null, isDockEnabled: null, participantCount: null, rtcState: null };
                    const substr1 = closure_132_0.slice(0, 50);
                    obj9.cards = substr1.map(closure_133_2);
                    obj9.windowDimensions = windowDimensions.get();
                    obj9.contentDimensions = none.get();
                    obj9.safeArea = safeArea.get();
                    obj9.scrollPosition = scrollPosition.get();
                    obj9.controlsMode = unknown.get().mode;
                    obj9.channelId = channelId;
                    none = screen;
                    if (screen == null) {
                      none = "none";
                    }
                    obj9.guildId = none;
                    unknown = closure_1;
                    if (closure_1 == null) {
                      unknown = "unknown";
                    }
                    obj9.channelType = unknown;
                    obj9.isCall = isCall;
                    obj9.isDockEnabled = isDockEnabled;
                    obj9.participantCount = participants.getParticipants(channelId).length;
                    obj9.rtcState = state.getState();
                    obj8.extra = obj9;
                    _undefined(describeCard[13]).captureMessage("Voice panel grid misaligned: tiles laid out in the same row or column rendered at different screen positions. Tracking task: https://app.asana.com/1/236888843494340/project/1197438383943832/task/1220690258432685", obj8, "warning");
                    const obj7 = _undefined(describeCard[13]);
                  }
                }
              }
            }
          }
          isDockEnabled = 3;
          let obj = { value, done: true };
          return obj;
        } catch (tmp26) {
          isDockEnabled = tmp;
          throw tmp26;
        }
      }
    };
    if (!windowDimensions) {
      if (first) {
        c0 = false;
        const _setTimeout = setTimeout;
        const timeout = setTimeout(function check() {
          const self = this;
          const apply = closure_3.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        }, 5000);
        return () => {
          c0 = true;
          clearTimeout(closure_1);
        };
      }
    }
  }, items4);
}