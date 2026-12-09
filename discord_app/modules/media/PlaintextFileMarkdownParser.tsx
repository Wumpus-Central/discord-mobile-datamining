// discord_app/modules/media/PlaintextFileMarkdownParser.tsx
import findCodedLinks from "../coded_links/findCodedLinks.tsx";
import UnicodeSanitizationUtils from "../markup/UnicodeSanitizationUtils.tsx";
import MarkupLinkRule from "../markup/MarkupLinkRule.tsx";
import _modDef12082 from "../../../_runtime/metro/12082__.js";

require = fn;
function unmaskedLink(arr) {
  ({ attrs, children, markup } = arr);
  if ("autolink" === markup) {
    items = ["<"];
    items[HermesBuiltin.arraySpread(children, 1)] = ">";
    const element = { type: "element", tag: "span", attrs: {}, children: items };
    return element;
  } else {
    let str = "";
    if (null != attrs.title) {
      str = "";
      if ("" !== attrs.title) {
        str = "";
        if (attrs.title.length <= c3) {
          const _HermesInternal = HermesInternal;
          str = ' "' + attrs.title + '"';
        }
      }
    }
    let str4 = attrs.href;
    if (str4 == null) {
      str4 = "";
    }
    const _HermesInternal2 = HermesInternal;
    let str7 = "[";
    const combined = "](" + str4 + str + ")";
    if ("image" === markup) {
      str7 = "![";
    }
    const items1 = [str7];
    items1[HermesBuiltin.arraySpread(children, 1)] = combined;
    const element1 = { type: "element", tag: "span", attrs: {}, children: items1 };
    return element1;
  }
}
function createLinkNode(arr, destinationLength) {
  ({ attrs, children } = arr);
  let str = attrs.href;
  if (str == null) {
    str = "";
  }
  destinationLength.destinationLength = destinationLength.destinationLength - str.length;
  if (destinationLength.destinationLength < 0) {
    destinationLength.remaining = 0;
    const element = { type: "element", tag: "span", attrs: {}, children };
    return element;
  } else {
    const punycodeLinkResult = MarkupLinkRule.punycodeLink(str);
    if ("autolink" === arr.markup) {
      if (null == punycodeLinkResult) {
        let element1 = unmaskedLink(arr);
      } else {
        element1 = { type: "link", href: null, title: null, children: null };
        ({ target: obj6.href, displayTarget: obj6.title } = punycodeLinkResult);
        items = [punycodeLinkResult.displayTarget];
        element1.children = items;
      }
      return element1;
    } else {
      if (arr.text.length <= c3) {
        const title = attrs.title;
        let num;
        if (title != null) {
          num = title.length;
        }
        if (num == null) {
          num = 0;
        }
        if (num <= tmp17) {
          const tmp14Result = UnicodeSanitizationUtils;
          let displayTarget = UnicodeSanitizationUtils.sanitizeWhitespace(arr.text).trim();
          const str7 = UnicodeSanitizationUtils.sanitizeWhitespace(arr.text);
          let str2 = attrs.title;
          if (str2 == null) {
            str2 = "";
          }
          const tmp14Result6 = UnicodeSanitizationUtils;
          let trimmed = UnicodeSanitizationUtils.sanitizeWhitespace(str2).trim();
          if (null != punycodeLinkResult) {
            if (true !== arr.hasMath) {
              if (children.length <= 0) {
                const linkTextChecks = destinationLength.linkTextChecks;
                value = linkTextChecks.get(displayTarget);
                if (null == value) {
                  let isMatch = re5.test(UnicodeSanitizationUtils.sanitizeUnicodeConfusables(displayTarget));
                  if (!isMatch) {
                    isMatch = findCodedLinks.containsCodedLink(displayTarget);
                    const tmp14Result8 = findCodedLinks;
                  }
                  const linkTextChecks2 = destinationLength.linkTextChecks;
                  const result = linkTextChecks2.set(displayTarget, isMatch);
                  value = isMatch;
                  const tmp14Result7 = UnicodeSanitizationUtils;
                }
                if (!value) {
                  const linkTextChecks3 = destinationLength.linkTextChecks;
                  let value2 = linkTextChecks3.get(trimmed);
                  if (null == value2) {
                    let isMatch1 = re5.test(UnicodeSanitizationUtils.sanitizeUnicodeConfusables(trimmed));
                    if (!isMatch1) {
                      isMatch1 = findCodedLinks.containsCodedLink(trimmed);
                      const tmp14Result10 = findCodedLinks;
                    }
                    const linkTextChecks4 = destinationLength.linkTextChecks;
                    const result1 = linkTextChecks4.set(trimmed, isMatch1);
                    value2 = isMatch1;
                    const tmp14Result9 = UnicodeSanitizationUtils;
                  }
                  if (!value2) {
                    if ("" === trimmed) {
                      if ("" === displayTarget) {
                        displayTarget = punycodeLinkResult.displayTarget;
                      }
                      trimmed = displayTarget;
                    }
                    const element2 = { type: "link", href: punycodeLinkResult.target, title: trimmed, children: null };
                    let tmp10 = children;
                    if (children.length <= 0) {
                      const items1 = [punycodeLinkResult.displayTarget];
                      tmp10 = items1;
                    }
                    element2.children = tmp10;
                    return element2;
                  }
                }
              }
            }
          }
          return unmaskedLink(arr);
        }
      }
      return unmaskedLink(arr);
    }
  }
}
function closeMarkdownFrame(items, remaining) {
  const arr = items.pop();
  items[items.length - 1].text = items[items.length - 1].text + arr.text;
  if (true === arr.hasMath) {
    tmp2.hasMath = true;
  }
  const children = tmp2.children;
  const push = children.push;
  if (arr.hidden) {
    items = [];
    HermesBuiltin.arraySpread(arr.children, 0);
    HermesBuiltin.apply(items, children);
  } else {
    if ("a" === arr.tag) {
      let element1 = createLinkNode(arr, remaining);
    } else if (set.has(arr.tag)) {
      const element = { type: "element", tag: null, attrs: null, children: null, loose: null, align: null };
      ({ tag: obj2.tag, attrs: obj2.attrs, children: obj2.children, loose: obj2.loose, align: obj2.align } = arr);
      element1 = element;
    } else {
      element1 = { type: "element", tag: "span", attrs: {}, children: arr.children };
    }
    push(element1);
  }
}
function parseMarkdownTokens(parsed, remaining, arg2) {
  let length;
  let num = arg2;
  if (arg2 === undefined) {
    num = 0;
  }
  items = [{ tag: "", attrs: {}, children: [], text: "", markup: "" }];
  if (0 < parsed.length) {
    let num3 = 0;
    if (remaining.remaining > 0) {
      while (true) {
        remaining.remaining = remaining.remaining - 1;
        let element = parsed[num3];
        let tmp = items[items.length - 1];
        if (1 !== element.nesting) {
          if (-1 !== element.nesting) {
            switch (element.type) {
              case "inline":
                let children = tmp.children;
                let push2 = children.push;
                let children1 = element.children;
                if (children1 == null) {
                  children1 = [];
                }
                let items1 = [];
                let arraySpreadResult = HermesBuiltin.arraySpread(
                  parseMarkdownTokens(children1, remaining, num + items.length - 1),
                  0,
                );
                let applyResult = HermesBuiltin.apply(items1, children);
                break;
              case "text":
                let children2 = tmp.children;
                let arr = children2.push(element.content);
                let sum = tmp.text + element.content;
                tmp.text = sum;
                break;
              case "text_special":
                children2 = tmp.children;
                arr = children2.push(element.content);
                sum = tmp.text + element.content;
                tmp.text = sum;
                break;
              case "code_inline":
                let children3 = tmp.children;
                let obj2 = { type: "inlineCode", content: element.content };
                let arr2 = children3.push(obj2);
                tmp.text = tmp.text + element.content;
                break;
              case "math_inline":
                let children4 = tmp.children;
                let obj3 = { type: "inlineMath", content: element.content, display: null };
                let tmp20 = "math_inline_double" === element.type;
                obj3.display = tmp20;
                let arr3 = children4.push(obj3);
                let sum1 = tmp.text + element.content;
                tmp.text = sum1;
                tmp.hasMath = true;
                break;
              case "math_inline_double":
                children4 = tmp.children;
                obj3 = { type: "inlineMath", content: element.content, display: null };
                tmp20 = "math_inline_double" === element.type;
                obj3.display = tmp20;
                arr3 = children4.push(obj3);
                sum1 = tmp.text + element.content;
                tmp.text = sum1;
                tmp.hasMath = true;
                break;
              case "fence":
                let children5 = tmp.children;
                let str4 = element.info;
                let str5 = str4.trim();
                let tmp15 = /\s+/;
                let parts = str5.split(tmp15);
                let first = parts[0];
                let tmp18;
                if ("" !== first) {
                  tmp18 = first;
                }
                let obj4 = { type: "codeBlock", language: tmp18, content: element.content };
                let arr4 = children5.push(obj4);
                break;
              case "code_block":
                children5 = tmp.children;
                str4 = element.info;
                str5 = str4.trim();
                tmp15 = /\s+/;
                parts = str5.split(tmp15);
                first = parts[0];
                tmp18 = undefined;
                if ("" !== first) {
                  tmp18 = first;
                }
                obj4 = { type: "codeBlock", language: tmp18, content: element.content };
                arr4 = children5.push(obj4);
                break;
              case "math_block":
                let children6 = tmp.children;
                let obj5 = { type: "mathBlock", content: element.content };
                let arr5 = children6.push(obj5);
                break;
              case "softbreak":
                let children7 = tmp.children;
                let arr6 = children7.push(" ");
                tmp.text = tmp.text + " ";
                break;
              case "hardbreak":
                let children8 = tmp.children;
                let arr7 = children8.push({ type: "br" });
                tmp.text = tmp.text + " ";
                break;
              case "hr":
                let children9 = tmp.children;
                let arr8 = children9.push({ type: "hr" });
                break;
              case "image":
                let content = element.content;
                let children10 = tmp.children;
                let push = children10.push;
                if (items.some((tag) => "a" === tag.tag)) {
                  let arr9 = push(content);
                  tmp.text = tmp.text + content;
                } else {
                  let str2 = element.attrGet("src");
                  if (str2 == null) {
                    str2 = "";
                  }
                  let obj6 = { href: String(str2), title: null };
                  let str3 = element.attrGet("title");
                  if (str3 == null) {
                    str3 = "";
                  }
                  let obj7 = { tag: "a", attrs: null, children: null, text: null, markup: "image" };
                  obj6.title = String(str3);
                  obj7.attrs = obj6;
                  if ("" !== content) {
                    let items2 = [content];
                    let items3 = items2;
                  } else {
                    items3 = [];
                  }
                  obj7.children = items3;
                  obj7.text = content;
                  let arr10 = push(createLinkNode(obj7, remaining));
                }
                break;
              default:
                if ("" !== element.content) {
                  let children11 = tmp.children;
                  let arr11 = children11.push(element.content);
                  tmp.text = tmp.text + element.content;
                }
            }
          } else if (items.length > 1) {
            let tmp41 = closeMarkdownFrame(items, remaining);
          }
          let sum2 = num3 + 1;
          if (sum2 >= parsed.length) {
            break;
          } else {
            num3 = sum2;
            if (remaining.remaining <= 0) {
              break;
            }
          }
        } else {
          if (num + items.length >= 99) {
            remaining.remaining = 0;
            break;
          } else {
            let tmp3 = "p" === element.tag && !element.hidden && "li" === tmp.tag && items.length >= 2;
            if (tmp3) {
              items[items.length - 2].loose = true;
            }
            let obj = { tag: null, attrs: null, children: null, text: "", markup: null, align: null, hidden: null };
            ({ tag: obj.tag, attrs } = element);
            if (attrs == null) {
              attrs = [];
            }
            obj.attrs = Object.fromEntries(
              attrs.map((item) => {
                [tmp, tmp2] = item;
                items = [tmp, String(tmp2)];
                return items;
              }),
            );
            obj.children = [];
            obj.markup = element.markup;
            if ("th" === element.tag) {
              let str = element.attrGet("style");
              let match = null;
              if (typeof str === "string") {
                match = str.match(/text-align:\s*(left|center|right)/);
              }
              let tmp6;
              if (null != match) {
                tmp6 = match[1];
              }
              let tmp4 = tmp6;
            }
            obj.align = tmp4;
            obj.hidden = element.hidden;
            let arr12 = items.push(obj);
          }
          break;
        }
        break;
      }
    }
  }
  if (items.length > 1) {
    do {
      let tmp36 = closeMarkdownFrame(items, remaining);
      length = items.length;
    } while (length > 1);
  }
  if (remaining.remaining <= 0) {
    const children12 = items[0].children;
    children12.push("\u2026");
  }
  return items[0].children;
}
function limitMarkdownText(children, remaining) {
  let num = 0;
  if (0 < children.length) {
    while (remaining.remaining > 0) {
      let element = children[num];
      if (typeof element !== "string") {
        if ("link" === element.type) {
          let sum = element.href.length + element.title.length;
          if (sum >= remaining.remaining) {
            children[num] = "\u2026";
            children.length = num + 1;
            remaining.remaining = 0;
          } else {
            remaining.remaining = remaining.remaining - sum;
          }
        }
      }
      if (typeof element === "string") {
        let arr = element;
        if (typeof element !== "string") {
          let str = "";
          if ("content" in element) {
            str = element.content;
          }
          arr = str;
        }
        let text = arr;
        if (arr.length > remaining.remaining) {
          text = `${arr.slice(0, remaining.remaining - 1)}…`;
        }
        remaining.remaining = remaining.remaining - text.length;
        if (typeof element === "string") {
          children[num] = text;
        } else if ("content" in element) {
          element.content = text;
        }
      } else if ("element" === element.type) {
        let tmp4 = limitMarkdownText(element.children, remaining);
      }
      num = num + 1;
    }
    children.length = num;
  }
}
let closure_2 = new _modDef12082({ html: false, linkify: false, typographer: false }).use(fn(12087).dollarmathPlugin, {
  allow_space: false,
  allow_digits: false,
  allow_labels: false,
});
let c3 = 1024;
const set = new Set([
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "ul",
  "ol",
  "li",
  "em",
  "strong",
  "s",
  "blockquote",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
]);
const re5 = /(?:https?|steam):\/\/[^\s<]/i;
const size = fn(2);
let result = size.fileFinishedImporting("modules/media/PlaintextFileMarkdownParser.tsx");

export function parseMarkdownPreview(text) {
  const obj = { remaining: 5000, linkTextChecks: null, destinationLength: 65536 };
  const parsed = closure_2.parse(text, {});
  obj.linkTextChecks = new Map();
  const tmp3 = parseMarkdownTokens(parsed, obj);
  limitMarkdownText(tmp3, { remaining: 65536 });
  return tmp3;
}
