// === Module 11211: openConjureNativeImages ===

// Module 11211 (openConjureNativeImages)
import conjureAttachmentRequests from "conjureAttachmentRequests" /* 11206 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

require = fn;
function measure(arg0) {
  closure_0 = arg0;
  return new Promise((arg0) => {
    closure_0 = arg0;
    let size = Image.getSize(closure_0, (width, height) => {
      if (width > 0) {
        if (height > 0) {
          const size = { width, height };
          let tmp3 = size;
        }
        return tmp(tmp3);
      }
      tmp3 = closure_2_5;
    }, () => closure_0(closure_2_5));
  });
}
function openConjureNativeImageUris() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_8 = async function _openConjureNativeImageUris(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      let obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          let obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp5;
          closure_3 = tmp2;
          closure_131_2 = undefined;
          closure_131_3 = undefined;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          let obj4 = closure_2;
          if (closure_2 === undefined) {
            obj4 = {};
          }
          let flag = obj4.shareable;
          if (flag === undefined) {
            flag = true;
          }
          closure_131_2 = flag;
          let flag2 = obj4.disableDownload;
          if (flag2 === undefined) {
            flag2 = false;
          }
          closure_131_3 = flag2;
          closure_131_4 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            let obj5 = { value, done: true };
            return obj5;
          } else if (0 !== closure_131_0.length) {
            c5 = 2;
            c6 = 1;
            let obj6 = {
              value: Promise.all(closure_131_0.map((() => {
                          closure_0 = closure_1_3(function*(arg0, arg1) {
                            if (c6 === 2) {
                              c6 = 3;
                              throw new TypeError("Generator functions may not be called on executing generators");
                            } else if (tmp4 === 3) {
                              if (arg0 === 1) {
                                throw value;
                              } else if (arg0 === 2) {
                                const obj2 = { value, done: true };
                                return obj2;
                              } else {
                                return { value: "JSON", done: null };
                              }
                            } else {
                              try {
                                c6 = 2;
                                if (0 === c5) {
                                  if (arg0 === 1) {
                                    c6 = 3;
                                    throw value;
                                  } else if (arg0 === 2) {
                                    c6 = 3;
                                    const obj3 = { value, done: true };
                                    return obj3;
                                  } else {
                                    closure_4 = tmp5;
                                    const disableDownload = tmp2;
                                    closure_131_0 = undefined;
                                    closure_131_1 = undefined;
                                    closure_131_2 = undefined;
                                    ({ uri: closure_131_0, alt: closure_131_1 } = closure_0);
                                    closure_131_2 = closure_1;
                                    closure_131_3 = undefined;
                                    c5 = 1;
                                    c6 = 1;
                                    return { value: "formatToPlainString", done: true };
                                  }
                                } else if (1 === tmp5) {
                                  if (arg0 === 1) {
                                    c6 = 3;
                                    throw value;
                                  } else if (arg0 === 2) {
                                    c6 = 3;
                                    const obj4 = { value, done: true };
                                    return obj4;
                                  } else {
                                    closure_131_3 = (function normalizeUri(str) {
                                      let combined = str;
                                      if (str.startsWith("/")) {
                                        const _HermesInternal = HermesInternal;
                                        combined = "file://" + str;
                                      }
                                      return combined;
                                    })(closure_131_0);
                                    const obj5 = { uri: closure_131_3, mediaIndex: closure_131_2 };
                                    c5 = 2;
                                    c6 = 1;
                                    const obj6 = { value: closure_2_6(closure_131_3), done: false };
                                    return obj6;
                                  }
                                } else if (arg0 === 1) {
                                  c6 = 3;
                                  throw value;
                                } else if (arg0 === 2) {
                                  c6 = 3;
                                  const obj7 = { value, done: true };
                                  return obj7;
                                } else {
                                  const merged = Object.assign(value);
                                  obj5.accessoryType = "embed";
                                  obj5.description = closure_131_1;
                                  obj5.disableDownload = disableDownload;
                                  c6 = 3;
                                  const obj = { value: obj5, done: true };
                                  return obj;
                                }
                              } catch (tmp24) {
                                c6 = tmp;
                                throw tmp24;
                              }
                            }
                          });
                          return function() {
                            const self = this;
                            const apply = closure_0.apply;
                            if (typeof apply === "unknown") {
                              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                            } else {
                              applyArgumentsResult = apply(self, arguments);
                            }
                            return applyArgumentsResult;
                          };
                        })())),
              done: false
            };
            return obj6;
          } else {
            c6 = 3;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_131_4 = value;
          let obj7 = { initialSources: closure_131_4, initialIndex: null, analyticsSource: "ConjureChat", shareable: null, disableDownload: null, disableMediaOverlayButton: true, disableMediaOverlayFooter: true };
          const _Math = Math;
          obj7.initialIndex = Math.max(0, closure_131_1);
          obj7.shareable = closure_131_2;
          obj7.disableDownload = closure_131_3;
          closure_132_0(closure_132_2[2]).openMediaModal(obj7);
          let obj = closure_132_0(closure_132_2[2]);
        }
        c6 = 3;
        const obj8 = { value, done: true };
        return obj8;
      }
    } catch (tmp23) {
      c6 = tmp;
      throw tmp23;
    }
  }
};
let closure_9 = async function _openConjureNativeImages(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      let obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_0 = closure_0;
          closure_131_1 = closure_2;
          closure_131_2 = undefined;
          c5 = 1;
          c6 = 3;
          c7 = 1;
          let obj4 = {
            value: Promise.all(importDefault.map((() => {
                      closure_0 = closure_1_3(function*(arg0) {
                        if (c5 === 2) {
                          c5 = 3;
                          throw new TypeError("Generator functions may not be called on executing generators");
                        } else if (tmp4 === 3) {
                          if (arg0 === 1) {
                            throw value;
                          } else if (arg0 === 2) {
                            const obj2 = { value, done: true };
                            return obj2;
                          } else {
                            return { value: "JSON", done: null };
                          }
                        } else {
                          try {
                            c5 = 2;
                            if (0 === c4) {
                              if (arg0 === 1) {
                                c5 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c5 = 3;
                                const obj4 = { value, done: true };
                                return obj4;
                              } else {
                                closure_3 = tmp5;
                                closure_2 = tmp2;
                                closure_130_0 = undefined;
                                closure_130_1 = undefined;
                                ({ id: closure_130_0, alt: closure_130_1 } = closure_0);
                                c4 = 1;
                                c5 = 1;
                                return { value: "formatToPlainString", done: true };
                              }
                            } else if (1 === tmp5) {
                              if (arg0 === 1) {
                                c5 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c5 = 3;
                                const obj5 = { value, done: true };
                                return obj5;
                              } else {
                                value = {};
                                c4 = 2;
                                c5 = 1;
                                const obj6 = { value: closure_0(closure_2_2[3]).getAttachmentUrl(closure_0, closure_130_0), done: false };
                                return obj6;
                              }
                            } else if (arg0 === 1) {
                              c5 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c5 = 3;
                              const obj7 = { value, done: true };
                              return obj7;
                            } else {
                              value.uri = value;
                              value.alt = closure_130_1;
                              c5 = 3;
                              const obj = { value, done: true };
                              return obj;
                            }
                          } catch (tmp17) {
                            c5 = tmp;
                            throw tmp17;
                          }
                        }
                      });
                      return function() {
                        const self = this;
                        const apply = closure_0.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      };
                    })())),
            done: false
          };
          return obj4;
        }
      } else if (1 === tmp7) {
        c5 = 0;
        c7 = 3;
        return { value: "JSON", done: null };
      } else if (2 === tmp7) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          let obj5 = { value, done: true };
          return obj5;
        } else {
          c7 = 3;
          return { value: "JSON", done: null };
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        c7 = 3;
        let obj6 = { value, done: true };
        return obj6;
      } else {
        closure_131_2 = value;
        c5 = 0;
        c6 = 2;
        c7 = 1;
        let obj = { value: closure_132_7(closure_131_2, closure_131_1), done: false };
        return obj;
      }
    } catch (tmp16) {
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp16;
      } else {
        c6 = tmp;
      }
    }
  }
};
let closure_10 = async function _openConjureNativeAttachment(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_2 = undefined;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          let obj6 = closure_2;
          if (closure_2 === undefined) {
            obj6 = {};
          }
          let flag = obj6.download;
          if (flag === undefined) {
            flag = false;
          }
          closure_131_2 = flag;
          closure_131_3 = undefined;
          c7 = 1;
          c8 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c6 = 1;
          const obj8 = { download: closure_131_2 };
          c7 = 3;
          c8 = 1;
          const obj9 = { value: closure_132_0(closure_132_2[3]).getAttachmentUrl(closure_131_0, closure_131_1, obj8), done: false };
          return obj9;
        }
      } else {
        if (2 === tmp7) {
          c6 = 0;
          c8 = 3;
        } else if (3 === tmp7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            closure_131_3 = value;
            c7 = 4;
            c8 = 1;
            const obj11 = { value: closure_132_1(closure_132_2[4]).openURL(closure_131_3), done: false };
            return obj11;
          }
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c6 = 0;
        }
        c6 = 0;
        c8 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp23) {
      closure_5 = tmp23;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp23;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_11 = async function _openConjureNativeVideo(arg0, arg1) {
  closure_0 = arg0;
  let id = arg1;
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0, value) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp13;
            closure_130_0 = id;
            closure_130_1 = undefined;
            c4 = 1;
            c5 = 2;
            c6 = 1;
            const obj5 = { value: conjureAttachmentRequests.getAttachmentUrl(closure_0, id.id), done: false };
            return obj5;
          }
        } else if (1 === tmp7) {
          c4 = 0;
          c6 = 3;
          return { value: "JSON", done: null };
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_130_1 = value;
          c4 = 0;
          const obj7 = { initialSources: null, initialIndex: 0, analyticsSource: "ConjureChat", shareable: true, disableDownload: false, disableMediaOverlayButton: true, disableMediaOverlayFooter: true };
          const size = { uri: closure_130_1, videoURI: closure_130_1, mediaIndex: 0, width: 1280, height: 720, filename: closure_130_0.name, size: closure_130_0.size, contentType: closure_130_0.content_type, accessoryType: "embed", description: closure_130_0.name };
          items = [size];
          obj7.initialSources = items;
          closure_131_0(closure_131_2[2]).openMediaModal(obj7);
          c6 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp12) {
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp12;
        } else {
          c5 = tmp;
        }
        tmp13 = c4;
      }
    }
  })();
};
const Image = fn(17).Image;
let closure_5 = { width: 1280, height: 800 };
let size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/openConjureNativeImages.tsx");

export { openConjureNativeImageUris };
export function openConjureNativeImages() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function openConjureNativeAttachment() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function openConjureNativeVideo() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}