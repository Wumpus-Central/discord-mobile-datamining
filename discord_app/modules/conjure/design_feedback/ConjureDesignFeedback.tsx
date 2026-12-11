// discord_app/modules/conjure/design_feedback/ConjureDesignFeedback.tsx
import size from "../../../../_runtime/metro/00002__.js";

function labelConjureDesignTarget(target) {
  let obj = target;
  const trimmed = target.name.trim();
  let tmp2 = "Label";
  switch (target.role) {
    case "button":
      tmp2 = "Button";
      if (null == `Button`) {
        if ("" !== trimmed) {
          const obj2 = { kind: "", name: trimmed };
        }
        if ("" !== obj.role) {
          let tag = obj.role;
        } else {
          tag = obj.tag;
        }
        obj = { kind: tag, name: "" };
      } else {
        const obj3 = { kind: tmp2, name: trimmed };
        return obj3;
      }
      break;
    case "link":
      tmp2 = "Link";
      break;
    case "heading":
      tmp2 = "Heading";
      break;
    case "textbox":
      tmp2 = "Input";
      break;
    case "checkbox":
      tmp2 = "Checkbox";
      break;
    case "radio":
      tmp2 = "Radio";
      break;
    case "combobox":
      tmp2 = "Dropdown";
      break;
    case "slider":
      tmp2 = "Slider";
      break;
    case "switch":
      tmp2 = "Toggle";
      break;
    case "img":
      tmp2 = "Image";
      break;
    case "list":
      tmp2 = "List";
      break;
    case "listitem":
      tmp2 = "List item";
      break;
    case "tab":
      tmp2 = "Tab";
      break;
    case "menuitem":
      tmp2 = "Menu item";
      break;
    case "dialog":
      tmp2 = "Dialog";
      break;
    case "progressbar":
      tmp2 = "Progress bar";
      break;
    case "separator":
      tmp2 = "Divider";
      break;
    case "label":
      break;
    default:
      tmp2 = "Container";
      switch (obj.tag) {
        case "img":
          tmp2 = "Image";
          break;
        case "picture":
          tmp2 = "Image";
          break;
        case "svg":
          tmp2 = "Icon";
          break;
        case "video":
          tmp2 = "Video";
          break;
        case "canvas":
          tmp2 = "Canvas";
          break;
        case "p":
          tmp2 = "Text";
          break;
        case "span":
          tmp2 = "Text";
          break;
        case "strong":
          tmp2 = "Text";
          break;
        case "em":
          tmp2 = "Text";
          break;
        case "small":
          tmp2 = "Text";
          break;
        case "blockquote":
          tmp2 = "Text";
          break;
        case "code":
          tmp2 = "Text";
          break;
        case "li":
          tmp2 = "Text";
          break;
        case "form":
          tmp2 = "Form";
          break;
        case "ul":
          tmp2 = "List";
          break;
        case "ol":
          tmp2 = "List";
          break;
        case "table":
          tmp2 = "Table";
          break;
        case "header":
          tmp2 = "Header";
          break;
        case "footer":
          tmp2 = "Footer";
          break;
        case "nav":
          tmp2 = "Navigation";
          break;
        case "section":
          tmp2 = "Section";
          break;
        case "article":
          tmp2 = "Section";
          break;
        case "main":
          tmp2 = "Section";
          break;
        case "aside":
          tmp2 = "Section";
          break;
        case "figure":
          tmp2 = "Section";
          break;
        case "div":
          break;
        default:
          tmp2 = null;
      }
  }
}
const frozen = Object.freeze({ x: 0.5, y: 0.5 });
let c2 = "[conjure:selected] ";
let result = size.fileFinishedImporting("modules/conjure/design_feedback/ConjureDesignFeedback.tsx");

export const CONJURE_DESIGN_ANCHOR_CENTER = frozen;
export function conjureDesignAnchorFor(rect, arg1, arg2) {
  ({ width, height } = rect.rect);
  if (width >= 1) {
    if (height >= 1) {
      let point = { x: null, y: null };
      const _Math = Math;
      const _Math2 = Math;
      point.x = Math.min(1, Math.max(0, (arg1 - tmp) / width));
      const _Math3 = Math;
      const _Math4 = Math;
      point.y = Math.min(1, Math.max(0, (arg2 - tmp2) / height));
    }
    return point;
  }
  point = frozen;
}
export const CONJURE_DESIGN_COMMENT_MAX = 1000;
export function isConjureDesignCommentUsable(str) {
  return "" !== str.trim();
}
export function hitTestConjureDesignTargets(arg0, arg1, arg2) {
  let tmp = null;
  let num = Infinity;
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let rect = nextResult.rect;
    ({ x, y, width } = rect);
    let height = rect.height;
    if (width >= 1) {
      if (height >= 1) {
        if (arg1 >= x) {
          if (arg2 >= y) {
            if (arg1 <= x + width) {
              if (arg2 <= y + height) {
                let result = width * height;
                if (result < num) {
                  tmp = nextResult;
                  num = result;
                }
              }
            }
          }
        }
      }
    }
    continue;
  }
  return tmp;
}
export { labelConjureDesignTarget };
export function describeConjureDesignTarget(target) {
  items = [,];
  ({ kind: arr[0], name: arr[1] } = labelConjureDesignTarget(target));
  const found = items.filter((item) => "" !== item);
  return found.join(" ");
}
export function formatConjureDesignRemark(target, str) {
  items = [,];
  ({ kind: arr[0], name: arr[1] } = labelConjureDesignTarget(target));
  const found = items.filter((item) => "" !== item);
  const joined = found.join(": ");
  const items1 = ["<" + target.tag + ">"];
  if ("" !== target.role) {
    const _HermesInternal = HermesInternal;
    items1.push("role=" + target.role);
  }
  const trimmed = target.name.trim();
  if ("" !== trimmed) {
    const _HermesInternal2 = HermesInternal;
    items1.push('name="' + trimmed + '"');
  }
  if (tmp7) {
    const _HermesInternal3 = HermesInternal;
    items1.push('value="' + target.value + '"');
  }
  if (tmp9) {
    const _HermesInternal4 = HermesInternal;
    items1.push('path="' + target.path + '"');
  }
  if (null != target.marker) {
    const _HermesInternal5 = HermesInternal;
    items1.push('marker="' + target.marker + '"');
  }
  items1.push("at x=" + target.rect.x + " y=" + target.rect.y);
  items1.push("size " + target.rect.width + "x" + target.rect.height);
  items1.push("ref=" + target.ref);
  const joined1 = items1.join(" ");
  return "" + c2 + joined + " \u2014 " + joined1 + "\n" + str.trim();
}
export function parseConjureDesignRemark(content) {
  if (content.startsWith(c2)) {
    const index = content.indexOf("\n");
    let substr = content;
    if (-1 !== index) {
      substr = content.slice(0, index);
    }
    let str3 = "";
    if (-1 !== index) {
      str3 = content.slice(index + 1);
    }
    const substr1 = substr.slice(19);
    const index1 = substr1.indexOf(" \u2014 ");
    let str5 = substr1;
    if (-1 !== index1) {
      str5 = substr1.slice(0, index1);
    }
    const trimmed = str5.trim();
    let tmp6 = null;
    if ("" !== trimmed) {
      const obj = { label: trimmed, body: str3 };
      tmp6 = obj;
    }
    return tmp6;
  } else {
    return null;
  }
}
