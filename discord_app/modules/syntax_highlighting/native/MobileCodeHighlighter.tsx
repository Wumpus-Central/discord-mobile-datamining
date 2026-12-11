// discord_app/modules/syntax_highlighting/native/MobileCodeHighlighter.tsx
import SentryUtilsDefault from "../../../utils/SentryUtils.native.tsx";
import SyntaxHighlighter from "../../../../discord_common/js/packages/syntax-highlighting/SyntaxHighlighter.tsx";
import syntaxHighlighter from "../../../../discord_common/js/packages/libdiscore/mobile/js/syntaxHighlighter.ts";
import CodeBlockLanguageUtils from "../CodeBlockLanguageUtils.tsx";
import LinearSyntaxHighlightingExperiment2 from "../LinearSyntaxHighlightingExperiment.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

const require = globalThis.__r;

require = fn;
function validateHighlightSpans(str, arg1) {
  if (Array.isArray(arg1)) {
    if (arg1.length % 3 === 0) {
      let num3 = 0;
      let num4 = 0;
      if (0 < arg1.length) {
        const _Number = Number;
        while (Number.isInteger(arg1[num3])) {
          let _Number2 = Number;
          if (!Number.isInteger(tmp2)) {
            break;
          } else {
            let _Number3 = Number;
            if (!Number.isInteger(tmp3)) {
              break;
            } else if (tmp < num4) {
              break;
            } else if (tmp2 <= tmp) {
              break;
            } else if (tmp2 > str.length) {
              break;
            } else if (tmp3 < 0) {
              break;
            } else if (tmp3 >= mapped.length) {
              break;
            } else {
              let charCodeAtResult = str.charCodeAt(tmp - 1);
              let charCodeAtResult1 = str.charCodeAt(tmp);
              let tmp6 =
                charCodeAtResult >= 55296 &&
                charCodeAtResult <= 56319 &&
                charCodeAtResult1 >= 56320 &&
                charCodeAtResult1 <= 57343;
              if (tmp6) {
                break;
              } else {
                let charCodeAtResult2 = str.charCodeAt(tmp2 - 1);
                let charCodeAtResult3 = str.charCodeAt(tmp2);
                let tmp9 =
                  charCodeAtResult2 >= 55296 &&
                  charCodeAtResult2 <= 56319 &&
                  charCodeAtResult3 >= 56320 &&
                  charCodeAtResult3 <= 57343;
                if (tmp9) {
                  break;
                } else {
                  num3 = num3 + 3;
                  num4 = tmp2;
                }
              }
            }
          }
        }
        return closure_7;
      }
      return arg1;
    }
  }
  return closure_7;
}
function reportFailure(language, arg1) {
  let error = arg1;
  if (!(arg1 instanceof Error)) {
    const _Error = Error;
    const _String = String;
    error = new Error(String(arg1));
  }
  SentryUtilsDefault.captureException(error, {
    tags: { app_context: "mobile_syntax_highlighting" },
    extra: { language },
  });
}
function hasMobileGrammars() {
  let hasCodeHighlighterResult = syntaxHighlighter.hasCodeHighlighter();
  if (hasCodeHighlighterResult) {
    hasCodeHighlighterResult = !syntaxHighlighter.needsGrammarPack();
    const tmpResult = syntaxHighlighter;
  }
  return hasCodeHighlighterResult;
}
let closure_15 = async function _readGrammarPack() {
  if (c3 === 2) {
    c3 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_1 = tmp5;
          closure_0 = tmp2;
          closure_128_0 = undefined;
          closure_128_1 = undefined;
          c2 = 1;
          c3 = 1;
          const obj5 = { value: require("asyncRequireImpl")(paths[6], paths.paths), done: false };
          return obj5;
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_128_0 = value.default;
          c2 = 2;
          c3 = 1;
          const obj7 = {
            value: closure_128_0.getOnDemandResourcePath(
              closure_129_0(closure_129_2[5]).GRAMMAR_PACK,
              closure_129_0(closure_129_2[5]).GRAMMAR_PACK_FILE,
            ),
            done: false,
          };
          return obj7;
        }
      } else {
        if (2 === tmp5) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            closure_128_1 = value;
            let tmp6 = null == closure_128_1;
            if (tmp6) {
              c2 = 4;
              c3 = 1;
              const obj9 = {
                value: closure_128_0.fetchOnDemandResource(closure_129_0(closure_129_2[5]).GRAMMAR_PACK),
                done: false,
              };
              return obj9;
            }
          }
        } else {
          if (3 === tmp5) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              closure_128_1 = value;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else {
            tmp6 = value;
            if (arg0 === 2) {
              c3 = 3;
              const obj = { value, done: true };
              return obj;
            }
          }
          let grammarPack = null != closure_128_1;
          if (grammarPack) {
            grammarPack = closure_129_0(closure_129_2[5]).loadGrammarPack(closure_128_1);
            const obj3 = closure_129_0(closure_129_2[5]);
          }
          c3 = 3;
          const obj11 = { value: grammarPack, done: true };
          return obj11;
        }
        if (tmp6) {
          c2 = 3;
          c3 = 1;
          const obj12 = {
            value: closure_128_0.getOnDemandResourcePath(
              closure_129_0(closure_129_2[5]).GRAMMAR_PACK,
              closure_129_0(closure_129_2[5]).GRAMMAR_PACK_FILE,
            ),
            done: false,
          };
          return obj12;
        }
      }
    } catch (tmp40) {
      c3 = tmp;
      throw tmp40;
    }
  }
};
let closure_16 = async function _runGrammarLoad() {
  if (c5 === 2) {
    c5 = 3;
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
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_1 = tmp3;
          closure_0 = tmp7;
          closure_128_0 = false;
          c3 = 1;
          c4 = 2;
          c5 = 1;
          const obj4 = {
            value: (function readGrammarPack() {
              const self = this;
              const apply = closure_1_15.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(),
            done: false,
          };
          return obj4;
        }
      } else {
        if (1 === tmp7) {
          c3 = 0;
          closure_128_1 = closure_2;
          closure_129_13(closure_129_0(closure_129_2[5]).GRAMMAR_PACK, closure_128_1);
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_0 = value;
          c3 = 0;
        }
        if (closure_128_0) {
          const item = closure_129_10.forEach((fn) => fn());
        } else {
          (function retryGrammarsWhenActive() {
            closure_0 = closure_5.addEventListener("change", (event) => {
              if ("active" === event) {
                closure_0.remove();
                c11 = null;
              }
            });
          })();
        }
        c5 = 3;
      }
    } catch (tmp26) {
      closure_2 = tmp26;
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp26;
      } else {
        c4 = tmp;
      }
    }
  }
};
function subscribeMobileGrammars(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
function shipsLinearGrammar(language) {
  if (hasMobileGrammars()) {
    value = map.get(language);
    if (null != value) {
      return value;
    } else {
      try {
        let flag2 = null != syntaxHighlighter.highlightCode(language, "");
        const result = map.set(language, flag2);
      } catch (tmp7) {
        reportFailure(language, tmp7);
        flag2 = false;
      }
    }
  } else {
    return false;
  }
}
function finish(arg0, arg1) {
  if (null == arg1) {
    let tmp3 = closure_7;
  } else {
    tmp3 = validateHighlightSpans(arg0, arg1);
  }
  return tmp3;
}
let closure_20 = async function _highlightMobileCodeAsync(arg0) {
  if (c9 === 2) {
    c9 = 3;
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
      c9 = 2;
      if (0 === c8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_5 = tmp3;
          closure_4 = tmp7;
          closure_132_0 = closure_0;
          c6 = 1;
          asyncGeneratorStep = finish;
          closure_2 = closure_1;
          c8 = 2;
          c9 = 1;
          const obj5 = { value: require("syntaxHighlighter").highlightCodeAsync(closure_0, closure_1), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        c6 = 0;
        closure_133_13(closure_132_0, closure_7);
        c9 = 3;
        const obj6 = { value: closure_133_7, done: true };
        return obj6;
      } else if (arg0 === 1) {
        c9 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        c9 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        c6 = 0;
        c9 = 3;
        const obj = { value: asyncGeneratorStep(closure_2, value), done: true };
        return obj;
      }
    } catch (tmp22) {
      closure_7 = tmp22;
      if (tmp4 === c6) {
        c9 = tmp2;
        throw tmp22;
      } else {
        c8 = tmp;
      }
    }
  }
};
const useSyncExternalStore = fn(19).useSyncExternalStore;
const AppState = fn(17).AppState;
const CLASS_NAMES = fn(8568).CLASS_NAMES;
const mapped = CLASS_NAMES.map((item) => SyntaxHighlighter.CLASS_COLORS[item]);
let closure_7 = [];
const re8 = /^\s*$/;
const map = new Map();
const set = new Set();
let closure_11 = null;
const size = fn(2);
let result = size.fileFinishedImporting("modules/syntax_highlighting/native/MobileCodeHighlighter.tsx");

export const COLOR_BY_CLASS = mapped;
export { validateHighlightSpans };
export function toHighlightRuns(text, spans) {
  items = [];
  for (let num = 0; num < spans.length; num = num + 3) {
    let tmp2 = mapped[spans[num + 2]];
    if (null != tmp2) {
      let tmp4 = spans[num];
      let tmp5 = spans[num + 1];
      let atResult = items.at(-1);
      let className;
      if (atResult != null) {
        className = atResult.className;
      }
      if (className === tmp2) {
        if (re8.test(text.slice(atResult.end, tmp4))) {
          atResult.end = tmp5;
        }
      }
      let obj = { start: tmp4, end: tmp5, className: tmp2 };
      let arr = items.push(obj);
    }
  }
  return items;
}
export { hasMobileGrammars };
export function getLinearHighlightState(enabled, mobileGrammarsLoaded) {
  let str = "off";
  if (enabled) {
    let str2 = "loading";
    if (mobileGrammarsLoaded) {
      str2 = "on";
    }
    str = str2;
  }
  return str;
}
export function loadMobileGrammars() {
  let hasCodeHighlighterResult = syntaxHighlighter.hasCodeHighlighter();
  if (hasCodeHighlighterResult) {
    hasCodeHighlighterResult = !syntaxHighlighter.needsGrammarPack();
    const tmpResult = syntaxHighlighter;
  }
  if (hasCodeHighlighterResult) {
    let resolved = Promise.resolve(true);
  } else {
    if (tmpResult2.hasCodeHighlighter()) {
      if (closure_11 == null) {
        closure_11 = (function runGrammarLoad() {
          const self = this;
          const apply = closure_1_16.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
      }
      resolved = closure_11;
    } else {
      resolved = Promise.resolve(false);
    }
    tmpResult2 = syntaxHighlighter;
  }
  return resolved;
}
export function useMobileGrammarsLoaded() {
  return useSyncExternalStore(subscribeMobileGrammars, hasMobileGrammars);
}
export function useLinearHighlightLanguage(syntax_highlighting_file_preview, atResult, fileContents) {
  let tmp;
  if (null != fileContents) {
    if ("" !== fileContents) {
      if (obj.hasCodeHighlighter()) {
        const language = CodeBlockLanguageUtils.resolveLanguage(atResult);
        const tmp2Result = CodeBlockLanguageUtils;
        let tmp6;
        if (tmp2Result2.usesLinearHighlighter(language, { enabled: true })) {
          tmp6 = language;
        }
        tmp = tmp6;
        tmp2Result2 = LinearSyntaxHighlightingExperiment2;
      }
      obj = syntaxHighlighter;
    }
  }
  const LinearSyntaxHighlightingExperiment = LinearSyntaxHighlightingExperiment2.LinearSyntaxHighlightingExperiment;
  let tmp7;
  if (LinearSyntaxHighlightingExperiment.useConfig(obj2, obj3).enabled) {
    tmp7 = tmp;
  }
  return tmp7;
}
export { shipsLinearGrammar };
export function highlightMobileCode(linearHighlightLanguage, arg1) {
  _require = linearHighlightLanguage;
  closure_1 = arg1;
  let measureHighlightResult = require("LinearSyntaxHighlightingExperiment").measureHighlight("v2", "message", () => {
    try {
      const arr = finish(content, enabled(dependencyMap[5]).highlightCode(language, content));
      let tmp7 = null;
      if (arr.length > 0) {
        tmp7 = arr;
      }
      return tmp7;
    } catch (tmp8) {
      reportFailure(language, tmp8);
      return null;
    }
  });
  if (measureHighlightResult == null) {
    measureHighlightResult = closure_7;
  }
  return measureHighlightResult;
}
export function highlightMobileCodeAsync() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function highlightMessageCodeBlocks(content) {
  if (obj.hasCodeHighlighter()) {
    c1 = false;
    enabled(6850).walkAst(content, (type) => {
      if ("codeBlock" === type.type) {
        if (typeof type.content === "string") {
          if (typeof type.lang === "string") {
            const lang = type.lang;
          }
          let content = type.content;
          let tmp2;
          if (null != content) {
            if ("" !== content) {
              if (obj.hasCodeHighlighter()) {
                let language = CodeBlockLanguageUtils.resolveLanguage(lang);
                const tmp3Result = CodeBlockLanguageUtils;
                let tmp6;
                if (tmp3Result2.usesLinearHighlighter(language, { enabled: true })) {
                  tmp6 = language;
                }
                tmp2 = tmp6;
                tmp3Result2 = LinearSyntaxHighlightingExperiment2;
              }
              obj = syntaxHighlighter;
            }
          }
          if (null != tmp2) {
            c1 = true;
            if (enabled == null) {
              const LinearSyntaxHighlightingExperiment =
                LinearSyntaxHighlightingExperiment2.LinearSyntaxHighlightingExperiment;
              enabled = LinearSyntaxHighlightingExperiment.getConfig({
                location: "syntax_highlighting_message",
              }).enabled;
            }
            if (enabled) {
              let hasCodeHighlighterResult = syntaxHighlighter.hasCodeHighlighter();
              if (hasCodeHighlighterResult) {
                hasCodeHighlighterResult = !syntaxHighlighter.needsGrammarPack();
                const tmp10Result = syntaxHighlighter;
              }
              if (hasCodeHighlighterResult) {
                if (shipsLinearGrammar(tmp2)) {
                  language = tmp2;
                  content = type.content;
                  let measureHighlightResult = LinearSyntaxHighlightingExperiment2.measureHighlight(
                    "v2",
                    "message",
                    () => {
                      try {
                        const arr = finish(content, enabled(dependencyMap[5]).highlightCode(language, content));
                        let tmp7 = null;
                        if (arr.length > 0) {
                          tmp7 = arr;
                        }
                        return tmp7;
                      } catch (tmp8) {
                        reportFailure(language, tmp8);
                        return null;
                      }
                    },
                  );
                  if (measureHighlightResult == null) {
                    measureHighlightResult = closure_7;
                  }
                  type.highlightSpans = measureHighlightResult;
                  const tmp10Result5 = LinearSyntaxHighlightingExperiment2;
                }
              } else {
                let hasCodeHighlighterResult1 = syntaxHighlighter.hasCodeHighlighter();
                if (hasCodeHighlighterResult1) {
                  hasCodeHighlighterResult1 = !syntaxHighlighter.needsGrammarPack();
                  const tmp10Result7 = syntaxHighlighter;
                }
                if (hasCodeHighlighterResult1) {
                  const resolved = Promise.resolve(true);
                } else {
                  if (tmp10Result8.hasCodeHighlighter()) {
                    if (closure_11 == null) {
                      closure_11 = (function runGrammarLoad() {
                        const self = this;
                        const apply = closure_1_16.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      })();
                    }
                  } else {
                    const resolved1 = Promise.resolve(false);
                  }
                  tmp10Result8 = syntaxHighlighter;
                }
                const tmp10Result6 = syntaxHighlighter;
              }
            }
          }
        }
      }
    });
    return c1;
  } else {
    return false;
  }
  obj = enabled(8569);
}
