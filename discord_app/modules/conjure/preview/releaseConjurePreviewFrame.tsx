// === Module 8023: releaseConjurePreviewFrame ===

// Module 8023 (releaseConjurePreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 8026 */;
import leaveFrame from "leaveFrame" /* 8027 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;

require = fn;
function cancelConjurePreviewFrameRelease(prop) {
  value = map.get(prop);
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value);
    map.delete(prop);
  }
}
function releaseConjurePreviewFrame(prop) {
  cancelConjurePreviewFrameRelease(prop);
  const conjureBuilderPreviewFrames = conjurePreviewSurface.getConjureBuilderPreviewFrames(prop);
  for (const item10015 of conjureBuilderPreviewFrames) {
    if (!frameRunsInBackgroundDefault(item10015, UnsyncedUserSettingsStore)) {
      let obj2 = leaveFrame;
      let leaveFrameResult = obj2.leaveFrame(item10015.id);
    }
    continue;
  }
}
const map = new Map();
const map1 = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/releaseConjurePreviewFrame.tsx");

export default releaseConjurePreviewFrame;
export const CONJURE_PREVIEW_IDLE_RELEASE_MS = 30000;
export { cancelConjurePreviewFrameRelease };
export function acquireConjurePreviewFrameHold(previewAppId, current) {
  value = map1.get(previewAppId);
  if (null == value) {
    const _Set = Set;
    set = new Set();
    const result = map1.set(previewAppId, set);
    value = set;
  }
  value.add(current);
  const value2 = map.get(previewAppId);
  if (null != value2) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value2);
    map.delete(previewAppId);
  }
}
export function releaseConjurePreviewFrameHold(previewAppId, c1, current) {
  let num = arg3;
  if (arg3 === undefined) {
    num = 30000;
  }
  value = map1.get(previewAppId);
  if (null != value) {
    value.delete(current);
    if (0 === value.size) {
      map1.delete(previewAppId);
    }
  }
  const value4 = map1.get(previewAppId);
  let num3;
  if (value4 != null) {
    num3 = value4.size;
  }
  if (num3 == null) {
    num3 = 0;
  }
  if (0 === num3) {
    closure_0 = previewAppId;
    closure_1 = c1;
    if (num === undefined) {
      num = 30000;
    }
    const value5 = map.get(previewAppId);
    if (null != value5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value5);
      map.delete(previewAppId);
    }
    const value6 = map1.get(previewAppId);
    let num4;
    if (value6 != null) {
      num4 = value6.size;
    }
    if (num4 == null) {
      num4 = 0;
    }
    if (num4 <= 0) {
      const _setTimeout = setTimeout;
      const result = map.set(previewAppId, setTimeout(() => {
        closure_2_4.delete(closure_1_0);
        let value = closure_2_5.get(closure_1_0);
        let num;
        if (value != null) {
          num = value.size;
        }
        if (num == null) {
          num = 0;
        }
        if (num <= 0) {
          if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
            num2 = closure_1_2;
            closure_0 = closure_1_0;
            closure_1 = closure_1_1;
            if (closure_1_2 === undefined) {
              num2 = 30000;
            }
            let value3 = closure_2_4.get(closure_1_0);
            if (null != value3) {
              let _clearTimeout = clearTimeout;
              clearTimeout(value3);
              closure_2_4.delete(closure_1_0);
            }
            let value4 = closure_2_5.get(closure_1_0);
            let num3;
            if (value4 != null) {
              num3 = value4.size;
            }
            if (num3 == null) {
              num3 = 0;
            }
            if (num3 <= 0) {
              let _setTimeout = setTimeout;
              let result = closure_2_4.set(closure_1_0, setTimeout(() => {
                closure_2_4.delete(closure_1_0);
                let value = closure_2_5.get(closure_1_0);
                let num;
                if (value != null) {
                  num = value.size;
                }
                if (num == null) {
                  num = 0;
                }
                if (num <= 0) {
                  if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                    num2 = closure_1_2;
                    closure_0 = closure_1_0;
                    closure_1 = closure_1_1;
                    if (closure_1_2 === undefined) {
                      num2 = 30000;
                    }
                    let value3 = closure_2_4.get(closure_1_0);
                    if (null != value3) {
                      let _clearTimeout = clearTimeout;
                      clearTimeout(value3);
                      closure_2_4.delete(closure_1_0);
                    }
                    let value4 = closure_2_5.get(closure_1_0);
                    let num3;
                    if (value4 != null) {
                      num3 = value4.size;
                    }
                    if (num3 == null) {
                      num3 = 0;
                    }
                    if (num3 <= 0) {
                      let _setTimeout = setTimeout;
                      let result = closure_2_4.set(closure_1_0, setTimeout(() => {
                        closure_2_4.delete(closure_1_0);
                        let value = closure_2_5.get(closure_1_0);
                        let num;
                        if (value != null) {
                          num = value.size;
                        }
                        if (num == null) {
                          num = 0;
                        }
                        if (num <= 0) {
                          if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                            num2 = closure_1_2;
                            closure_0 = closure_1_0;
                            closure_1 = closure_1_1;
                            if (closure_1_2 === undefined) {
                              num2 = 30000;
                            }
                            let value3 = closure_2_4.get(closure_1_0);
                            if (null != value3) {
                              let _clearTimeout = clearTimeout;
                              clearTimeout(value3);
                              closure_2_4.delete(closure_1_0);
                            }
                            let value4 = closure_2_5.get(closure_1_0);
                            let num3;
                            if (value4 != null) {
                              num3 = value4.size;
                            }
                            if (num3 == null) {
                              num3 = 0;
                            }
                            if (num3 <= 0) {
                              let _setTimeout = setTimeout;
                              let result = closure_2_4.set(closure_1_0, setTimeout(() => {
                                closure_2_4.delete(closure_1_0);
                                let value = closure_2_5.get(closure_1_0);
                                let num;
                                if (value != null) {
                                  num = value.size;
                                }
                                if (num == null) {
                                  num = 0;
                                }
                                if (num <= 0) {
                                  if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                    num2 = closure_1_2;
                                    closure_0 = closure_1_0;
                                    closure_1 = closure_1_1;
                                    if (closure_1_2 === undefined) {
                                      num2 = 30000;
                                    }
                                    let value3 = closure_2_4.get(closure_1_0);
                                    if (null != value3) {
                                      let _clearTimeout = clearTimeout;
                                      clearTimeout(value3);
                                      closure_2_4.delete(closure_1_0);
                                    }
                                    let value4 = closure_2_5.get(closure_1_0);
                                    let num3;
                                    if (value4 != null) {
                                      num3 = value4.size;
                                    }
                                    if (num3 == null) {
                                      num3 = 0;
                                    }
                                    if (num3 <= 0) {
                                      let _setTimeout = setTimeout;
                                      let result = closure_2_4.set(closure_1_0, setTimeout(/* F95941 */ function() { ... }, num2));
                                    }
                                  } else {
                                    closure_2_7(closure_1_0);
                                  }
                                  obj3 = closure_2_0(closure_2_2[1]);
                                }
                              }, num2));
                            }
                          } else {
                            closure_2_7(closure_1_0);
                          }
                          obj3 = closure_2_0(closure_2_2[1]);
                        }
                      }, num2));
                    }
                  } else {
                    closure_2_7(closure_1_0);
                  }
                  obj3 = closure_2_0(closure_2_2[1]);
                }
              }, num2));
            }
          } else {
            closure_2_7(closure_1_0);
          }
          obj3 = closure_2_0(closure_2_2[1]);
        }
      }, num));
    }
  }
}
export function scheduleConjurePreviewFrameRelease(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  let num = arg2;
  if (arg2 === undefined) {
    num = 30000;
  }
  value = map.get(arg0);
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value);
    map.delete(arg0);
  }
  const value2 = map1.get(arg0);
  let num2;
  if (value2 != null) {
    num2 = value2.size;
  }
  if (num2 == null) {
    num2 = 0;
  }
  if (num2 <= 0) {
    const _setTimeout = setTimeout;
    const result = map.set(arg0, setTimeout(() => {
      closure_2_4.delete(closure_1_0);
      let value = closure_2_5.get(closure_1_0);
      let num;
      if (value != null) {
        num = value.size;
      }
      if (num == null) {
        num = 0;
      }
      if (num <= 0) {
        if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
          num2 = closure_1_2;
          closure_0 = closure_1_0;
          closure_1 = closure_1_1;
          if (closure_1_2 === undefined) {
            num2 = 30000;
          }
          let value3 = closure_2_4.get(closure_1_0);
          if (null != value3) {
            let _clearTimeout = clearTimeout;
            clearTimeout(value3);
            closure_2_4.delete(closure_1_0);
          }
          let value4 = closure_2_5.get(closure_1_0);
          let num3;
          if (value4 != null) {
            num3 = value4.size;
          }
          if (num3 == null) {
            num3 = 0;
          }
          if (num3 <= 0) {
            let _setTimeout = setTimeout;
            let result = closure_2_4.set(closure_1_0, setTimeout(() => {
              closure_2_4.delete(closure_1_0);
              let value = closure_2_5.get(closure_1_0);
              let num;
              if (value != null) {
                num = value.size;
              }
              if (num == null) {
                num = 0;
              }
              if (num <= 0) {
                if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                  num2 = closure_1_2;
                  closure_0 = closure_1_0;
                  closure_1 = closure_1_1;
                  if (closure_1_2 === undefined) {
                    num2 = 30000;
                  }
                  let value3 = closure_2_4.get(closure_1_0);
                  if (null != value3) {
                    let _clearTimeout = clearTimeout;
                    clearTimeout(value3);
                    closure_2_4.delete(closure_1_0);
                  }
                  let value4 = closure_2_5.get(closure_1_0);
                  let num3;
                  if (value4 != null) {
                    num3 = value4.size;
                  }
                  if (num3 == null) {
                    num3 = 0;
                  }
                  if (num3 <= 0) {
                    let _setTimeout = setTimeout;
                    let result = closure_2_4.set(closure_1_0, setTimeout(() => {
                      closure_2_4.delete(closure_1_0);
                      let value = closure_2_5.get(closure_1_0);
                      let num;
                      if (value != null) {
                        num = value.size;
                      }
                      if (num == null) {
                        num = 0;
                      }
                      if (num <= 0) {
                        if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                          num2 = closure_1_2;
                          closure_0 = closure_1_0;
                          closure_1 = closure_1_1;
                          if (closure_1_2 === undefined) {
                            num2 = 30000;
                          }
                          let value3 = closure_2_4.get(closure_1_0);
                          if (null != value3) {
                            let _clearTimeout = clearTimeout;
                            clearTimeout(value3);
                            closure_2_4.delete(closure_1_0);
                          }
                          let value4 = closure_2_5.get(closure_1_0);
                          let num3;
                          if (value4 != null) {
                            num3 = value4.size;
                          }
                          if (num3 == null) {
                            num3 = 0;
                          }
                          if (num3 <= 0) {
                            let _setTimeout = setTimeout;
                            let result = closure_2_4.set(closure_1_0, setTimeout(() => {
                              closure_2_4.delete(closure_1_0);
                              let value = closure_2_5.get(closure_1_0);
                              let num;
                              if (value != null) {
                                num = value.size;
                              }
                              if (num == null) {
                                num = 0;
                              }
                              if (num <= 0) {
                                if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                  num2 = closure_1_2;
                                  closure_0 = closure_1_0;
                                  closure_1 = closure_1_1;
                                  if (closure_1_2 === undefined) {
                                    num2 = 30000;
                                  }
                                  let value3 = closure_2_4.get(closure_1_0);
                                  if (null != value3) {
                                    let _clearTimeout = clearTimeout;
                                    clearTimeout(value3);
                                    closure_2_4.delete(closure_1_0);
                                  }
                                  let value4 = closure_2_5.get(closure_1_0);
                                  let num3;
                                  if (value4 != null) {
                                    num3 = value4.size;
                                  }
                                  if (num3 == null) {
                                    num3 = 0;
                                  }
                                  if (num3 <= 0) {
                                    let _setTimeout = setTimeout;
                                    let result = closure_2_4.set(closure_1_0, setTimeout(/* F95941 */ function() { ... }, num2));
                                  }
                                } else {
                                  closure_2_7(closure_1_0);
                                }
                                obj3 = closure_2_0(closure_2_2[1]);
                              }
                            }, num2));
                          }
                        } else {
                          closure_2_7(closure_1_0);
                        }
                        obj3 = closure_2_0(closure_2_2[1]);
                      }
                    }, num2));
                  }
                } else {
                  closure_2_7(closure_1_0);
                }
                obj3 = closure_2_0(closure_2_2[1]);
              }
            }, num2));
          }
        } else {
          closure_2_7(closure_1_0);
        }
        obj3 = closure_2_0(closure_2_2[1]);
      }
    }, num));
  }
}