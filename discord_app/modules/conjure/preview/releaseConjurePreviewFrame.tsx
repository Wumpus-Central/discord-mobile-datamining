// === Module 8037: releaseConjurePreviewFrame ===

// Module 8037 (releaseConjurePreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 8010 */;
import leaveFrame from "leaveFrame" /* 8040 */;
import size from "module_2" /* 2 */;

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
  set.delete(prop);
  const conjureBuilderPreviewFrames = conjurePreviewSurface.getConjureBuilderPreviewFrames(prop);
  for (const item10016 of conjureBuilderPreviewFrames) {
    let obj2 = leaveFrame;
    let leaveFrameResult = obj2.leaveFrame(item10016.id);
    continue;
  }
}
const map = new Map();
let map1 = new Map();
let set = new Set();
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
  set.delete(previewAppId);
  const value2 = map.get(previewAppId);
  if (null != value2) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value2);
    map.delete(previewAppId);
  }
}
export function releaseConjurePreviewFrameHold(previewAppId, c4, current) {
  let num = arg3;
  if (arg3 === undefined) {
    num = 30000;
  }
  value = map1.get(previewAppId);
  if (null != value) {
    value.delete(current);
    if (0 === value.size) {
      obj.delete(previewAppId);
    }
  }
  const value4 = obj.get(previewAppId);
  let num3;
  if (value4 != null) {
    num3 = value4.size;
  }
  if (num3 == null) {
    num3 = 0;
  }
  if (0 === num3) {
    closure_0 = previewAppId;
    closure_1 = c4;
    if (num === undefined) {
      num = 30000;
    }
    map1 = undefined;
    const value5 = num.get(previewAppId);
    if (null != value5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value5);
      obj3.delete(previewAppId);
    }
    const value6 = obj.get(previewAppId);
    let num4;
    if (value6 != null) {
      num4 = value6.size;
    }
    if (num4 == null) {
      num4 = 0;
    }
    if (num4 <= 0) {
      const _Date = Date;
      map1 = Date.now() + num;
      const _setTimeout = setTimeout;
      const result = obj3.set(previewAppId, setTimeout(() => {
        closure_2_2.delete(closure_1_0);
        let value = closure_2_3.get(closure_1_0);
        let num;
        if (value != null) {
          num = value.size;
        }
        if (num == null) {
          num = 0;
        }
        if (num <= 0) {
          if (!closure_2_4.has(closure_1_0)) {
            let _Date = Date;
            if (Date.now() - closure_1_3 > 100) {
              closure_2_4.add(closure_1_0);
              let num3 = closure_1_2;
              num5 = undefined;
              closure_0 = closure_1_0;
              closure_1 = closure_1_1;
              if (closure_1_2 === undefined) {
                num3 = 30000;
              }
              num5 = num3;
              closure_3 = undefined;
              let value5 = closure_2_2.get(closure_1_0);
              if (null != value5) {
                let _clearTimeout = clearTimeout;
                clearTimeout(value5);
                closure_2_2.delete(closure_1_0);
              }
              let value6 = closure_2_3.get(closure_1_0);
              let num4;
              if (value6 != null) {
                num4 = value6.size;
              }
              if (num4 == null) {
                num4 = 0;
              }
              if (num4 <= 0) {
                let _Date3 = Date;
                closure_3 = Date.now() + num3;
                let _setTimeout2 = setTimeout;
                let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                  closure_2_2.delete(closure_1_0);
                  let value = closure_2_3.get(closure_1_0);
                  let num;
                  if (value != null) {
                    num = value.size;
                  }
                  if (num == null) {
                    num = 0;
                  }
                  if (num <= 0) {
                    if (!closure_2_4.has(closure_1_0)) {
                      let _Date = Date;
                      if (Date.now() - closure_1_3 > 100) {
                        closure_2_4.add(closure_1_0);
                        let num3 = closure_1_2;
                        num5 = undefined;
                        closure_0 = closure_1_0;
                        closure_1 = closure_1_1;
                        if (closure_1_2 === undefined) {
                          num3 = 30000;
                        }
                        num5 = num3;
                        closure_3 = undefined;
                        let value5 = closure_2_2.get(closure_1_0);
                        if (null != value5) {
                          let _clearTimeout = clearTimeout;
                          clearTimeout(value5);
                          closure_2_2.delete(closure_1_0);
                        }
                        let value6 = closure_2_3.get(closure_1_0);
                        let num4;
                        if (value6 != null) {
                          num4 = value6.size;
                        }
                        if (num4 == null) {
                          num4 = 0;
                        }
                        if (num4 <= 0) {
                          let _Date3 = Date;
                          closure_3 = Date.now() + num3;
                          let _setTimeout2 = setTimeout;
                          let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                            closure_2_2.delete(closure_1_0);
                            let value = closure_2_3.get(closure_1_0);
                            let num;
                            if (value != null) {
                              num = value.size;
                            }
                            if (num == null) {
                              num = 0;
                            }
                            if (num <= 0) {
                              if (!closure_2_4.has(closure_1_0)) {
                                let _Date = Date;
                                if (Date.now() - closure_1_3 > 100) {
                                  closure_2_4.add(closure_1_0);
                                  let num3 = closure_1_2;
                                  num5 = undefined;
                                  closure_0 = closure_1_0;
                                  closure_1 = closure_1_1;
                                  if (closure_1_2 === undefined) {
                                    num3 = 30000;
                                  }
                                  num5 = num3;
                                  closure_3 = undefined;
                                  let value5 = closure_2_2.get(closure_1_0);
                                  if (null != value5) {
                                    let _clearTimeout = clearTimeout;
                                    clearTimeout(value5);
                                    closure_2_2.delete(closure_1_0);
                                  }
                                  let value6 = closure_2_3.get(closure_1_0);
                                  let num4;
                                  if (value6 != null) {
                                    num4 = value6.size;
                                  }
                                  if (num4 == null) {
                                    num4 = 0;
                                  }
                                  if (num4 <= 0) {
                                    let _Date3 = Date;
                                    closure_3 = Date.now() + num3;
                                    let _setTimeout2 = setTimeout;
                                    let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                                      closure_2_2.delete(closure_1_0);
                                      let value = closure_2_3.get(closure_1_0);
                                      let num;
                                      if (value != null) {
                                        num = value.size;
                                      }
                                      if (num == null) {
                                        num = 0;
                                      }
                                      if (num <= 0) {
                                        if (!closure_2_4.has(closure_1_0)) {
                                          let _Date = Date;
                                          if (Date.now() - closure_1_3 > 100) {
                                            closure_2_4.add(closure_1_0);
                                            let num3 = closure_1_2;
                                            num5 = undefined;
                                            closure_0 = closure_1_0;
                                            closure_1 = closure_1_1;
                                            if (closure_1_2 === undefined) {
                                              num3 = 30000;
                                            }
                                            num5 = num3;
                                            closure_3 = undefined;
                                            let value5 = closure_2_2.get(closure_1_0);
                                            if (null != value5) {
                                              let _clearTimeout = clearTimeout;
                                              clearTimeout(value5);
                                              closure_2_2.delete(closure_1_0);
                                            }
                                            let value6 = closure_2_3.get(closure_1_0);
                                            let num4;
                                            if (value6 != null) {
                                              num4 = value6.size;
                                            }
                                            if (num4 == null) {
                                              num4 = 0;
                                            }
                                            if (num4 <= 0) {
                                              let _Date3 = Date;
                                              closure_3 = Date.now() + num3;
                                              let _setTimeout2 = setTimeout;
                                              let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                            }
                                          }
                                        }
                                        if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                          num5 = closure_1_2;
                                          closure_0 = closure_1_0;
                                          closure_1 = closure_1_1;
                                          if (closure_1_2 === undefined) {
                                            num5 = 30000;
                                          }
                                          closure_3 = undefined;
                                          let value7 = closure_2_2.get(closure_1_0);
                                          if (null != value7) {
                                            let _clearTimeout2 = clearTimeout;
                                            clearTimeout(value7);
                                            closure_2_2.delete(closure_1_0);
                                          }
                                          let value8 = closure_2_3.get(closure_1_0);
                                          let num6;
                                          if (value8 != null) {
                                            num6 = value8.size;
                                          }
                                          if (num6 == null) {
                                            num6 = 0;
                                          }
                                          if (num6 <= 0) {
                                            let _Date2 = Date;
                                            closure_3 = Date.now() + num5;
                                            let _setTimeout = setTimeout;
                                            let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                          }
                                        } else {
                                          closure_2_6(closure_1_0);
                                        }
                                        obj3 = closure_2_0(closure_2_1[0]);
                                      }
                                    }, num3));
                                  }
                                }
                              }
                              if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                num5 = closure_1_2;
                                closure_0 = closure_1_0;
                                closure_1 = closure_1_1;
                                if (closure_1_2 === undefined) {
                                  num5 = 30000;
                                }
                                closure_3 = undefined;
                                let value7 = closure_2_2.get(closure_1_0);
                                if (null != value7) {
                                  let _clearTimeout2 = clearTimeout;
                                  clearTimeout(value7);
                                  closure_2_2.delete(closure_1_0);
                                }
                                let value8 = closure_2_3.get(closure_1_0);
                                let num6;
                                if (value8 != null) {
                                  num6 = value8.size;
                                }
                                if (num6 == null) {
                                  num6 = 0;
                                }
                                if (num6 <= 0) {
                                  let _Date2 = Date;
                                  closure_3 = Date.now() + num5;
                                  let _setTimeout = setTimeout;
                                  let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                                    closure_2_2.delete(closure_1_0);
                                    let value = closure_2_3.get(closure_1_0);
                                    let num;
                                    if (value != null) {
                                      num = value.size;
                                    }
                                    if (num == null) {
                                      num = 0;
                                    }
                                    if (num <= 0) {
                                      if (!closure_2_4.has(closure_1_0)) {
                                        let _Date = Date;
                                        if (Date.now() - closure_1_3 > 100) {
                                          closure_2_4.add(closure_1_0);
                                          let num3 = closure_1_2;
                                          num5 = undefined;
                                          closure_0 = closure_1_0;
                                          closure_1 = closure_1_1;
                                          if (closure_1_2 === undefined) {
                                            num3 = 30000;
                                          }
                                          num5 = num3;
                                          closure_3 = undefined;
                                          let value5 = closure_2_2.get(closure_1_0);
                                          if (null != value5) {
                                            let _clearTimeout = clearTimeout;
                                            clearTimeout(value5);
                                            closure_2_2.delete(closure_1_0);
                                          }
                                          let value6 = closure_2_3.get(closure_1_0);
                                          let num4;
                                          if (value6 != null) {
                                            num4 = value6.size;
                                          }
                                          if (num4 == null) {
                                            num4 = 0;
                                          }
                                          if (num4 <= 0) {
                                            let _Date3 = Date;
                                            closure_3 = Date.now() + num3;
                                            let _setTimeout2 = setTimeout;
                                            let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                          }
                                        }
                                      }
                                      if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                        num5 = closure_1_2;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num5 = 30000;
                                        }
                                        closure_3 = undefined;
                                        let value7 = closure_2_2.get(closure_1_0);
                                        if (null != value7) {
                                          let _clearTimeout2 = clearTimeout;
                                          clearTimeout(value7);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value8 = closure_2_3.get(closure_1_0);
                                        let num6;
                                        if (value8 != null) {
                                          num6 = value8.size;
                                        }
                                        if (num6 == null) {
                                          num6 = 0;
                                        }
                                        if (num6 <= 0) {
                                          let _Date2 = Date;
                                          closure_3 = Date.now() + num5;
                                          let _setTimeout = setTimeout;
                                          let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                        }
                                      } else {
                                        closure_2_6(closure_1_0);
                                      }
                                      obj3 = closure_2_0(closure_2_1[0]);
                                    }
                                  }, num5));
                                }
                              } else {
                                closure_2_6(closure_1_0);
                              }
                              obj3 = closure_2_0(closure_2_1[0]);
                            }
                          }, num3));
                        }
                      }
                    }
                    if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                      num5 = closure_1_2;
                      closure_0 = closure_1_0;
                      closure_1 = closure_1_1;
                      if (closure_1_2 === undefined) {
                        num5 = 30000;
                      }
                      closure_3 = undefined;
                      let value7 = closure_2_2.get(closure_1_0);
                      if (null != value7) {
                        let _clearTimeout2 = clearTimeout;
                        clearTimeout(value7);
                        closure_2_2.delete(closure_1_0);
                      }
                      let value8 = closure_2_3.get(closure_1_0);
                      let num6;
                      if (value8 != null) {
                        num6 = value8.size;
                      }
                      if (num6 == null) {
                        num6 = 0;
                      }
                      if (num6 <= 0) {
                        let _Date2 = Date;
                        closure_3 = Date.now() + num5;
                        let _setTimeout = setTimeout;
                        let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                          closure_2_2.delete(closure_1_0);
                          let value = closure_2_3.get(closure_1_0);
                          let num;
                          if (value != null) {
                            num = value.size;
                          }
                          if (num == null) {
                            num = 0;
                          }
                          if (num <= 0) {
                            if (!closure_2_4.has(closure_1_0)) {
                              let _Date = Date;
                              if (Date.now() - closure_1_3 > 100) {
                                closure_2_4.add(closure_1_0);
                                let num3 = closure_1_2;
                                num5 = undefined;
                                closure_0 = closure_1_0;
                                closure_1 = closure_1_1;
                                if (closure_1_2 === undefined) {
                                  num3 = 30000;
                                }
                                num5 = num3;
                                closure_3 = undefined;
                                let value5 = closure_2_2.get(closure_1_0);
                                if (null != value5) {
                                  let _clearTimeout = clearTimeout;
                                  clearTimeout(value5);
                                  closure_2_2.delete(closure_1_0);
                                }
                                let value6 = closure_2_3.get(closure_1_0);
                                let num4;
                                if (value6 != null) {
                                  num4 = value6.size;
                                }
                                if (num4 == null) {
                                  num4 = 0;
                                }
                                if (num4 <= 0) {
                                  let _Date3 = Date;
                                  closure_3 = Date.now() + num3;
                                  let _setTimeout2 = setTimeout;
                                  let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                                    closure_2_2.delete(closure_1_0);
                                    let value = closure_2_3.get(closure_1_0);
                                    let num;
                                    if (value != null) {
                                      num = value.size;
                                    }
                                    if (num == null) {
                                      num = 0;
                                    }
                                    if (num <= 0) {
                                      if (!closure_2_4.has(closure_1_0)) {
                                        let _Date = Date;
                                        if (Date.now() - closure_1_3 > 100) {
                                          closure_2_4.add(closure_1_0);
                                          let num3 = closure_1_2;
                                          num5 = undefined;
                                          closure_0 = closure_1_0;
                                          closure_1 = closure_1_1;
                                          if (closure_1_2 === undefined) {
                                            num3 = 30000;
                                          }
                                          num5 = num3;
                                          closure_3 = undefined;
                                          let value5 = closure_2_2.get(closure_1_0);
                                          if (null != value5) {
                                            let _clearTimeout = clearTimeout;
                                            clearTimeout(value5);
                                            closure_2_2.delete(closure_1_0);
                                          }
                                          let value6 = closure_2_3.get(closure_1_0);
                                          let num4;
                                          if (value6 != null) {
                                            num4 = value6.size;
                                          }
                                          if (num4 == null) {
                                            num4 = 0;
                                          }
                                          if (num4 <= 0) {
                                            let _Date3 = Date;
                                            closure_3 = Date.now() + num3;
                                            let _setTimeout2 = setTimeout;
                                            let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                          }
                                        }
                                      }
                                      if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                        num5 = closure_1_2;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num5 = 30000;
                                        }
                                        closure_3 = undefined;
                                        let value7 = closure_2_2.get(closure_1_0);
                                        if (null != value7) {
                                          let _clearTimeout2 = clearTimeout;
                                          clearTimeout(value7);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value8 = closure_2_3.get(closure_1_0);
                                        let num6;
                                        if (value8 != null) {
                                          num6 = value8.size;
                                        }
                                        if (num6 == null) {
                                          num6 = 0;
                                        }
                                        if (num6 <= 0) {
                                          let _Date2 = Date;
                                          closure_3 = Date.now() + num5;
                                          let _setTimeout = setTimeout;
                                          let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                        }
                                      } else {
                                        closure_2_6(closure_1_0);
                                      }
                                      obj3 = closure_2_0(closure_2_1[0]);
                                    }
                                  }, num3));
                                }
                              }
                            }
                            if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                              num5 = closure_1_2;
                              closure_0 = closure_1_0;
                              closure_1 = closure_1_1;
                              if (closure_1_2 === undefined) {
                                num5 = 30000;
                              }
                              closure_3 = undefined;
                              let value7 = closure_2_2.get(closure_1_0);
                              if (null != value7) {
                                let _clearTimeout2 = clearTimeout;
                                clearTimeout(value7);
                                closure_2_2.delete(closure_1_0);
                              }
                              let value8 = closure_2_3.get(closure_1_0);
                              let num6;
                              if (value8 != null) {
                                num6 = value8.size;
                              }
                              if (num6 == null) {
                                num6 = 0;
                              }
                              if (num6 <= 0) {
                                let _Date2 = Date;
                                closure_3 = Date.now() + num5;
                                let _setTimeout = setTimeout;
                                let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                                  closure_2_2.delete(closure_1_0);
                                  let value = closure_2_3.get(closure_1_0);
                                  let num;
                                  if (value != null) {
                                    num = value.size;
                                  }
                                  if (num == null) {
                                    num = 0;
                                  }
                                  if (num <= 0) {
                                    if (!closure_2_4.has(closure_1_0)) {
                                      let _Date = Date;
                                      if (Date.now() - closure_1_3 > 100) {
                                        closure_2_4.add(closure_1_0);
                                        let num3 = closure_1_2;
                                        num5 = undefined;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num3 = 30000;
                                        }
                                        num5 = num3;
                                        closure_3 = undefined;
                                        let value5 = closure_2_2.get(closure_1_0);
                                        if (null != value5) {
                                          let _clearTimeout = clearTimeout;
                                          clearTimeout(value5);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value6 = closure_2_3.get(closure_1_0);
                                        let num4;
                                        if (value6 != null) {
                                          num4 = value6.size;
                                        }
                                        if (num4 == null) {
                                          num4 = 0;
                                        }
                                        if (num4 <= 0) {
                                          let _Date3 = Date;
                                          closure_3 = Date.now() + num3;
                                          let _setTimeout2 = setTimeout;
                                          let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                        }
                                      }
                                    }
                                    if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                      num5 = closure_1_2;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num5 = 30000;
                                      }
                                      closure_3 = undefined;
                                      let value7 = closure_2_2.get(closure_1_0);
                                      if (null != value7) {
                                        let _clearTimeout2 = clearTimeout;
                                        clearTimeout(value7);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value8 = closure_2_3.get(closure_1_0);
                                      let num6;
                                      if (value8 != null) {
                                        num6 = value8.size;
                                      }
                                      if (num6 == null) {
                                        num6 = 0;
                                      }
                                      if (num6 <= 0) {
                                        let _Date2 = Date;
                                        closure_3 = Date.now() + num5;
                                        let _setTimeout = setTimeout;
                                        let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                      }
                                    } else {
                                      closure_2_6(closure_1_0);
                                    }
                                    obj3 = closure_2_0(closure_2_1[0]);
                                  }
                                }, num5));
                              }
                            } else {
                              closure_2_6(closure_1_0);
                            }
                            obj3 = closure_2_0(closure_2_1[0]);
                          }
                        }, num5));
                      }
                    } else {
                      closure_2_6(closure_1_0);
                    }
                    obj3 = closure_2_0(closure_2_1[0]);
                  }
                }, num3));
              }
            }
          }
          if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
            num5 = closure_1_2;
            closure_0 = closure_1_0;
            closure_1 = closure_1_1;
            if (closure_1_2 === undefined) {
              num5 = 30000;
            }
            closure_3 = undefined;
            let value7 = closure_2_2.get(closure_1_0);
            if (null != value7) {
              let _clearTimeout2 = clearTimeout;
              clearTimeout(value7);
              closure_2_2.delete(closure_1_0);
            }
            let value8 = closure_2_3.get(closure_1_0);
            let num6;
            if (value8 != null) {
              num6 = value8.size;
            }
            if (num6 == null) {
              num6 = 0;
            }
            if (num6 <= 0) {
              let _Date2 = Date;
              closure_3 = Date.now() + num5;
              let _setTimeout = setTimeout;
              let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                closure_2_2.delete(closure_1_0);
                let value = closure_2_3.get(closure_1_0);
                let num;
                if (value != null) {
                  num = value.size;
                }
                if (num == null) {
                  num = 0;
                }
                if (num <= 0) {
                  if (!closure_2_4.has(closure_1_0)) {
                    let _Date = Date;
                    if (Date.now() - closure_1_3 > 100) {
                      closure_2_4.add(closure_1_0);
                      let num3 = closure_1_2;
                      num5 = undefined;
                      closure_0 = closure_1_0;
                      closure_1 = closure_1_1;
                      if (closure_1_2 === undefined) {
                        num3 = 30000;
                      }
                      num5 = num3;
                      closure_3 = undefined;
                      let value5 = closure_2_2.get(closure_1_0);
                      if (null != value5) {
                        let _clearTimeout = clearTimeout;
                        clearTimeout(value5);
                        closure_2_2.delete(closure_1_0);
                      }
                      let value6 = closure_2_3.get(closure_1_0);
                      let num4;
                      if (value6 != null) {
                        num4 = value6.size;
                      }
                      if (num4 == null) {
                        num4 = 0;
                      }
                      if (num4 <= 0) {
                        let _Date3 = Date;
                        closure_3 = Date.now() + num3;
                        let _setTimeout2 = setTimeout;
                        let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                          closure_2_2.delete(closure_1_0);
                          let value = closure_2_3.get(closure_1_0);
                          let num;
                          if (value != null) {
                            num = value.size;
                          }
                          if (num == null) {
                            num = 0;
                          }
                          if (num <= 0) {
                            if (!closure_2_4.has(closure_1_0)) {
                              let _Date = Date;
                              if (Date.now() - closure_1_3 > 100) {
                                closure_2_4.add(closure_1_0);
                                let num3 = closure_1_2;
                                num5 = undefined;
                                closure_0 = closure_1_0;
                                closure_1 = closure_1_1;
                                if (closure_1_2 === undefined) {
                                  num3 = 30000;
                                }
                                num5 = num3;
                                closure_3 = undefined;
                                let value5 = closure_2_2.get(closure_1_0);
                                if (null != value5) {
                                  let _clearTimeout = clearTimeout;
                                  clearTimeout(value5);
                                  closure_2_2.delete(closure_1_0);
                                }
                                let value6 = closure_2_3.get(closure_1_0);
                                let num4;
                                if (value6 != null) {
                                  num4 = value6.size;
                                }
                                if (num4 == null) {
                                  num4 = 0;
                                }
                                if (num4 <= 0) {
                                  let _Date3 = Date;
                                  closure_3 = Date.now() + num3;
                                  let _setTimeout2 = setTimeout;
                                  let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                                    closure_2_2.delete(closure_1_0);
                                    let value = closure_2_3.get(closure_1_0);
                                    let num;
                                    if (value != null) {
                                      num = value.size;
                                    }
                                    if (num == null) {
                                      num = 0;
                                    }
                                    if (num <= 0) {
                                      if (!closure_2_4.has(closure_1_0)) {
                                        let _Date = Date;
                                        if (Date.now() - closure_1_3 > 100) {
                                          closure_2_4.add(closure_1_0);
                                          let num3 = closure_1_2;
                                          num5 = undefined;
                                          closure_0 = closure_1_0;
                                          closure_1 = closure_1_1;
                                          if (closure_1_2 === undefined) {
                                            num3 = 30000;
                                          }
                                          num5 = num3;
                                          closure_3 = undefined;
                                          let value5 = closure_2_2.get(closure_1_0);
                                          if (null != value5) {
                                            let _clearTimeout = clearTimeout;
                                            clearTimeout(value5);
                                            closure_2_2.delete(closure_1_0);
                                          }
                                          let value6 = closure_2_3.get(closure_1_0);
                                          let num4;
                                          if (value6 != null) {
                                            num4 = value6.size;
                                          }
                                          if (num4 == null) {
                                            num4 = 0;
                                          }
                                          if (num4 <= 0) {
                                            let _Date3 = Date;
                                            closure_3 = Date.now() + num3;
                                            let _setTimeout2 = setTimeout;
                                            let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                          }
                                        }
                                      }
                                      if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                        num5 = closure_1_2;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num5 = 30000;
                                        }
                                        closure_3 = undefined;
                                        let value7 = closure_2_2.get(closure_1_0);
                                        if (null != value7) {
                                          let _clearTimeout2 = clearTimeout;
                                          clearTimeout(value7);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value8 = closure_2_3.get(closure_1_0);
                                        let num6;
                                        if (value8 != null) {
                                          num6 = value8.size;
                                        }
                                        if (num6 == null) {
                                          num6 = 0;
                                        }
                                        if (num6 <= 0) {
                                          let _Date2 = Date;
                                          closure_3 = Date.now() + num5;
                                          let _setTimeout = setTimeout;
                                          let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                        }
                                      } else {
                                        closure_2_6(closure_1_0);
                                      }
                                      obj3 = closure_2_0(closure_2_1[0]);
                                    }
                                  }, num3));
                                }
                              }
                            }
                            if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                              num5 = closure_1_2;
                              closure_0 = closure_1_0;
                              closure_1 = closure_1_1;
                              if (closure_1_2 === undefined) {
                                num5 = 30000;
                              }
                              closure_3 = undefined;
                              let value7 = closure_2_2.get(closure_1_0);
                              if (null != value7) {
                                let _clearTimeout2 = clearTimeout;
                                clearTimeout(value7);
                                closure_2_2.delete(closure_1_0);
                              }
                              let value8 = closure_2_3.get(closure_1_0);
                              let num6;
                              if (value8 != null) {
                                num6 = value8.size;
                              }
                              if (num6 == null) {
                                num6 = 0;
                              }
                              if (num6 <= 0) {
                                let _Date2 = Date;
                                closure_3 = Date.now() + num5;
                                let _setTimeout = setTimeout;
                                let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                                  closure_2_2.delete(closure_1_0);
                                  let value = closure_2_3.get(closure_1_0);
                                  let num;
                                  if (value != null) {
                                    num = value.size;
                                  }
                                  if (num == null) {
                                    num = 0;
                                  }
                                  if (num <= 0) {
                                    if (!closure_2_4.has(closure_1_0)) {
                                      let _Date = Date;
                                      if (Date.now() - closure_1_3 > 100) {
                                        closure_2_4.add(closure_1_0);
                                        let num3 = closure_1_2;
                                        num5 = undefined;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num3 = 30000;
                                        }
                                        num5 = num3;
                                        closure_3 = undefined;
                                        let value5 = closure_2_2.get(closure_1_0);
                                        if (null != value5) {
                                          let _clearTimeout = clearTimeout;
                                          clearTimeout(value5);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value6 = closure_2_3.get(closure_1_0);
                                        let num4;
                                        if (value6 != null) {
                                          num4 = value6.size;
                                        }
                                        if (num4 == null) {
                                          num4 = 0;
                                        }
                                        if (num4 <= 0) {
                                          let _Date3 = Date;
                                          closure_3 = Date.now() + num3;
                                          let _setTimeout2 = setTimeout;
                                          let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                        }
                                      }
                                    }
                                    if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                      num5 = closure_1_2;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num5 = 30000;
                                      }
                                      closure_3 = undefined;
                                      let value7 = closure_2_2.get(closure_1_0);
                                      if (null != value7) {
                                        let _clearTimeout2 = clearTimeout;
                                        clearTimeout(value7);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value8 = closure_2_3.get(closure_1_0);
                                      let num6;
                                      if (value8 != null) {
                                        num6 = value8.size;
                                      }
                                      if (num6 == null) {
                                        num6 = 0;
                                      }
                                      if (num6 <= 0) {
                                        let _Date2 = Date;
                                        closure_3 = Date.now() + num5;
                                        let _setTimeout = setTimeout;
                                        let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                      }
                                    } else {
                                      closure_2_6(closure_1_0);
                                    }
                                    obj3 = closure_2_0(closure_2_1[0]);
                                  }
                                }, num5));
                              }
                            } else {
                              closure_2_6(closure_1_0);
                            }
                            obj3 = closure_2_0(closure_2_1[0]);
                          }
                        }, num3));
                      }
                    }
                  }
                  if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                    num5 = closure_1_2;
                    closure_0 = closure_1_0;
                    closure_1 = closure_1_1;
                    if (closure_1_2 === undefined) {
                      num5 = 30000;
                    }
                    closure_3 = undefined;
                    let value7 = closure_2_2.get(closure_1_0);
                    if (null != value7) {
                      let _clearTimeout2 = clearTimeout;
                      clearTimeout(value7);
                      closure_2_2.delete(closure_1_0);
                    }
                    let value8 = closure_2_3.get(closure_1_0);
                    let num6;
                    if (value8 != null) {
                      num6 = value8.size;
                    }
                    if (num6 == null) {
                      num6 = 0;
                    }
                    if (num6 <= 0) {
                      let _Date2 = Date;
                      closure_3 = Date.now() + num5;
                      let _setTimeout = setTimeout;
                      let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                        closure_2_2.delete(closure_1_0);
                        let value = closure_2_3.get(closure_1_0);
                        let num;
                        if (value != null) {
                          num = value.size;
                        }
                        if (num == null) {
                          num = 0;
                        }
                        if (num <= 0) {
                          if (!closure_2_4.has(closure_1_0)) {
                            let _Date = Date;
                            if (Date.now() - closure_1_3 > 100) {
                              closure_2_4.add(closure_1_0);
                              let num3 = closure_1_2;
                              num5 = undefined;
                              closure_0 = closure_1_0;
                              closure_1 = closure_1_1;
                              if (closure_1_2 === undefined) {
                                num3 = 30000;
                              }
                              num5 = num3;
                              closure_3 = undefined;
                              let value5 = closure_2_2.get(closure_1_0);
                              if (null != value5) {
                                let _clearTimeout = clearTimeout;
                                clearTimeout(value5);
                                closure_2_2.delete(closure_1_0);
                              }
                              let value6 = closure_2_3.get(closure_1_0);
                              let num4;
                              if (value6 != null) {
                                num4 = value6.size;
                              }
                              if (num4 == null) {
                                num4 = 0;
                              }
                              if (num4 <= 0) {
                                let _Date3 = Date;
                                closure_3 = Date.now() + num3;
                                let _setTimeout2 = setTimeout;
                                let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                                  closure_2_2.delete(closure_1_0);
                                  let value = closure_2_3.get(closure_1_0);
                                  let num;
                                  if (value != null) {
                                    num = value.size;
                                  }
                                  if (num == null) {
                                    num = 0;
                                  }
                                  if (num <= 0) {
                                    if (!closure_2_4.has(closure_1_0)) {
                                      let _Date = Date;
                                      if (Date.now() - closure_1_3 > 100) {
                                        closure_2_4.add(closure_1_0);
                                        let num3 = closure_1_2;
                                        num5 = undefined;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num3 = 30000;
                                        }
                                        num5 = num3;
                                        closure_3 = undefined;
                                        let value5 = closure_2_2.get(closure_1_0);
                                        if (null != value5) {
                                          let _clearTimeout = clearTimeout;
                                          clearTimeout(value5);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value6 = closure_2_3.get(closure_1_0);
                                        let num4;
                                        if (value6 != null) {
                                          num4 = value6.size;
                                        }
                                        if (num4 == null) {
                                          num4 = 0;
                                        }
                                        if (num4 <= 0) {
                                          let _Date3 = Date;
                                          closure_3 = Date.now() + num3;
                                          let _setTimeout2 = setTimeout;
                                          let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                        }
                                      }
                                    }
                                    if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                      num5 = closure_1_2;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num5 = 30000;
                                      }
                                      closure_3 = undefined;
                                      let value7 = closure_2_2.get(closure_1_0);
                                      if (null != value7) {
                                        let _clearTimeout2 = clearTimeout;
                                        clearTimeout(value7);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value8 = closure_2_3.get(closure_1_0);
                                      let num6;
                                      if (value8 != null) {
                                        num6 = value8.size;
                                      }
                                      if (num6 == null) {
                                        num6 = 0;
                                      }
                                      if (num6 <= 0) {
                                        let _Date2 = Date;
                                        closure_3 = Date.now() + num5;
                                        let _setTimeout = setTimeout;
                                        let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                      }
                                    } else {
                                      closure_2_6(closure_1_0);
                                    }
                                    obj3 = closure_2_0(closure_2_1[0]);
                                  }
                                }, num3));
                              }
                            }
                          }
                          if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                            num5 = closure_1_2;
                            closure_0 = closure_1_0;
                            closure_1 = closure_1_1;
                            if (closure_1_2 === undefined) {
                              num5 = 30000;
                            }
                            closure_3 = undefined;
                            let value7 = closure_2_2.get(closure_1_0);
                            if (null != value7) {
                              let _clearTimeout2 = clearTimeout;
                              clearTimeout(value7);
                              closure_2_2.delete(closure_1_0);
                            }
                            let value8 = closure_2_3.get(closure_1_0);
                            let num6;
                            if (value8 != null) {
                              num6 = value8.size;
                            }
                            if (num6 == null) {
                              num6 = 0;
                            }
                            if (num6 <= 0) {
                              let _Date2 = Date;
                              closure_3 = Date.now() + num5;
                              let _setTimeout = setTimeout;
                              let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                                closure_2_2.delete(closure_1_0);
                                let value = closure_2_3.get(closure_1_0);
                                let num;
                                if (value != null) {
                                  num = value.size;
                                }
                                if (num == null) {
                                  num = 0;
                                }
                                if (num <= 0) {
                                  if (!closure_2_4.has(closure_1_0)) {
                                    let _Date = Date;
                                    if (Date.now() - closure_1_3 > 100) {
                                      closure_2_4.add(closure_1_0);
                                      let num3 = closure_1_2;
                                      num5 = undefined;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num3 = 30000;
                                      }
                                      num5 = num3;
                                      closure_3 = undefined;
                                      let value5 = closure_2_2.get(closure_1_0);
                                      if (null != value5) {
                                        let _clearTimeout = clearTimeout;
                                        clearTimeout(value5);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value6 = closure_2_3.get(closure_1_0);
                                      let num4;
                                      if (value6 != null) {
                                        num4 = value6.size;
                                      }
                                      if (num4 == null) {
                                        num4 = 0;
                                      }
                                      if (num4 <= 0) {
                                        let _Date3 = Date;
                                        closure_3 = Date.now() + num3;
                                        let _setTimeout2 = setTimeout;
                                        let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                      }
                                    }
                                  }
                                  if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                    num5 = closure_1_2;
                                    closure_0 = closure_1_0;
                                    closure_1 = closure_1_1;
                                    if (closure_1_2 === undefined) {
                                      num5 = 30000;
                                    }
                                    closure_3 = undefined;
                                    let value7 = closure_2_2.get(closure_1_0);
                                    if (null != value7) {
                                      let _clearTimeout2 = clearTimeout;
                                      clearTimeout(value7);
                                      closure_2_2.delete(closure_1_0);
                                    }
                                    let value8 = closure_2_3.get(closure_1_0);
                                    let num6;
                                    if (value8 != null) {
                                      num6 = value8.size;
                                    }
                                    if (num6 == null) {
                                      num6 = 0;
                                    }
                                    if (num6 <= 0) {
                                      let _Date2 = Date;
                                      closure_3 = Date.now() + num5;
                                      let _setTimeout = setTimeout;
                                      let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                    }
                                  } else {
                                    closure_2_6(closure_1_0);
                                  }
                                  obj3 = closure_2_0(closure_2_1[0]);
                                }
                              }, num5));
                            }
                          } else {
                            closure_2_6(closure_1_0);
                          }
                          obj3 = closure_2_0(closure_2_1[0]);
                        }
                      }, num5));
                    }
                  } else {
                    closure_2_6(closure_1_0);
                  }
                  obj3 = closure_2_0(closure_2_1[0]);
                }
              }, num5));
            }
          } else {
            closure_2_6(closure_1_0);
          }
          obj3 = closure_2_0(closure_2_1[0]);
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
  map1 = undefined;
  value = num.get(arg0);
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value);
    obj.delete(arg0);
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
    const _Date = Date;
    map1 = Date.now() + num;
    const _setTimeout = setTimeout;
    const result = obj.set(arg0, setTimeout(() => {
      closure_2_2.delete(closure_1_0);
      let value = closure_2_3.get(closure_1_0);
      let num;
      if (value != null) {
        num = value.size;
      }
      if (num == null) {
        num = 0;
      }
      if (num <= 0) {
        if (!closure_2_4.has(closure_1_0)) {
          let _Date = Date;
          if (Date.now() - closure_1_3 > 100) {
            closure_2_4.add(closure_1_0);
            let num3 = closure_1_2;
            num5 = undefined;
            closure_0 = closure_1_0;
            closure_1 = closure_1_1;
            if (closure_1_2 === undefined) {
              num3 = 30000;
            }
            num5 = num3;
            closure_3 = undefined;
            let value5 = closure_2_2.get(closure_1_0);
            if (null != value5) {
              let _clearTimeout = clearTimeout;
              clearTimeout(value5);
              closure_2_2.delete(closure_1_0);
            }
            let value6 = closure_2_3.get(closure_1_0);
            let num4;
            if (value6 != null) {
              num4 = value6.size;
            }
            if (num4 == null) {
              num4 = 0;
            }
            if (num4 <= 0) {
              let _Date3 = Date;
              closure_3 = Date.now() + num3;
              let _setTimeout2 = setTimeout;
              let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                closure_2_2.delete(closure_1_0);
                let value = closure_2_3.get(closure_1_0);
                let num;
                if (value != null) {
                  num = value.size;
                }
                if (num == null) {
                  num = 0;
                }
                if (num <= 0) {
                  if (!closure_2_4.has(closure_1_0)) {
                    let _Date = Date;
                    if (Date.now() - closure_1_3 > 100) {
                      closure_2_4.add(closure_1_0);
                      let num3 = closure_1_2;
                      num5 = undefined;
                      closure_0 = closure_1_0;
                      closure_1 = closure_1_1;
                      if (closure_1_2 === undefined) {
                        num3 = 30000;
                      }
                      num5 = num3;
                      closure_3 = undefined;
                      let value5 = closure_2_2.get(closure_1_0);
                      if (null != value5) {
                        let _clearTimeout = clearTimeout;
                        clearTimeout(value5);
                        closure_2_2.delete(closure_1_0);
                      }
                      let value6 = closure_2_3.get(closure_1_0);
                      let num4;
                      if (value6 != null) {
                        num4 = value6.size;
                      }
                      if (num4 == null) {
                        num4 = 0;
                      }
                      if (num4 <= 0) {
                        let _Date3 = Date;
                        closure_3 = Date.now() + num3;
                        let _setTimeout2 = setTimeout;
                        let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                          closure_2_2.delete(closure_1_0);
                          let value = closure_2_3.get(closure_1_0);
                          let num;
                          if (value != null) {
                            num = value.size;
                          }
                          if (num == null) {
                            num = 0;
                          }
                          if (num <= 0) {
                            if (!closure_2_4.has(closure_1_0)) {
                              let _Date = Date;
                              if (Date.now() - closure_1_3 > 100) {
                                closure_2_4.add(closure_1_0);
                                let num3 = closure_1_2;
                                num5 = undefined;
                                closure_0 = closure_1_0;
                                closure_1 = closure_1_1;
                                if (closure_1_2 === undefined) {
                                  num3 = 30000;
                                }
                                num5 = num3;
                                closure_3 = undefined;
                                let value5 = closure_2_2.get(closure_1_0);
                                if (null != value5) {
                                  let _clearTimeout = clearTimeout;
                                  clearTimeout(value5);
                                  closure_2_2.delete(closure_1_0);
                                }
                                let value6 = closure_2_3.get(closure_1_0);
                                let num4;
                                if (value6 != null) {
                                  num4 = value6.size;
                                }
                                if (num4 == null) {
                                  num4 = 0;
                                }
                                if (num4 <= 0) {
                                  let _Date3 = Date;
                                  closure_3 = Date.now() + num3;
                                  let _setTimeout2 = setTimeout;
                                  let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                                    closure_2_2.delete(closure_1_0);
                                    let value = closure_2_3.get(closure_1_0);
                                    let num;
                                    if (value != null) {
                                      num = value.size;
                                    }
                                    if (num == null) {
                                      num = 0;
                                    }
                                    if (num <= 0) {
                                      if (!closure_2_4.has(closure_1_0)) {
                                        let _Date = Date;
                                        if (Date.now() - closure_1_3 > 100) {
                                          closure_2_4.add(closure_1_0);
                                          let num3 = closure_1_2;
                                          num5 = undefined;
                                          closure_0 = closure_1_0;
                                          closure_1 = closure_1_1;
                                          if (closure_1_2 === undefined) {
                                            num3 = 30000;
                                          }
                                          num5 = num3;
                                          closure_3 = undefined;
                                          let value5 = closure_2_2.get(closure_1_0);
                                          if (null != value5) {
                                            let _clearTimeout = clearTimeout;
                                            clearTimeout(value5);
                                            closure_2_2.delete(closure_1_0);
                                          }
                                          let value6 = closure_2_3.get(closure_1_0);
                                          let num4;
                                          if (value6 != null) {
                                            num4 = value6.size;
                                          }
                                          if (num4 == null) {
                                            num4 = 0;
                                          }
                                          if (num4 <= 0) {
                                            let _Date3 = Date;
                                            closure_3 = Date.now() + num3;
                                            let _setTimeout2 = setTimeout;
                                            let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                          }
                                        }
                                      }
                                      if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                        num5 = closure_1_2;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num5 = 30000;
                                        }
                                        closure_3 = undefined;
                                        let value7 = closure_2_2.get(closure_1_0);
                                        if (null != value7) {
                                          let _clearTimeout2 = clearTimeout;
                                          clearTimeout(value7);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value8 = closure_2_3.get(closure_1_0);
                                        let num6;
                                        if (value8 != null) {
                                          num6 = value8.size;
                                        }
                                        if (num6 == null) {
                                          num6 = 0;
                                        }
                                        if (num6 <= 0) {
                                          let _Date2 = Date;
                                          closure_3 = Date.now() + num5;
                                          let _setTimeout = setTimeout;
                                          let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                        }
                                      } else {
                                        closure_2_6(closure_1_0);
                                      }
                                      obj3 = closure_2_0(closure_2_1[0]);
                                    }
                                  }, num3));
                                }
                              }
                            }
                            if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                              num5 = closure_1_2;
                              closure_0 = closure_1_0;
                              closure_1 = closure_1_1;
                              if (closure_1_2 === undefined) {
                                num5 = 30000;
                              }
                              closure_3 = undefined;
                              let value7 = closure_2_2.get(closure_1_0);
                              if (null != value7) {
                                let _clearTimeout2 = clearTimeout;
                                clearTimeout(value7);
                                closure_2_2.delete(closure_1_0);
                              }
                              let value8 = closure_2_3.get(closure_1_0);
                              let num6;
                              if (value8 != null) {
                                num6 = value8.size;
                              }
                              if (num6 == null) {
                                num6 = 0;
                              }
                              if (num6 <= 0) {
                                let _Date2 = Date;
                                closure_3 = Date.now() + num5;
                                let _setTimeout = setTimeout;
                                let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                                  closure_2_2.delete(closure_1_0);
                                  let value = closure_2_3.get(closure_1_0);
                                  let num;
                                  if (value != null) {
                                    num = value.size;
                                  }
                                  if (num == null) {
                                    num = 0;
                                  }
                                  if (num <= 0) {
                                    if (!closure_2_4.has(closure_1_0)) {
                                      let _Date = Date;
                                      if (Date.now() - closure_1_3 > 100) {
                                        closure_2_4.add(closure_1_0);
                                        let num3 = closure_1_2;
                                        num5 = undefined;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num3 = 30000;
                                        }
                                        num5 = num3;
                                        closure_3 = undefined;
                                        let value5 = closure_2_2.get(closure_1_0);
                                        if (null != value5) {
                                          let _clearTimeout = clearTimeout;
                                          clearTimeout(value5);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value6 = closure_2_3.get(closure_1_0);
                                        let num4;
                                        if (value6 != null) {
                                          num4 = value6.size;
                                        }
                                        if (num4 == null) {
                                          num4 = 0;
                                        }
                                        if (num4 <= 0) {
                                          let _Date3 = Date;
                                          closure_3 = Date.now() + num3;
                                          let _setTimeout2 = setTimeout;
                                          let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                        }
                                      }
                                    }
                                    if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                      num5 = closure_1_2;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num5 = 30000;
                                      }
                                      closure_3 = undefined;
                                      let value7 = closure_2_2.get(closure_1_0);
                                      if (null != value7) {
                                        let _clearTimeout2 = clearTimeout;
                                        clearTimeout(value7);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value8 = closure_2_3.get(closure_1_0);
                                      let num6;
                                      if (value8 != null) {
                                        num6 = value8.size;
                                      }
                                      if (num6 == null) {
                                        num6 = 0;
                                      }
                                      if (num6 <= 0) {
                                        let _Date2 = Date;
                                        closure_3 = Date.now() + num5;
                                        let _setTimeout = setTimeout;
                                        let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                      }
                                    } else {
                                      closure_2_6(closure_1_0);
                                    }
                                    obj3 = closure_2_0(closure_2_1[0]);
                                  }
                                }, num5));
                              }
                            } else {
                              closure_2_6(closure_1_0);
                            }
                            obj3 = closure_2_0(closure_2_1[0]);
                          }
                        }, num3));
                      }
                    }
                  }
                  if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                    num5 = closure_1_2;
                    closure_0 = closure_1_0;
                    closure_1 = closure_1_1;
                    if (closure_1_2 === undefined) {
                      num5 = 30000;
                    }
                    closure_3 = undefined;
                    let value7 = closure_2_2.get(closure_1_0);
                    if (null != value7) {
                      let _clearTimeout2 = clearTimeout;
                      clearTimeout(value7);
                      closure_2_2.delete(closure_1_0);
                    }
                    let value8 = closure_2_3.get(closure_1_0);
                    let num6;
                    if (value8 != null) {
                      num6 = value8.size;
                    }
                    if (num6 == null) {
                      num6 = 0;
                    }
                    if (num6 <= 0) {
                      let _Date2 = Date;
                      closure_3 = Date.now() + num5;
                      let _setTimeout = setTimeout;
                      let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                        closure_2_2.delete(closure_1_0);
                        let value = closure_2_3.get(closure_1_0);
                        let num;
                        if (value != null) {
                          num = value.size;
                        }
                        if (num == null) {
                          num = 0;
                        }
                        if (num <= 0) {
                          if (!closure_2_4.has(closure_1_0)) {
                            let _Date = Date;
                            if (Date.now() - closure_1_3 > 100) {
                              closure_2_4.add(closure_1_0);
                              let num3 = closure_1_2;
                              num5 = undefined;
                              closure_0 = closure_1_0;
                              closure_1 = closure_1_1;
                              if (closure_1_2 === undefined) {
                                num3 = 30000;
                              }
                              num5 = num3;
                              closure_3 = undefined;
                              let value5 = closure_2_2.get(closure_1_0);
                              if (null != value5) {
                                let _clearTimeout = clearTimeout;
                                clearTimeout(value5);
                                closure_2_2.delete(closure_1_0);
                              }
                              let value6 = closure_2_3.get(closure_1_0);
                              let num4;
                              if (value6 != null) {
                                num4 = value6.size;
                              }
                              if (num4 == null) {
                                num4 = 0;
                              }
                              if (num4 <= 0) {
                                let _Date3 = Date;
                                closure_3 = Date.now() + num3;
                                let _setTimeout2 = setTimeout;
                                let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                                  closure_2_2.delete(closure_1_0);
                                  let value = closure_2_3.get(closure_1_0);
                                  let num;
                                  if (value != null) {
                                    num = value.size;
                                  }
                                  if (num == null) {
                                    num = 0;
                                  }
                                  if (num <= 0) {
                                    if (!closure_2_4.has(closure_1_0)) {
                                      let _Date = Date;
                                      if (Date.now() - closure_1_3 > 100) {
                                        closure_2_4.add(closure_1_0);
                                        let num3 = closure_1_2;
                                        num5 = undefined;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num3 = 30000;
                                        }
                                        num5 = num3;
                                        closure_3 = undefined;
                                        let value5 = closure_2_2.get(closure_1_0);
                                        if (null != value5) {
                                          let _clearTimeout = clearTimeout;
                                          clearTimeout(value5);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value6 = closure_2_3.get(closure_1_0);
                                        let num4;
                                        if (value6 != null) {
                                          num4 = value6.size;
                                        }
                                        if (num4 == null) {
                                          num4 = 0;
                                        }
                                        if (num4 <= 0) {
                                          let _Date3 = Date;
                                          closure_3 = Date.now() + num3;
                                          let _setTimeout2 = setTimeout;
                                          let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                        }
                                      }
                                    }
                                    if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                      num5 = closure_1_2;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num5 = 30000;
                                      }
                                      closure_3 = undefined;
                                      let value7 = closure_2_2.get(closure_1_0);
                                      if (null != value7) {
                                        let _clearTimeout2 = clearTimeout;
                                        clearTimeout(value7);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value8 = closure_2_3.get(closure_1_0);
                                      let num6;
                                      if (value8 != null) {
                                        num6 = value8.size;
                                      }
                                      if (num6 == null) {
                                        num6 = 0;
                                      }
                                      if (num6 <= 0) {
                                        let _Date2 = Date;
                                        closure_3 = Date.now() + num5;
                                        let _setTimeout = setTimeout;
                                        let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                      }
                                    } else {
                                      closure_2_6(closure_1_0);
                                    }
                                    obj3 = closure_2_0(closure_2_1[0]);
                                  }
                                }, num3));
                              }
                            }
                          }
                          if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                            num5 = closure_1_2;
                            closure_0 = closure_1_0;
                            closure_1 = closure_1_1;
                            if (closure_1_2 === undefined) {
                              num5 = 30000;
                            }
                            closure_3 = undefined;
                            let value7 = closure_2_2.get(closure_1_0);
                            if (null != value7) {
                              let _clearTimeout2 = clearTimeout;
                              clearTimeout(value7);
                              closure_2_2.delete(closure_1_0);
                            }
                            let value8 = closure_2_3.get(closure_1_0);
                            let num6;
                            if (value8 != null) {
                              num6 = value8.size;
                            }
                            if (num6 == null) {
                              num6 = 0;
                            }
                            if (num6 <= 0) {
                              let _Date2 = Date;
                              closure_3 = Date.now() + num5;
                              let _setTimeout = setTimeout;
                              let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                                closure_2_2.delete(closure_1_0);
                                let value = closure_2_3.get(closure_1_0);
                                let num;
                                if (value != null) {
                                  num = value.size;
                                }
                                if (num == null) {
                                  num = 0;
                                }
                                if (num <= 0) {
                                  if (!closure_2_4.has(closure_1_0)) {
                                    let _Date = Date;
                                    if (Date.now() - closure_1_3 > 100) {
                                      closure_2_4.add(closure_1_0);
                                      let num3 = closure_1_2;
                                      num5 = undefined;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num3 = 30000;
                                      }
                                      num5 = num3;
                                      closure_3 = undefined;
                                      let value5 = closure_2_2.get(closure_1_0);
                                      if (null != value5) {
                                        let _clearTimeout = clearTimeout;
                                        clearTimeout(value5);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value6 = closure_2_3.get(closure_1_0);
                                      let num4;
                                      if (value6 != null) {
                                        num4 = value6.size;
                                      }
                                      if (num4 == null) {
                                        num4 = 0;
                                      }
                                      if (num4 <= 0) {
                                        let _Date3 = Date;
                                        closure_3 = Date.now() + num3;
                                        let _setTimeout2 = setTimeout;
                                        let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                      }
                                    }
                                  }
                                  if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                    num5 = closure_1_2;
                                    closure_0 = closure_1_0;
                                    closure_1 = closure_1_1;
                                    if (closure_1_2 === undefined) {
                                      num5 = 30000;
                                    }
                                    closure_3 = undefined;
                                    let value7 = closure_2_2.get(closure_1_0);
                                    if (null != value7) {
                                      let _clearTimeout2 = clearTimeout;
                                      clearTimeout(value7);
                                      closure_2_2.delete(closure_1_0);
                                    }
                                    let value8 = closure_2_3.get(closure_1_0);
                                    let num6;
                                    if (value8 != null) {
                                      num6 = value8.size;
                                    }
                                    if (num6 == null) {
                                      num6 = 0;
                                    }
                                    if (num6 <= 0) {
                                      let _Date2 = Date;
                                      closure_3 = Date.now() + num5;
                                      let _setTimeout = setTimeout;
                                      let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                    }
                                  } else {
                                    closure_2_6(closure_1_0);
                                  }
                                  obj3 = closure_2_0(closure_2_1[0]);
                                }
                              }, num5));
                            }
                          } else {
                            closure_2_6(closure_1_0);
                          }
                          obj3 = closure_2_0(closure_2_1[0]);
                        }
                      }, num5));
                    }
                  } else {
                    closure_2_6(closure_1_0);
                  }
                  obj3 = closure_2_0(closure_2_1[0]);
                }
              }, num3));
            }
          }
        }
        if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
          num5 = closure_1_2;
          closure_0 = closure_1_0;
          closure_1 = closure_1_1;
          if (closure_1_2 === undefined) {
            num5 = 30000;
          }
          closure_3 = undefined;
          let value7 = closure_2_2.get(closure_1_0);
          if (null != value7) {
            let _clearTimeout2 = clearTimeout;
            clearTimeout(value7);
            closure_2_2.delete(closure_1_0);
          }
          let value8 = closure_2_3.get(closure_1_0);
          let num6;
          if (value8 != null) {
            num6 = value8.size;
          }
          if (num6 == null) {
            num6 = 0;
          }
          if (num6 <= 0) {
            let _Date2 = Date;
            closure_3 = Date.now() + num5;
            let _setTimeout = setTimeout;
            let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
              closure_2_2.delete(closure_1_0);
              let value = closure_2_3.get(closure_1_0);
              let num;
              if (value != null) {
                num = value.size;
              }
              if (num == null) {
                num = 0;
              }
              if (num <= 0) {
                if (!closure_2_4.has(closure_1_0)) {
                  let _Date = Date;
                  if (Date.now() - closure_1_3 > 100) {
                    closure_2_4.add(closure_1_0);
                    let num3 = closure_1_2;
                    num5 = undefined;
                    closure_0 = closure_1_0;
                    closure_1 = closure_1_1;
                    if (closure_1_2 === undefined) {
                      num3 = 30000;
                    }
                    num5 = num3;
                    closure_3 = undefined;
                    let value5 = closure_2_2.get(closure_1_0);
                    if (null != value5) {
                      let _clearTimeout = clearTimeout;
                      clearTimeout(value5);
                      closure_2_2.delete(closure_1_0);
                    }
                    let value6 = closure_2_3.get(closure_1_0);
                    let num4;
                    if (value6 != null) {
                      num4 = value6.size;
                    }
                    if (num4 == null) {
                      num4 = 0;
                    }
                    if (num4 <= 0) {
                      let _Date3 = Date;
                      closure_3 = Date.now() + num3;
                      let _setTimeout2 = setTimeout;
                      let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                        closure_2_2.delete(closure_1_0);
                        let value = closure_2_3.get(closure_1_0);
                        let num;
                        if (value != null) {
                          num = value.size;
                        }
                        if (num == null) {
                          num = 0;
                        }
                        if (num <= 0) {
                          if (!closure_2_4.has(closure_1_0)) {
                            let _Date = Date;
                            if (Date.now() - closure_1_3 > 100) {
                              closure_2_4.add(closure_1_0);
                              let num3 = closure_1_2;
                              num5 = undefined;
                              closure_0 = closure_1_0;
                              closure_1 = closure_1_1;
                              if (closure_1_2 === undefined) {
                                num3 = 30000;
                              }
                              num5 = num3;
                              closure_3 = undefined;
                              let value5 = closure_2_2.get(closure_1_0);
                              if (null != value5) {
                                let _clearTimeout = clearTimeout;
                                clearTimeout(value5);
                                closure_2_2.delete(closure_1_0);
                              }
                              let value6 = closure_2_3.get(closure_1_0);
                              let num4;
                              if (value6 != null) {
                                num4 = value6.size;
                              }
                              if (num4 == null) {
                                num4 = 0;
                              }
                              if (num4 <= 0) {
                                let _Date3 = Date;
                                closure_3 = Date.now() + num3;
                                let _setTimeout2 = setTimeout;
                                let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                                  closure_2_2.delete(closure_1_0);
                                  let value = closure_2_3.get(closure_1_0);
                                  let num;
                                  if (value != null) {
                                    num = value.size;
                                  }
                                  if (num == null) {
                                    num = 0;
                                  }
                                  if (num <= 0) {
                                    if (!closure_2_4.has(closure_1_0)) {
                                      let _Date = Date;
                                      if (Date.now() - closure_1_3 > 100) {
                                        closure_2_4.add(closure_1_0);
                                        let num3 = closure_1_2;
                                        num5 = undefined;
                                        closure_0 = closure_1_0;
                                        closure_1 = closure_1_1;
                                        if (closure_1_2 === undefined) {
                                          num3 = 30000;
                                        }
                                        num5 = num3;
                                        closure_3 = undefined;
                                        let value5 = closure_2_2.get(closure_1_0);
                                        if (null != value5) {
                                          let _clearTimeout = clearTimeout;
                                          clearTimeout(value5);
                                          closure_2_2.delete(closure_1_0);
                                        }
                                        let value6 = closure_2_3.get(closure_1_0);
                                        let num4;
                                        if (value6 != null) {
                                          num4 = value6.size;
                                        }
                                        if (num4 == null) {
                                          num4 = 0;
                                        }
                                        if (num4 <= 0) {
                                          let _Date3 = Date;
                                          closure_3 = Date.now() + num3;
                                          let _setTimeout2 = setTimeout;
                                          let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                        }
                                      }
                                    }
                                    if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                      num5 = closure_1_2;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num5 = 30000;
                                      }
                                      closure_3 = undefined;
                                      let value7 = closure_2_2.get(closure_1_0);
                                      if (null != value7) {
                                        let _clearTimeout2 = clearTimeout;
                                        clearTimeout(value7);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value8 = closure_2_3.get(closure_1_0);
                                      let num6;
                                      if (value8 != null) {
                                        num6 = value8.size;
                                      }
                                      if (num6 == null) {
                                        num6 = 0;
                                      }
                                      if (num6 <= 0) {
                                        let _Date2 = Date;
                                        closure_3 = Date.now() + num5;
                                        let _setTimeout = setTimeout;
                                        let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                      }
                                    } else {
                                      closure_2_6(closure_1_0);
                                    }
                                    obj3 = closure_2_0(closure_2_1[0]);
                                  }
                                }, num3));
                              }
                            }
                          }
                          if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                            num5 = closure_1_2;
                            closure_0 = closure_1_0;
                            closure_1 = closure_1_1;
                            if (closure_1_2 === undefined) {
                              num5 = 30000;
                            }
                            closure_3 = undefined;
                            let value7 = closure_2_2.get(closure_1_0);
                            if (null != value7) {
                              let _clearTimeout2 = clearTimeout;
                              clearTimeout(value7);
                              closure_2_2.delete(closure_1_0);
                            }
                            let value8 = closure_2_3.get(closure_1_0);
                            let num6;
                            if (value8 != null) {
                              num6 = value8.size;
                            }
                            if (num6 == null) {
                              num6 = 0;
                            }
                            if (num6 <= 0) {
                              let _Date2 = Date;
                              closure_3 = Date.now() + num5;
                              let _setTimeout = setTimeout;
                              let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                                closure_2_2.delete(closure_1_0);
                                let value = closure_2_3.get(closure_1_0);
                                let num;
                                if (value != null) {
                                  num = value.size;
                                }
                                if (num == null) {
                                  num = 0;
                                }
                                if (num <= 0) {
                                  if (!closure_2_4.has(closure_1_0)) {
                                    let _Date = Date;
                                    if (Date.now() - closure_1_3 > 100) {
                                      closure_2_4.add(closure_1_0);
                                      let num3 = closure_1_2;
                                      num5 = undefined;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num3 = 30000;
                                      }
                                      num5 = num3;
                                      closure_3 = undefined;
                                      let value5 = closure_2_2.get(closure_1_0);
                                      if (null != value5) {
                                        let _clearTimeout = clearTimeout;
                                        clearTimeout(value5);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value6 = closure_2_3.get(closure_1_0);
                                      let num4;
                                      if (value6 != null) {
                                        num4 = value6.size;
                                      }
                                      if (num4 == null) {
                                        num4 = 0;
                                      }
                                      if (num4 <= 0) {
                                        let _Date3 = Date;
                                        closure_3 = Date.now() + num3;
                                        let _setTimeout2 = setTimeout;
                                        let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                      }
                                    }
                                  }
                                  if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                    num5 = closure_1_2;
                                    closure_0 = closure_1_0;
                                    closure_1 = closure_1_1;
                                    if (closure_1_2 === undefined) {
                                      num5 = 30000;
                                    }
                                    closure_3 = undefined;
                                    let value7 = closure_2_2.get(closure_1_0);
                                    if (null != value7) {
                                      let _clearTimeout2 = clearTimeout;
                                      clearTimeout(value7);
                                      closure_2_2.delete(closure_1_0);
                                    }
                                    let value8 = closure_2_3.get(closure_1_0);
                                    let num6;
                                    if (value8 != null) {
                                      num6 = value8.size;
                                    }
                                    if (num6 == null) {
                                      num6 = 0;
                                    }
                                    if (num6 <= 0) {
                                      let _Date2 = Date;
                                      closure_3 = Date.now() + num5;
                                      let _setTimeout = setTimeout;
                                      let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                    }
                                  } else {
                                    closure_2_6(closure_1_0);
                                  }
                                  obj3 = closure_2_0(closure_2_1[0]);
                                }
                              }, num5));
                            }
                          } else {
                            closure_2_6(closure_1_0);
                          }
                          obj3 = closure_2_0(closure_2_1[0]);
                        }
                      }, num3));
                    }
                  }
                }
                if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                  num5 = closure_1_2;
                  closure_0 = closure_1_0;
                  closure_1 = closure_1_1;
                  if (closure_1_2 === undefined) {
                    num5 = 30000;
                  }
                  closure_3 = undefined;
                  let value7 = closure_2_2.get(closure_1_0);
                  if (null != value7) {
                    let _clearTimeout2 = clearTimeout;
                    clearTimeout(value7);
                    closure_2_2.delete(closure_1_0);
                  }
                  let value8 = closure_2_3.get(closure_1_0);
                  let num6;
                  if (value8 != null) {
                    num6 = value8.size;
                  }
                  if (num6 == null) {
                    num6 = 0;
                  }
                  if (num6 <= 0) {
                    let _Date2 = Date;
                    closure_3 = Date.now() + num5;
                    let _setTimeout = setTimeout;
                    let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                      closure_2_2.delete(closure_1_0);
                      let value = closure_2_3.get(closure_1_0);
                      let num;
                      if (value != null) {
                        num = value.size;
                      }
                      if (num == null) {
                        num = 0;
                      }
                      if (num <= 0) {
                        if (!closure_2_4.has(closure_1_0)) {
                          let _Date = Date;
                          if (Date.now() - closure_1_3 > 100) {
                            closure_2_4.add(closure_1_0);
                            let num3 = closure_1_2;
                            num5 = undefined;
                            closure_0 = closure_1_0;
                            closure_1 = closure_1_1;
                            if (closure_1_2 === undefined) {
                              num3 = 30000;
                            }
                            num5 = num3;
                            closure_3 = undefined;
                            let value5 = closure_2_2.get(closure_1_0);
                            if (null != value5) {
                              let _clearTimeout = clearTimeout;
                              clearTimeout(value5);
                              closure_2_2.delete(closure_1_0);
                            }
                            let value6 = closure_2_3.get(closure_1_0);
                            let num4;
                            if (value6 != null) {
                              num4 = value6.size;
                            }
                            if (num4 == null) {
                              num4 = 0;
                            }
                            if (num4 <= 0) {
                              let _Date3 = Date;
                              closure_3 = Date.now() + num3;
                              let _setTimeout2 = setTimeout;
                              let result = closure_2_2.set(closure_1_0, setTimeout(() => {
                                closure_2_2.delete(closure_1_0);
                                let value = closure_2_3.get(closure_1_0);
                                let num;
                                if (value != null) {
                                  num = value.size;
                                }
                                if (num == null) {
                                  num = 0;
                                }
                                if (num <= 0) {
                                  if (!closure_2_4.has(closure_1_0)) {
                                    let _Date = Date;
                                    if (Date.now() - closure_1_3 > 100) {
                                      closure_2_4.add(closure_1_0);
                                      let num3 = closure_1_2;
                                      num5 = undefined;
                                      closure_0 = closure_1_0;
                                      closure_1 = closure_1_1;
                                      if (closure_1_2 === undefined) {
                                        num3 = 30000;
                                      }
                                      num5 = num3;
                                      closure_3 = undefined;
                                      let value5 = closure_2_2.get(closure_1_0);
                                      if (null != value5) {
                                        let _clearTimeout = clearTimeout;
                                        clearTimeout(value5);
                                        closure_2_2.delete(closure_1_0);
                                      }
                                      let value6 = closure_2_3.get(closure_1_0);
                                      let num4;
                                      if (value6 != null) {
                                        num4 = value6.size;
                                      }
                                      if (num4 == null) {
                                        num4 = 0;
                                      }
                                      if (num4 <= 0) {
                                        let _Date3 = Date;
                                        closure_3 = Date.now() + num3;
                                        let _setTimeout2 = setTimeout;
                                        let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                      }
                                    }
                                  }
                                  if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                    num5 = closure_1_2;
                                    closure_0 = closure_1_0;
                                    closure_1 = closure_1_1;
                                    if (closure_1_2 === undefined) {
                                      num5 = 30000;
                                    }
                                    closure_3 = undefined;
                                    let value7 = closure_2_2.get(closure_1_0);
                                    if (null != value7) {
                                      let _clearTimeout2 = clearTimeout;
                                      clearTimeout(value7);
                                      closure_2_2.delete(closure_1_0);
                                    }
                                    let value8 = closure_2_3.get(closure_1_0);
                                    let num6;
                                    if (value8 != null) {
                                      num6 = value8.size;
                                    }
                                    if (num6 == null) {
                                      num6 = 0;
                                    }
                                    if (num6 <= 0) {
                                      let _Date2 = Date;
                                      closure_3 = Date.now() + num5;
                                      let _setTimeout = setTimeout;
                                      let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                    }
                                  } else {
                                    closure_2_6(closure_1_0);
                                  }
                                  obj3 = closure_2_0(closure_2_1[0]);
                                }
                              }, num3));
                            }
                          }
                        }
                        if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                          num5 = closure_1_2;
                          closure_0 = closure_1_0;
                          closure_1 = closure_1_1;
                          if (closure_1_2 === undefined) {
                            num5 = 30000;
                          }
                          closure_3 = undefined;
                          let value7 = closure_2_2.get(closure_1_0);
                          if (null != value7) {
                            let _clearTimeout2 = clearTimeout;
                            clearTimeout(value7);
                            closure_2_2.delete(closure_1_0);
                          }
                          let value8 = closure_2_3.get(closure_1_0);
                          let num6;
                          if (value8 != null) {
                            num6 = value8.size;
                          }
                          if (num6 == null) {
                            num6 = 0;
                          }
                          if (num6 <= 0) {
                            let _Date2 = Date;
                            closure_3 = Date.now() + num5;
                            let _setTimeout = setTimeout;
                            let result1 = closure_2_2.set(closure_1_0, setTimeout(() => {
                              closure_2_2.delete(closure_1_0);
                              let value = closure_2_3.get(closure_1_0);
                              let num;
                              if (value != null) {
                                num = value.size;
                              }
                              if (num == null) {
                                num = 0;
                              }
                              if (num <= 0) {
                                if (!closure_2_4.has(closure_1_0)) {
                                  let _Date = Date;
                                  if (Date.now() - closure_1_3 > 100) {
                                    closure_2_4.add(closure_1_0);
                                    let num3 = closure_1_2;
                                    num5 = undefined;
                                    closure_0 = closure_1_0;
                                    closure_1 = closure_1_1;
                                    if (closure_1_2 === undefined) {
                                      num3 = 30000;
                                    }
                                    num5 = num3;
                                    closure_3 = undefined;
                                    let value5 = closure_2_2.get(closure_1_0);
                                    if (null != value5) {
                                      let _clearTimeout = clearTimeout;
                                      clearTimeout(value5);
                                      closure_2_2.delete(closure_1_0);
                                    }
                                    let value6 = closure_2_3.get(closure_1_0);
                                    let num4;
                                    if (value6 != null) {
                                      num4 = value6.size;
                                    }
                                    if (num4 == null) {
                                      num4 = 0;
                                    }
                                    if (num4 <= 0) {
                                      let _Date3 = Date;
                                      closure_3 = Date.now() + num3;
                                      let _setTimeout2 = setTimeout;
                                      let result = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num3));
                                    }
                                  }
                                }
                                if (obj3.conjureAgentNeedsPreview(closure_1_1)) {
                                  num5 = closure_1_2;
                                  closure_0 = closure_1_0;
                                  closure_1 = closure_1_1;
                                  if (closure_1_2 === undefined) {
                                    num5 = 30000;
                                  }
                                  closure_3 = undefined;
                                  let value7 = closure_2_2.get(closure_1_0);
                                  if (null != value7) {
                                    let _clearTimeout2 = clearTimeout;
                                    clearTimeout(value7);
                                    closure_2_2.delete(closure_1_0);
                                  }
                                  let value8 = closure_2_3.get(closure_1_0);
                                  let num6;
                                  if (value8 != null) {
                                    num6 = value8.size;
                                  }
                                  if (num6 == null) {
                                    num6 = 0;
                                  }
                                  if (num6 <= 0) {
                                    let _Date2 = Date;
                                    closure_3 = Date.now() + num5;
                                    let _setTimeout = setTimeout;
                                    let result1 = closure_2_2.set(closure_1_0, setTimeout(/* F96389 */ function() { ... }, num5));
                                  }
                                } else {
                                  closure_2_6(closure_1_0);
                                }
                                obj3 = closure_2_0(closure_2_1[0]);
                              }
                            }, num5));
                          }
                        } else {
                          closure_2_6(closure_1_0);
                        }
                        obj3 = closure_2_0(closure_2_1[0]);
                      }
                    }, num5));
                  }
                } else {
                  closure_2_6(closure_1_0);
                }
                obj3 = closure_2_0(closure_2_1[0]);
              }
            }, num5));
          }
        } else {
          closure_2_6(closure_1_0);
        }
        obj3 = closure_2_0(closure_2_1[0]);
      }
    }, num));
  }
}