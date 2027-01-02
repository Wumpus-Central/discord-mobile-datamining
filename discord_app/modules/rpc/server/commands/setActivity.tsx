// discord_app/modules/rpc/server/commands/setActivity.tsx
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import ConjureBuilderPreviewStore from "../../../conjure/preview/ConjureBuilderPreviewStore.tsx";
import ConjureProjectStore from "../../../conjure/projects/ConjureProjectStore.tsx";

const require = fn;
let closure_3 = ["buttons"];
let Constants = fn(6084);
const RPC_LOCAL_SCOPE = Constants.RPC_LOCAL_SCOPE;
const TransportTypes = Constants.TransportTypes;
({ RPC_SCOPE_CONFIG, RPC_EMBEDDED_APP_SCOPE } = Constants);
Constants = fn(1071);
({ ActivityPartyPrivacy: closure_12, AnalyticEvents: map1, RPCCommands, RPCErrors: closure_14 } = Constants);
let closure_15 = ["1402418171662569542"];
let items = [, ,];
({ IPC: arr[0], WEBSOCKET: arr[1], POST_MESSAGE: arr[2] } = TransportTypes);
let obj = {};
const CONTEXT_MENU_ICON_NAMES = fn(17025);
let obj3 = { scope: null, handler: null };
let obj4 = {};
let items1 = [
  fn(6043).OAuth2Scopes.RPC,
  fn(6043).OAuth2Scopes.RPC_ACTIVITIES_WRITE,
  RPC_LOCAL_SCOPE,
  RPC_EMBEDDED_APP_SCOPE,
];
obj4[RPC_SCOPE_CONFIG.ANY] = items1;
obj3.scope = obj4;
obj3.handler = function handler(isSocketConnected) {
  ({ socket: require, args } = isSocketConnected);
  ({ pid: importDefault, activity: dependencyMap } = args);
  isSocketConnected = isSocketConnected.isSocketConnected;
  return (async () => {
    if (c19 === 2) {
      c19 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp12 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      while (true) {
        c19 = 2;
        let tmp13 = c18;
        if (0 === c18) {
          if (arg0 === 1) {
            c19 = 3;
            throw value;
          } else if (arg0 === 2) {
            c19 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_142_0 = undefined;
            closure_142_1 = undefined;
            closure_142_2 = undefined;
            closure_142_3 = undefined;
            closure_142_4 = undefined;
            closure_142_5 = undefined;
            closure_142_6 = undefined;
            closure_142_7 = undefined;
            closure_142_8 = undefined;
            closure_142_9 = undefined;
            closure_142_10 = undefined;
            closure_142_11 = undefined;
            closure_142_12 = undefined;
            closure_142_13 = undefined;
            closure_142_14 = undefined;
            closure_142_15 = undefined;
            closure_142_16 = undefined;
            closure_142_17 = undefined;
            closure_142_18 = undefined;
            closure_142_19 = undefined;
            let scopes3 = user.authorization.scopes;
            let tmp300 = _undefined;
            let hasItem = scopes3.has(_undefined(6043).OAuth2Scopes.RPC);
            let tmp41 = !hasItem;
            if (!hasItem) {
              let scopes = user.authorization.scopes;
              tmp41 = !scopes.has(tmp300(6043).OAuth2Scopes.RPC_ACTIVITIES_WRITE);
            }
            if (tmp41) {
              let scopes2 = user.authorization.scopes;
              tmp41 = !scopes2.has(state);
            }
            let result = null;
            if (tmp41) {
              let tmp300Result = tmp300(12314);
              result = tmp300Result.validateEmbeddedAppFrameOnAnySurface(user);
            }
            if (closure_1_16.includes(user.transport)) {
              if (null == pid) {
                if (PRIVATE.IPC === user.transport) {
                  let obj4 = { errorCode: tmp10.INVALID_COMMAND };
                  let tmp281 = new.target;
                  let tmp282 = new.target;
                  let str6 = "nonzero pid required";
                  let tmp284 = new result1(7965)(obj4, "nonzero pid required");
                  throw tmp284;
                }
              }
              let id = user.application.id;
              _undefined = id;
              if (id == null) {
                _undefined = undefined;
              }
              let id1 = _undefined;
              closure_142_0 = _undefined;
              result1 = result;
              if (result == null) {
                result1 = null;
                if (user.transport === PRIVATE.POST_MESSAGE) {
                  let tmp300Result4 = tmp300(12314);
                  result1 = tmp300Result4.tryValidateEmbeddedAppFrame(user);
                }
              }
              let frame;
              let tmp69 = result1;
              if (result != null) {
                frame = result.frame;
              }
              dependencyMap = frame;
              if (frame == null) {
                let tmp74 = null;
                if (result1(7959)(user)) {
                  tmp74 = result1(7958)(user);
                }
                dependencyMap = tmp74;
              }
              let tmp78 = dependencyMap;
              closure_142_1 = dependencyMap;
              let tmp79 = (function isConjureBuilderPreviewFrame(applicationId, id1) {
                let tmp = null == applicationId || null == id1 || applicationId.applicationId !== id1;
                if (!tmp) {
                  const result = _undefined(dependencyMap[8]).isConjurePreviewSurface(applicationId.surface);
                  let tmp5 = !result;
                  if (!result) {
                    tmp5 = !_undefined(dependencyMap[8]).isConjurePreviewOverlayFrame(applicationId);
                    const tmp2Result = _undefined(dependencyMap[8]);
                  }
                  if (tmp5) {
                    let tmp6 = applicationId.surface.type !== _undefined(dependencyMap[9]).EmbeddedSurfaceType.MAIN;
                    if (!tmp6) {
                      let tmp8 =
                        applicationId.applicationId !== builderPreviewApplicationId.getBuilderPreviewApplicationId();
                      if (tmp8) {
                        result1 = details.findProjectByApplicationId(id1);
                        let prop;
                        if (result1 != null) {
                          prop = result1.preview_application_id;
                        }
                        tmp8 = prop !== id1;
                      }
                      tmp6 = tmp8;
                    }
                    tmp5 = tmp6;
                  }
                  tmp = tmp5;
                  const obj = _undefined(dependencyMap[8]);
                }
                return !tmp;
              })(dependencyMap, id1);
              closure_142_2 = tmp79;
              if (null == activity) {
                let tmp272 = result1(572);
                let dispatch2 = tmp272.dispatch;
                if (tmp79) {
                  let obj5 = {
                    type: "CONJURE_PREVIEW_ACTIVITY_UPDATE",
                    socketId: user.id,
                    applicationId: id1,
                    frameId: null,
                    activity: null,
                  };
                  id1 = undefined;
                  if (tmp78 != null) {
                    id1 = tmp78.id;
                  }
                  obj5.frameId = id1;
                  let dispatch2Result = dispatch2(obj5);
                } else {
                  let obj6 = { type: "LOCAL_ACTIVITY_UPDATE", socketId: user.id, pid, applicationId: id1, activity };
                  let dispatch2Result1 = dispatch2(obj6);
                }
                c19 = 3;
              } else {
                let obj7 = {};
                let tmp305 = result1(17061)(tmp69);
                if (null != tmp305) {
                  obj7.channel_id = tmp305;
                }
                let buttons = activity.buttons;
                closure_142_3 = buttons;
                let tmp83 = _undefined2(activity, name);
                let obj10 = {};
                let merged = Object.assign(tmp83);
                name = tmp83.name;
                if (name == null) {
                  name = user.application.name;
                }
                obj10.name = name;
                let type = tmp83.type;
                let PLAYING = type;
                if (type == null) {
                  PLAYING = tmp300(5788).ActivityTypes.PLAYING;
                }
                obj10.type = PLAYING;
                closure_142_4 = obj10;
                obj10.application_id = id1;
                let tmp93 = user.transport === PRIVATE.POST_MESSAGE;
                let ActivityGamePlatforms = tmp300(8111).ActivityGamePlatforms;
                obj10.platform = tmp93 ? ActivityGamePlatforms.EMBEDDED : ActivityGamePlatforms.DESKTOP;
                _undefined2 = id1;
                if (id1 == null) {
                  _undefined2 = undefined;
                }
                let application = closure_7.getApplication(_undefined2);
                let instance = obj10.instance;
                c6 = instance;
                if (instance == null) {
                  c6 = false;
                }
                let tmp98 = c6;
                closure_142_5 = c6;
                let party = obj10.party;
                let privacy;
                if (party != null) {
                  privacy = party.privacy;
                }
                closure_142_6 = privacy;
                delete tmp9[tmp5];
                if (obj10.party != null) {
                  delete tmp8[tmp6];
                }
                let tmp300Result5 = tmp300(12962);
                let isFrameAppResult = null != application;
                if (isFrameAppResult) {
                  let tmp300Result6 = tmp300(11226);
                  isFrameAppResult = tmp300Result6.isFrameApp(application);
                }
                if (isFrameAppResult) {
                  isFrameAppResult = tmp93;
                }
                let activityFlags = tmp300Result5.computeActivityFlags(obj10, tmp98, tmp93, isFrameAppResult, privacy);
                if (activityFlags > 0) {
                  obj10.flags = activityFlags;
                }
                let assets = obj10.assets;
                closure_142_7 = assets;
                let party2 = obj10.party;
                closure_142_8 = party2;
                let secrets = obj10.secrets;
                closure_142_9 = secrets;
                let timestamps = obj10.timestamps;
                closure_142_10 = timestamps;
                if (null != secrets) {
                  let obj28 = result1(12);
                  let values = obj28.values(secrets);
                  let found = values.filter((item) => {
                    let tmp = null != item;
                    if (tmp) {
                      tmp = "" !== item;
                    }
                    return tmp;
                  });
                  if (null != party2) {
                    let obj8 = result1(12);
                    items = [party2.id];
                    if (obj8.intersection(found, items).length > 0) {
                      let obj11 = { errorCode: tmp10.INVALID_ACTIVITY_SECRET };
                      let tmp265 = new.target;
                      let tmp266 = new.target;
                      let str5 = "secrets cannot match the party id";
                      let tmp268 = new result1(7965)(obj11, "secrets cannot match the party id");
                      throw tmp268;
                    }
                  }
                  let obj9 = result1(12);
                  if (obj9.uniq(found).length < found.length) {
                    let obj13 = { errorCode: tmp10.INVALID_ACTIVITY_SECRET };
                    let tmp257 = new.target;
                    let tmp258 = new.target;
                    let str4 = "secrets must be unique";
                    let tmp260 = new result1(7965)(obj13, "secrets must be unique");
                    throw tmp260;
                  } else if (null != buttons) {
                    let obj14 = { errorCode: tmp10.INVALID_ACTIVITY_SECRET };
                    let tmp249 = new.target;
                    let tmp250 = new.target;
                    let str3 = "secrets cannot currently be sent with buttons";
                    let tmp252 = new result1(7965)(obj14, "secrets cannot currently be sent with buttons");
                    throw tmp252;
                  }
                }
                if (null != buttons) {
                  obj7.button_urls = buttons.map((url) => url.url);
                  obj10.buttons = buttons.map((label) => label.label);
                }
                obj10.metadata = obj7;
                if (null != timestamps) {
                  let items1 = ["start", "end"];
                  closure_7 = items1[Symbol.iterator]();
                  let nextResult = closure_7.next();
                  while (closure_7 !== undefined) {
                    c17 = 1;
                    let str21 = timestamps[nextResult];
                    let tmp117 = null != str21;
                    if (tmp117) {
                      let _Date = Date;
                      let str = Date.now();
                      tmp117 = str.toString().length - str21.toString().length > 2;
                    }
                    if (tmp117) {
                      let _Math = Math;
                      timestamps[nextResult] = Math.floor(str21 * result1(1088).Millis.SECOND);
                    }
                    c17 = 0;
                    continue;
                  }
                }
                if (null != assets) {
                  if (null == id1) {
                    let obj15 = { errorCode: tmp10.INVALID_COMMAND };
                    let tmp241 = new.target;
                    let tmp242 = new.target;
                    let str2 = "No application.";
                    let tmp244 = new result1(7965)(obj15, "No application.");
                    throw tmp244;
                  } else {
                    let obj16 = _undefined(7973);
                    let items2 = [, ,];
                    ({ large_image: arr4[0], small_image: arr4[1], invite_cover_image: arr4[2] } = assets);
                    c18 = 2;
                    c19 = 1;
                    let obj17 = { value: obj16.fetchAssetIds(id1, items2), done: false };
                    return obj17;
                  }
                }
              }
            } else {
              let obj18 = { errorCode: tmp10.INVALID_COMMAND };
              let _HermesInternal = HermesInternal;
              let tmp51 = result1(7965);
              let tmp54 = new.target;
              let tmp55 = new.target;
              let tmp512 = new tmp51(obj18, 'command not available from "' + user.transport + '" transport');
              throw tmp512;
            }
          }
        } else if (1 === tmp13) {
          c17 = 0;
          closure_7.return();
          throw closure_1_16;
        } else if (2 === tmp13) {
          if (arg0 === 1) {
            c19 = 3;
            throw value;
          } else if (arg0 === 2) {
            c19 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            closure_142_11 = value;
            closure_142_12 = PLAYING(closure_142_11, 3);
            closure_142_13 = closure_142_12[0];
            closure_142_14 = closure_142_12[1];
            closure_142_15 = closure_142_12[2];
            if (null != closure_142_13) {
              closure_142_7.large_image = closure_142_13;
            } else {
              delete tmp7[tmp];
            }
            if (null != closure_142_14) {
              closure_142_7.small_image = closure_142_14;
            } else {
              delete tmp7[tmp2];
            }
            if (null != closure_142_15) {
              closure_142_7.invite_cover_image = closure_142_15;
            } else {
              delete tmp7[tmp3];
            }
          }
        } else {
          c17 = 0;
          closure_12.return();
          throw closure_1_16;
        }
        if (closure_143_3()) {
          let tmp127 = result1(572);
          let dispatch = tmp127.dispatch;
          if (closure_142_2) {
            let obj19 = {
              type: "CONJURE_PREVIEW_ACTIVITY_UPDATE",
              socketId: closure_143_0.id,
              applicationId: null,
              frameId: null,
              activity: null,
            };
            obj19.applicationId = closure_142_0;
            let id2;
            if (closure_142_1 != null) {
              id2 = closure_142_1.id;
            }
            obj19.frameId = id2;
            obj19.activity = closure_142_4;
            let dispatchResult = dispatch(obj19);
            c19 = 3;
            let obj20 = { value: closure_142_4, done: true };
            return obj20;
          } else {
            let obj21 = {
              type: "LOCAL_ACTIVITY_UPDATE",
              socketId: closure_143_0.id,
              pid: closure_143_1,
              applicationId: null,
              activity: null,
              partyPrivacy: null,
            };
            obj21.applicationId = closure_142_0;
            obj21.activity = closure_142_4;
            obj21.partyPrivacy = closure_142_6;
            let dispatchResult1 = dispatch(obj21);
            let obj22 = {
              application_id: closure_143_0.application.id,
              type: null,
              name: null,
              status_display_type: null,
              details: null,
              state: null,
              large_text: null,
              small_text: null,
              button_1_label: null,
              button_2_label: null,
              party_privacy: null,
              instance: null,
              has_urls: null,
            };
            obj22.type = closure_142_4.type;
            obj22.name = closure_142_4.name;
            obj22.status_display_type = closure_142_4.status_display_type;
            let details = closure_142_4.details;
            if (details == null) {
              details = "";
            }
            obj22.details = details;
            state = closure_142_4.state;
            if (state == null) {
              state = "";
            }
            obj22.state = state;
            let large_text;
            if (closure_142_7 != null) {
              large_text = closure_142_7.large_text;
            }
            obj22.large_text = large_text;
            let small_text;
            if (closure_142_7 != null) {
              small_text = closure_142_7.small_text;
            }
            obj22.small_text = small_text;
            let label;
            if (closure_142_3 != null) {
              let first = closure_142_3[0];
              if (first != null) {
                label = first.label;
              }
            }
            obj22.button_1_label = label;
            let label1;
            if (closure_142_3 != null) {
              let tmp152 = closure_142_3[1];
              if (tmp152 != null) {
                label1 = tmp152.label;
              }
            }
            obj22.button_2_label = label1;
            let tmp155;
            if (null != closure_142_8) {
              PRIVATE = closure_142_6;
              if (closure_142_6 == null) {
                PRIVATE = closure_12.PRIVATE;
              }
              tmp155 = PRIVATE;
            }
            obj22.party_privacy = tmp155;
            obj22.instance = closure_142_5;
            let tmp163 = null != closure_142_4.state_url;
            if (!tmp163) {
              tmp163 = null != closure_142_4.details_url;
            }
            if (!tmp163) {
              let assets2 = closure_142_4.assets;
              let large_url;
              if (assets2 != null) {
                large_url = assets2.large_url;
              }
              tmp163 = null != large_url;
            }
            if (!tmp163) {
              let assets3 = closure_142_4.assets;
              let small_url;
              if (assets3 != null) {
                small_url = assets3.small_url;
              }
              tmp163 = null != small_url;
            }
            obj22.has_urls = tmp163;
            closure_142_16 = obj22;
            let items3 = ["start", "end"];
            closure_12 = items3[Symbol.iterator]();
            while (closure_12 !== undefined) {
              c17 = 2;
              closure_142_17 = tmp176;
              let tmp179;
              if (closure_142_10 != null) {
                tmp179 = tmp311[closure_142_17];
              }
              closure_142_18 = tmp179;
              if (null != closure_142_18) {
                let _Date2 = Date;
                let tmp184 = new.target;
                let tmp185 = new.target;
                let date = new Date(closure_142_18);
                closure_142_19 = date;
                let _Number = Number;
                if (!Number.isNaN(closure_142_19.getTime())) {
                  closure_142_16[closure_142_17] = closure_142_19.toISOString();
                }
              }
              c17 = 0;
              continue;
            }
            if (null != closure_142_9) {
              closure_142_16.has_match_secret = null != closure_142_9.match;
              closure_142_16.has_join_secret = null != closure_142_9.join;
            }
            if (null != closure_142_7) {
              let tmp205 = null != closure_142_7.large_image;
              let tmp203 = closure_142_16;
              if (!tmp205) {
                tmp205 = null != closure_142_7.small_image;
              }
              if (!tmp205) {
                tmp205 = null != closure_142_7.invite_cover_image;
              }
              tmp203.has_images = tmp205;
            }
            if (null != closure_142_8) {
              let tmp215;
              let tmp213 = closure_142_16;
              if (null != closure_142_8.size) {
                if (closure_142_8.size[1] > 0) {
                  tmp215 = closure_142_8.size[1];
                }
              }
              tmp213.party_max = tmp215;
              closure_142_16.party_id = closure_142_8.id;
            }
            let obj12 = result1(1259);
            let trackResult = obj12.track(items3.ACTIVITY_UPDATED, closure_142_16);
            c19 = 3;
            let obj23 = { value: closure_142_4, done: true };
            return obj23;
          }
        } else {
          c19 = 3;
          return { value: null, done: true };
        }
      }
    }
  })();
};
obj[RPCCommands.SET_ACTIVITY] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SET_ACTIVITY, obj3);
const size = fn(2);
let result = size.fileFinishedImporting("modules/rpc/server/commands/setActivity.tsx");

export default obj;
