// discord_app/modules/conjure/chat/native/useConjureNativeMediaUrl.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/useConjureNativeMediaUrl.tsx");

export function useConjureNativeMediaUrl(projectId) {
  projectId = projectId.projectId;
  const attachmentId = projectId.attachmentId;
  const onGone = projectId.onGone;
  const onFallback = projectId.onFallback;
  noop = undefined;
  let tmp = onFallback(noop.useState(null), 2);
  noop = tmp[1];
  const tmp2 = onFallback(noop.useState(false), 2);
  const minting = tmp2[0];
  closure_6 = tmp2[1];
  closure_7 = noop.useRef(false);
  noop.useRef(true);
  noop.useRef(0);
  closure_10 = noop.useRef(0);
  closure_11 = noop.useRef(0);
  noop.useRef(null);
  noop.useRef(null);
  const effect = noop.useEffect(() => {
    closure_8.current = true;
    return () => {
      closure_1_8.current = false;
      ref.current = ref.current + 1;
    };
  }, []);
  const callback = noop.useCallback((arg0) => {
    let current = ref.current;
    if (current) {
      current = ref2.current === arg0;
    }
    return current;
  }, []);
  const callback1 = noop.useCallback((current) => {
    if (Number.isFinite(current)) {
      closure_11.current = current;
      let tmp4 = null != ref4.current;
      if (tmp4) {
        tmp4 = current > ref4.current + 1;
      }
      if (tmp4) {
        closure_7.current = false;
        ref4.current = null;
      }
    }
  }, []);
  const callback2 = noop.useCallback((NumberResult) => {
    const current = ref3.current;
    ref3.current = null;
    let tmp = null;
    if (null != current) {
      tmp = null;
      if (current > 0) {
        if (null != NumberResult) {
          const _Number = Number;
          if (Number.isFinite(NumberResult)) {
            tmp = null;
          }
        }
        closure_11.current = current;
        tmp = current;
      }
    }
    return tmp;
  }, []);
  const callback3 = noop.useCallback(() => {
    closure_11.current = 0;
    closure_12.current = null;
    closure_13.current = null;
  }, []);
  const callback4 = noop.useCallback(() => {
    ref2.current = ref2.current + 1;
    closure_6(false);
  }, []);
  items = [minting, projectId, attachmentId, onFallback, callback];
  const callback5 = noop.useCallback(
    onGone(function* () {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp8 === 3) {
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
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              if (first) {
                c5 = 3;
                return { value: null, done: true };
              } else {
                const sum = ref.current + 1;
                ref.current = sum;
                closure_128_0 = sum;
                closure_7.current = false;
                closure_13.current = null;
                closure_6(true);
                c3 = 2;
                c4 = 3;
                c5 = 1;
                const obj5 = { value: tmp6(tmp4[3]).getAttachmentUrl(projectId, attachmentId), done: false };
                return obj5;
              }
            }
          } else if (1 === tmp9) {
            c3 = 0;
            if (closure_129_14(closure_128_0)) {
              closure_129_6(false);
            }
            throw closure_2;
          } else if (2 === tmp9) {
            c3 = 1;
            if (closure_129_14(closure_128_0)) {
              closure_129_3(closure_129_1);
            }
            c3 = 0;
            if (closure_129_14(closure_128_0)) {
              closure_129_6(false);
            }
            c5 = 3;
            return { value: null, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            if (closure_129_14(closure_128_0)) {
              closure_129_6(false);
            }
            c5 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_128_1 = value;
            let tmp16 = null;
            if (closure_129_14(closure_128_0)) {
              const _Date = Date;
              closure_129_10.current = Date.now();
              closure_129_4(closure_128_1);
              tmp16 = closure_128_1;
            }
            c3 = 0;
            if (closure_129_14(closure_128_0)) {
              closure_129_6(false);
            }
            c5 = 3;
            const obj = { value: tmp16, done: true };
            return obj;
          }
        } catch (tmp65) {
          closure_2 = tmp65;
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp65;
          } else if (tmp2 === tmp67) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items,
  );
  const items1 = [projectId, attachmentId, onGone, onFallback, callback];
  return {
    src: tmp[0],
    minting,
    mintAndPlay: callback5,
    handlePlaybackError: noop.useCallback(
      onGone(function* () {
        if (c5 === 2) {
          c5 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp7 === 3) {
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
                projectId = tmp8;
                closure_128_0 = undefined;
                closure_128_1 = undefined;
                closure_128_2 = undefined;
                closure_128_3 = undefined;
                const sum = ref.current + 1;
                ref.current = sum;
                closure_128_0 = sum;
                const current = ref2.current;
                closure_128_1 = current;
                if (current > 0) {
                  closure_12.current = current;
                }
                v4(null);
                closure_6(true);
                c3 = 2;
                c4 = 3;
                c5 = 1;
                const obj5 = { value: projectId(tmp4[3]).isAttachmentAvailable(projectId, attachmentId), done: false };
                return obj5;
              }
            } else if (1 === tmp8) {
              c3 = 0;
              if (closure_129_14(closure_128_0)) {
                closure_129_6(false);
              }
              throw closure_2;
            } else if (2 === tmp8) {
              c3 = 1;
              if (closure_129_14(closure_128_0)) {
                closure_129_3(closure_129_1);
              }
              c3 = 0;
              if (closure_129_14(closure_128_0)) {
                closure_129_6(false);
              }
              c5 = 3;
              return { value: false, done: true };
            } else if (3 === tmp8) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (closure_129_14(closure_128_0)) {
                  closure_129_6(false);
                }
                c5 = 3;
                const obj7 = { value, done: true };
                return obj7;
              } else {
                closure_128_2 = value;
                if (closure_129_14(closure_128_0)) {
                  if (closure_128_2) {
                    if (closure_129_7.current) {
                      const _Date2 = Date;
                      if (Date.now() - closure_129_10.current < 60000) {
                        closure_129_3(closure_129_1);
                        c3 = 0;
                        if (closure_129_14(closure_128_0)) {
                          closure_129_6(false);
                        }
                        c5 = 3;
                        return { value: false, done: true };
                      }
                    }
                    closure_129_7.current = true;
                    closure_129_13.current = closure_128_1;
                    c4 = 4;
                    c5 = 1;
                    const obj8 = {
                      value: projectId(tmp4[3]).getAttachmentUrl(closure_129_0, closure_129_1),
                      done: false,
                    };
                    return obj8;
                  } else {
                    closure_129_2(closure_129_1);
                    c3 = 0;
                    if (closure_129_14(closure_128_0)) {
                      closure_129_6(false);
                    }
                    c5 = 3;
                    return { value: false, done: true };
                  }
                } else {
                  c3 = 0;
                  if (closure_129_14(closure_128_0)) {
                    closure_129_6(false);
                  }
                  c5 = 3;
                  return { value: false, done: true };
                }
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (closure_129_14(closure_128_0)) {
                closure_129_6(false);
              }
              c5 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              closure_128_3 = value;
              let flag = closure_129_14(closure_128_0);
              if (flag) {
                const _Date = Date;
                closure_129_10.current = Date.now();
                closure_129_4(closure_128_3);
                flag = true;
              }
              c3 = 0;
              if (closure_129_14(closure_128_0)) {
                closure_129_6(false);
              }
              c5 = 3;
              const obj = { value: flag, done: true };
              return obj;
            }
          } catch (tmp112) {
            closure_2 = tmp112;
            if (tmp5 === c3) {
              c5 = tmp3;
              throw tmp112;
            } else if (tmp2 === tmp114) {
              c4 = tmp2;
            } else {
              c4 = tmp;
            }
          }
        }
      }),
      items1,
    ),
    recordProgress: callback1,
    consumeResumeTime: callback2,
    resetPosition: callback3,
    cancel: callback4,
  };
}
