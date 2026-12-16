// discord_app/modules/conjure/share/useConjureShareLink.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureShareLinkMaxAgeStore from "ConjureShareLinkMaxAgeStore.tsx";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/useConjureShareLink.tsx");

export default function useConjureShareLink(id, mode) {
  mode = mode.mode;
  let changing = mode.changing;
  const changeMode = mode.changeMode;
  id = id.id;
  application_id = id.application_id;
  const name = id.name;
  items = [stateFromStores];
  stateFromStores = mode(changeMode[4]).useStateFromStores(items, () => ConjureShareLinkMaxAgeStore.getMaxAge(id));
  const tmp3 = application_id(name.useState(null), 2);
  const first = tmp3[0];
  closure_8 = tmp5;
  let obj = mode(changeMode[4]);
  let tmp = changeMode;
  [tmp7, tmp8] = application_id(name.useState(false), 2);
  const tmp9 = application_id(name.useState(false), 2);
  const first1 = tmp9[0];
  closure_11 = tmp11;
  name.useRef(false);
  closure_13 = tmp12;
  const tmp13 = application_id(name.useState("link" === mode), 2);
  if (("link" === mode) !== tmp13[0]) {
    tmp13[1](tmp12);
    tmp5(null);
    tmp11(false);
    if (!tmp12) {
      tmp8(false);
    }
  }
  name.useRef(0);
  const items1 = ["link" === mode];
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (!closure_13) {
      ref2.current = ref2.current + 1;
      closure_12.current = false;
    }
  }, items1);
  const items2 = [id];
  const callback = obj2.useCallback((maxAge) => {
    DispatcherDefault.dispatch({ type: "CONJURE_SHARE_LINK_MAX_AGE_SET", projectId: id, maxAge });
    closure_8(null);
    closure_11(false);
  }, items2);
  const tmp20 = changing(tmp[6])(application_id, name);
  closure_15 = tmp20;
  const items3 = [mode, tmp20, changeMode, id, application_id, name, stateFromStores];
  const items4 = ["link" === mode, first, first1, changing, id, application_id, name, stateFromStores];
  const callback1 = obj2.useCallback(
    id(function* () {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_128_0 = undefined;
              let current;
              closure_128_2 = undefined;
              if ("public" === mode) {
                c4 = 3;
                const obj5 = { value, done: true };
                return obj5;
              } else {
                closure_12.current = true;
                tmp8(true);
                closure_11(false);
                closure_128_0 = null;
                if ("link" !== tmp51) {
                  c3 = 2;
                  c4 = 1;
                  const obj6 = { value: changeMode("link"), done: false };
                  return obj6;
                }
              }
            }
          } else {
            if (1 === tmp7) {
              dependencyMap = 0;
              if (closure_129_14.current !== current) {
                c4 = 3;
                return { value: null, done: true };
              } else {
                closure_129_11(true);
                closure_129_12.current = false;
                closure_129_9(false);
                c4 = 3;
              }
            } else if (2 === tmp7) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj7 = { value, done: true };
                return obj7;
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 0;
              c4 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              closure_128_2 = value;
              if (closure_129_14.current === current) {
                closure_128_0 = tmp3(14011)(closure_129_4, closure_129_5, closure_128_2);
                closure_129_8(closure_128_0);
                dependencyMap = 0;
              }
            }
            dependencyMap = 0;
            c4 = 3;
            return { value: null, done: true };
          }
          current = closure_129_14.current;
          dependencyMap = 1;
          c3 = 3;
          c4 = 1;
          const obj8 = { value: tmp41(14012).mintConjureShareLink(closure_129_3, closure_129_6), done: false };
          return obj8;
        } catch (tmp40) {
          if (tmp4 === dependencyMap) {
            c4 = tmp2;
            throw tmp40;
          } else {
            c3 = tmp;
          }
        }
      }
    }),
    items3,
  );
  const effect = obj2.useEffect(() => {
    closure_2 = function _mint() {
      const self = this;
      const tmp = asyncGeneratorStep(async () => {
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp6 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_1 = tmp3;
                closure_0 = tmp7;
                closure_128_0 = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj5 = { value: _true(14012).mintConjureShareLink(c3, closure_1_6), done: false };
                return obj5;
              }
            } else {
              if (1 === tmp7) {
                c2 = 0;
                if (!closure_129_0) {
                  if (ref.current === closure_129_1) {
                    closure_1_11(true);
                    c4 = 3;
                  }
                }
                c4 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                closure_128_0 = value;
                if (!closure_129_0) {
                  if (ref.current === closure_129_1) {
                    closure_1_8(current(14011)(c4, closure_1_5, closure_128_0));
                    c2 = 0;
                  }
                }
              }
              c2 = 0;
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp30) {
            if (tmp4 === c2) {
              c4 = tmp2;
              throw tmp30;
            } else {
              c3 = tmp;
            }
          }
        }
      });
      dependencyMap = tmp;
      const apply = tmp.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    if (closure_13) {
      if (null == first) {
        if (!first1) {
          if (!ref.current) {
            if (!current) {
              c0 = false;
              current = ref2.current;
              (function mint() {
                const self = this;
                const apply = closure_2.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              })();
              return () => {
                c0 = true;
              };
            }
          }
        }
      }
    }
  }, items4);
  const items5 = [changeMode];
  let tmp24 = null;
  const callback2 = obj2.useCallback(
    id(function* () {
      closure_1 = tmp5;
      closure_0 = tmp2;
      closure_12.current = true;
      tmp8(true);
      const current = ref.current;
      yield changeMode("collaborators");
      closure_128_1 = value;
      if (closure_128_1) {
        closure_129_8(null);
        closure_129_11(false);
      }
      closure_129_12.current = false;
      if (closure_129_14.current === current) {
        closure_129_9(false);
      }
      return closure_128_1;
    }),
    items5,
  );
  if ("link" === mode) {
    tmp24 = first;
  }
  let tmp25 = tmp24;
  if (tmp24 == null) {
    tmp25 = tmp20;
  }
  let obj3 = {
    link: tmp25,
    readyLink: null,
    maxAge: null,
    setMaxAge: null,
    pending: null,
    mintFailed: null,
    disabled: null,
    prepareLink: null,
    revokeLinks: null,
  };
  if ("public" === mode) {
    tmp24 = tmp20;
  }
  obj3.readyLink = tmp24;
  obj3.maxAge = stateFromStores;
  obj3.setMaxAge = callback;
  obj3.pending = tmp7;
  obj3.mintFailed = first1;
  let tmp26 = null == mode;
  if (!tmp26) {
    if (changing) {
      changing = !tmp7;
    }
    tmp26 = changing;
  }
  obj3.disabled = tmp26;
  obj3.prepareLink = callback1;
  obj3.revokeLinks = callback2;
  return obj3;
}
