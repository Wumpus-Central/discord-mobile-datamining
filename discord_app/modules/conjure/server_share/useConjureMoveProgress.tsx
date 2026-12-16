// discord_app/modules/conjure/server_share/useConjureMoveProgress.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
import ConjureProgressSteps from "../shared/ConjureProgressSteps.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";

require = fn;
function isAborted(aborted) {
  return aborted.aborted;
}
function waitMs(arg0, aborted) {
  closure_0 = arg0;
  closure_1 = aborted;
  if (arg0 > 0) {
    if (!aborted.aborted) {
      let resolved = new Promise((arg0) => {
        closure_0 = arg0;
        function onAbort() {
          clearTimeout(closure_2);
          closure_0();
        }
        const timeout = setTimeout(() => {
          const removed = onAbort.removeEventListener("abort", onAbort);
          closure_0();
        }, closure_0);
        const listener = onAbort.addEventListener("abort", onAbort, { once: true });
      });
    }
    return resolved;
  }
  resolved = Promise.resolve();
}
function moveCopy(name, name2, to) {
  const obj = { title: null, subtitle: null, labels: null };
  const intl = util.intl;
  obj.title = intl.formatToPlainString(_modDef4451.bdJUQg, { projectName: name });
  if (null != name2) {
    if (null != to) {
      const intl5 = util.intl;
      const obj3 = { from: name2, to };
      let formatToPlainStringResult = intl5.formatToPlainString(_modDef4451.YMqOtm, obj3);
    }
    obj.subtitle = formatToPlainStringResult;
    const intl6 = util.intl;
    items = [intl6.string(_modDef4451.gYsog5), ,];
    if (null != name2) {
      const intl8 = util.intl;
      const obj4 = { from: name2 };
      let formatToPlainStringResult1 = intl8.formatToPlainString(_modDef4451["68xwBV"], obj4);
    } else {
      const intl7 = util.intl;
      formatToPlainStringResult1 = intl7.string(_modDef4451.b17WhD);
    }
    items[1] = formatToPlainStringResult1;
    if (null != to) {
      const intl10 = util.intl;
      const obj5 = { to };
      let formatToPlainStringResult2 = intl10.formatToPlainString(_modDef4451.GaxR37, obj5);
    } else {
      const intl9 = util.intl;
      formatToPlainStringResult2 = intl9.string(_modDef4451.HmKH0M);
    }
    items[2] = formatToPlainStringResult2;
    obj.labels = items;
    return obj;
  }
  if (null != name2) {
    const intl4 = util.intl;
    const obj6 = { from: name2 };
    formatToPlainStringResult = intl4.formatToPlainString(_modDef4451.QJoTEL, obj6);
  } else if (null != to) {
    const intl3 = util.intl;
    const obj7 = { to };
    formatToPlainStringResult = intl3.formatToPlainString(_modDef4451.phqFMV, obj7);
  } else {
    const intl2 = util.intl;
    formatToPlainStringResult = intl2.string(_modDef4451["+1Em5x"]);
  }
  const obj2 = { projectName: name };
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_share/useConjureMoveProgress.tsx");

export default function useConjureMoveProgress(arg0, arg1, arg2) {
  let pending = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  [progress, _slicedToArray] = noop.useState(null);
  noop = noop.useRef(null);
  const effect = noop.useEffect(
    () => () => {
      const current = ref.current;
      if (current != null) {
        current.abort();
      }
    },
    [],
  );
  items = [arg0, arg1, arg2];
  const items1 = [progress, , , ,];
  ({ pending: arr2[1], project: arr2[2], fromServer: arr2[3] } = arg0);
  items1[4] = arg1;
  const run = noop.useCallback(
    progress(function* () {
      if (v1 === 2) {
        v1 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp5 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          v1 = 2;
          let tmp6 = guild;
          if (0 === guild) {
            if (arg0 === 1) {
              v1 = 3;
              throw value;
            } else if (arg0 === 2) {
              v1 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              closure_133_0 = undefined;
              closure_133_1 = undefined;
              closure_133_2 = undefined;
              closure_133_3 = undefined;
              closure_133_4 = undefined;
              closure_133_5 = undefined;
              let signal;
              closure_133_7 = undefined;
              closure_133_8 = undefined;
              closure_133_9 = undefined;
              ({ project, guilds, destination } = pending);
              closure_133_0 = destination;
              if (null != project) {
                if (null != destination) {
                  let tmp55 = null;
                  if (tmp95) {
                    const guild_id = project.guild_id;
                    pending = guild_id;
                    if (guild_id == null) {
                      pending = title;
                    }
                    tmp55 = pending;
                  }
                  let tmp56 = null;
                  if (null != tmp55) {
                    guild = guild.getGuild(tmp55);
                    let name;
                    if (guild != null) {
                      name = guild.name;
                    }
                    c1 = name;
                    if (name == null) {
                      c1 = null;
                    }
                    tmp56 = c1;
                  }
                  let tmp62 = null;
                  if (destination !== pending(_null[7]).CONJURE_MOVE_PERSONAL) {
                    const found = guilds.find((id) => id.id === closure_1_0);
                    let name1;
                    if (found != null) {
                      name1 = found.name;
                    }
                    _null = name1;
                    if (name1 == null) {
                      _null = null;
                    }
                    tmp62 = _null;
                  }
                  ({
                    title: closure_133_1,
                    subtitle: closure_133_2,
                    labels: closure_133_3,
                  } = moveCopy(project.name, tmp56, tmp62));
                  let num14 = subtitle;
                  if (subtitle == null) {
                    num14 = 260;
                    if (tmp3.useReducedMotion) {
                      num14 = 0;
                    }
                  }
                  closure_133_4 = num14;
                  let num15 = subtitle;
                  if (subtitle == null) {
                    num15 = 240;
                    if (tmp3.useReducedMotion) {
                      num15 = 0;
                    }
                  }
                  closure_133_5 = num15;
                  const current = tmp2.current;
                  if (current != null) {
                    current.abort();
                  }
                  const _AbortController = AbortController;
                  const abortController = new AbortController();
                  tmp2.current = abortController;
                  signal = abortController.signal;
                  closure_133_7 = { step: 0, settled: false };
                  function showStep(step) {
                    guild.step = step;
                    if (!aborted.aborted) {
                      const obj = {
                        title,
                        subtitle,
                        steps: closure_0(subtitle[8]).buildConjureProgressSteps(num14, step),
                      };
                      num15(obj);
                      const obj2 = closure_0(subtitle[8]);
                    }
                  }
                  closure_133_8 = showStep;
                  showStep(0);
                  const tmp66 = moveCopy(project.name, tmp56, tmp62);
                  const tmp69 = num14;
                  if (tmp69 > 0) {
                    (() => {
                      closure_0 = num14(function* () {
                        if (c2 === 2) {
                          c2 = 3;
                          throw new TypeError("Generator functions may not be called on executing generators");
                        } else if (tmp3 === 3) {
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
                            c2 = 2;
                            if (0 === c1) {
                              if (arg0 === 1) {
                                c2 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c2 = 3;
                                const obj3 = { value, done: true };
                                return obj3;
                              } else {
                                closure_0 = tmp4;
                                c1 = 1;
                                c2 = 1;
                                const obj4 = { value: closure_3_9(closure_1_4, aborted), done: false };
                                return obj4;
                              }
                            } else if (1 === tmp4) {
                              if (arg0 === 1) {
                                c2 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c2 = 3;
                                const obj5 = { value, done: true };
                                return obj5;
                              } else {
                                const settled2 = closure_1_7.settled;
                                let tmp19 = !settled2;
                                if (!settled2) {
                                  tmp19 = !v1(aborted);
                                }
                                if (tmp19) {
                                  tmp19 = closure_1_7.step < 1;
                                }
                                if (tmp19) {
                                  closure_1_8(1);
                                }
                                c1 = 2;
                                c2 = 1;
                                const obj6 = { value: closure_3_9(closure_1_4, aborted), done: false };
                                return obj6;
                              }
                            } else if (arg0 === 1) {
                              c2 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c2 = 3;
                              const obj = { value, done: true };
                              return obj;
                            } else {
                              const settled = closure_1_7.settled;
                              let tmp7 = !settled;
                              if (!settled) {
                                tmp7 = !v1(aborted);
                              }
                              if (tmp7) {
                                tmp7 = closure_1_7.step < 2;
                              }
                              if (tmp7) {
                                closure_1_8(2);
                              }
                              c2 = 3;
                              return { value: "IconComponent", done: "IconComponent" };
                            }
                          } catch (tmp32) {
                            c2 = tmp;
                            throw tmp32;
                          }
                        }
                      });
                      return function advance() {
                        const self = this;
                        const apply = closure_0.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      };
                    })()();
                  }
                  guild = 1;
                  v1 = 1;
                  let obj4 = {
                    value: (() => {
                      closure_0 = num14(function* () {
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
                            if (0 === c1) {
                              if (arg0 === 1) {
                                c4 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c4 = 3;
                                const obj3 = { value, done: true };
                                return obj3;
                              } else {
                                c3 = 1;
                                c1 = 2;
                                c4 = 1;
                                const obj4 = { value: tmp3.submit(), done: false };
                                return obj4;
                              }
                            } else if (1 === tmp7) {
                              c3 = 0;
                              closure_1_7.settled = true;
                              throw closure_2;
                            } else if (arg0 === 1) {
                              c4 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c3 = 0;
                              closure_1_7.settled = true;
                              c4 = 3;
                              const obj5 = { value, done: true };
                              return obj5;
                            } else {
                              c3 = 0;
                              closure_1_7.settled = true;
                              c4 = 3;
                              const obj = { value, done: true };
                              return obj;
                            }
                          } catch (tmp17) {
                            closure_2 = tmp17;
                            if (tmp4 === c3) {
                              c4 = tmp2;
                              throw tmp17;
                            } else {
                              c1 = tmp;
                            }
                          }
                        }
                      });
                      return function submitMove() {
                        const self = this;
                        const apply = closure_0.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      };
                    })()(),
                    done: false,
                  };
                  return obj4;
                }
              }
              v1 = 3;
              return { value: null, done: true };
            }
          } else {
            if (1 === tmp6) {
              if (arg0 === 1) {
                v1 = 3;
                throw value;
              } else if (arg0 === 2) {
                v1 = 3;
                let obj5 = { value, done: true };
                return obj5;
              } else {
                closure_133_9 = value;
                tmp6 = null;
                if (null == closure_133_9) {
                  if (!v1(signal)) {
                    closure_134_4(tmp6);
                  }
                } else if (!v1(signal)) {
                  if (closure_133_4 > 0) {
                    if (closure_133_7.step < 1) {
                      closure_133_8(1);
                      guild = 2;
                      v1 = 1;
                      let obj6 = { value: waitMs(closure_133_4, signal), done: false };
                      return obj6;
                    }
                  }
                  if (!v1(signal)) {
                    closure_133_8(3);
                    guild = 4;
                    v1 = 1;
                    const obj7 = { value: waitMs(closure_133_5, signal), done: false };
                    return obj7;
                  }
                }
                v1 = 3;
              }
            } else if (2 === tmp6) {
              if (arg0 === 1) {
                v1 = 3;
                throw value;
              } else if (arg0 === 2) {
                v1 = 3;
                const obj8 = { value, done: true };
                return obj8;
              }
            } else if (3 === tmp6) {
              if (arg0 === 1) {
                v1 = 3;
                throw value;
              } else if (arg0 === 2) {
                v1 = 3;
                const obj9 = { value, done: true };
                return obj9;
              }
            } else if (arg0 === 1) {
              v1 = 3;
              throw value;
            } else if (arg0 === 2) {
              v1 = 3;
              let obj = { value, done: true };
              return obj;
            }
            let tmp12 = closure_133_7.step < 2;
            if (tmp12) {
              tmp12 = !v1(signal);
            }
            if (tmp12) {
              closure_133_8(2);
              guild = 3;
              v1 = 1;
              const obj10 = { value: waitMs(closure_133_4, signal), done: false };
              return obj10;
            }
          }
        } catch (tmp82) {
          v1 = tmp;
          throw tmp82;
        }
      }
    }),
    items,
  );
  if (progress == null) {
    progress = noop.useMemo(() => {
      if (null == progress) {
        if (pending.pending) {
          if (null != pending.project) {
            let tmp = null;
            if (pending.fromServer) {
              let guild_id = pending.project.guild_id;
              if (guild_id == null) {
                guild_id = closure_1;
              }
              tmp = guild_id;
            }
            let tmp2 = null;
            if (null != tmp) {
              const guild = GuildStore.getGuild(tmp);
              let name;
              if (guild != null) {
                name = guild.name;
              }
              if (name == null) {
                name = null;
              }
              tmp2 = name;
            }
            const tmp7 = moveCopy(pending.project.name, tmp2, null);
            const obj = { title: null, subtitle: null, steps: null };
            ({ title: obj.title, subtitle: obj.subtitle } = tmp7);
            obj.steps = ConjureProgressSteps.buildConjureProgressSteps(tmp7.labels, 1);
            return obj;
          }
        }
      }
      return null;
    }, items1);
  }
  return { progress, run };
}
