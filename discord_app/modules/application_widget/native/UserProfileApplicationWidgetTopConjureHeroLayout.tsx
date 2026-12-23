// discord_app/modules/application_widget/native/UserProfileApplicationWidgetTopConjureHeroLayout.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import resolvedValuesFromUserApplicationIdentityProfile from "../../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import ApplicationWidgetMarkupUtils from "../ApplicationWidgetMarkupUtils.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function getPlainText(surrogate) {
  if (Array.isArray(surrogate)) {
    const mapped = surrogate.map(getPlainText);
    let str = mapped.join("");
  } else {
    if (typeof surrogate.surrogate === "string") {
      if ("" !== surrogate.surrogate) {
        str = surrogate.surrogate;
      }
    }
    if (typeof surrogate.content === "string") {
      str = surrogate.content;
    } else {
      str = "";
      if (null != surrogate.content) {
        str = getPlainText(surrogate.content);
      }
    }
  }
  return str;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  root: { gap: nativeDefault.space.PX_12 },
  heroRow: null,
  heroRowReverse: null,
  heroBanner: null,
  heroText: null,
  thumbnailSm: null,
  thumbnailLg: null,
  thumbnailBanner: null,
};
let obj3 = { gap: nativeDefault.space.PX_12 };
obj2.heroRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
obj2.heroRowReverse = { flexDirection: "row-reverse" };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
obj2.heroBanner = { flexDirection: "column", alignItems: "stretch", gap: nativeDefault.space.PX_16 };
let obj5 = { flexDirection: "column", alignItems: "stretch", gap: nativeDefault.space.PX_16 };
obj2.heroText = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_8 };
let size = {
  width: 80,
  height: 80,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.thumbnailSm = size;
const size1 = {
  width: 120,
  height: 120,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.thumbnailLg = size1;
let obj6 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_8 };
obj2.thumbnailBanner = {
  width: "100%",
  aspectRatio: 1.7777777777777777,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting(
  "modules/application_widget/native/UserProfileApplicationWidgetTopConjureHeroLayout.tsx",
);

export default function UserProfileApplicationWidgetTopConjureHeroLayout(resolveFieldValue) {
  resolveFieldValue = resolveFieldValue.resolveFieldValue;
  ({ numberFormat: importDefault, disableInteraction } = resolveFieldValue);
  ({ header, topConfig } = resolveFieldValue);
  if (disableInteraction === undefined) {
    disableInteraction = false;
  }
  let flag = resolveFieldValue.showSkeletons;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_6();
  let Text = resolveFieldValue;
  let obj = disableInteraction;
  const emojiOverflowStyle = resolveFieldValue(disableInteraction[5]).useEmojiOverflowStyle("heading-lg/medium");
  let obj2 = resolveFieldValue(disableInteraction[5]);
  const hero = topConfig.components.hero;
  let fields;
  const emojiOverflowStyle1 = resolveFieldValue(disableInteraction[5]).useEmojiOverflowStyle("body-sm/normal");
  if (hero != null) {
    fields = hero.fields;
  }
  let str;
  if (fields != null) {
    if (fields.thumbnail_size != null) {
      str = iter.value;
    }
  }
  if (str == null) {
    str = "lg";
  }
  let str2;
  if (fields != null) {
    if (fields.thumbnail_position != null) {
      str2 = iter2.value;
    }
  }
  if (str2 == null) {
    str2 = "right";
  }
  let thumbnail;
  if (fields != null) {
    thumbnail = fields.thumbnail;
  }
  let fieldValue = null;
  if (null != thumbnail) {
    items = [Text(obj[6]).ResolvedValueType.MEDIA];
    fieldValue = resolveFieldValue(thumbnail, items);
  }
  let tmp7 = null != thumbnail;
  if (tmp7) {
    tmp7 = null != fieldValue || flag;
    const tmp8 = null != fieldValue || flag;
  }
  let title;
  if (fields != null) {
    title = fields.title;
  }
  function renderFieldText(caption, linkVariant) {
    if (null == caption) {
      return { kind: "none" };
    } else {
      const iter = resolvedValuesFromUserApplicationIdentityProfile.resolveConjureTextField(caption, resolveFieldValue);
      if (null == iter) {
        return flag ? { kind: "skeleton" } : { kind: "none" };
      } else {
        if (typeof iter.value === "number") {
          let formatResult = importDefault.format(iter.value);
        } else {
          formatResult = iter.value;
        }
        const tmp11Result = ApplicationWidgetMarkupUtils;
        if (disableInteraction) {
          let result = tmp11Result.parseApplicationWidgetTextToAST(formatResult);
          const _Array = Array;
          if (Array.isArray(result)) {
            result = result.map(getPlainText);
            let str2 = result.join("");
          } else {
            if (typeof result.surrogate === "string") {
            }
            if (typeof result.content === "string") {
            } else {
              str2 = "";
              if (null != result.content) {
                const content = result.content;
                const _Array2 = Array;
                if (Array.isArray(content)) {
                  const mapped = content.map(getPlainText);
                  let str = mapped.join("");
                } else {
                  if (typeof content.surrogate === "string") {
                  }
                  if (typeof content.content === "string") {
                  } else {
                    str = "";
                    if (null != content.content) {
                      str = getPlainText(content.content);
                    }
                  }
                }
              }
            }
          }
        } else {
          const obj = { linkVariant };
          const obj2 = { kind: "text", content: tmp11Result.parseApplicationWidgetText(formatResult, obj) };
          return obj2;
        }
      }
    }
  }
  const renderFieldTextResult = renderFieldText(title, "heading-lg/medium");
  let caption;
  if (fields != null) {
    caption = fields.caption;
  }
  let content = renderFieldText(caption, "body-sm/normal");
  if ("banner" === str) {
    let thumbnailBanner = tmp.thumbnailBanner;
  } else {
    thumbnailBanner = "sm" === str ? tmp.thumbnailSm : tmp.thumbnailLg;
  }
  if ("none" === renderFieldTextResult.kind) {
    if ("none" === content.kind) {
      const widgetName = resolveFieldValue.widgetName;
    }
  }
  if (!tmp7) {
    if ("none" === renderFieldTextResult.kind) {
      let tmp14Result = null;
    }
    return tmp14Result;
  }
  const obj4 = { style: tmp.root, children: null };
  const items1 = [header];
  if ("banner" === str) {
    let heroBanner = tmp.heroBanner;
  } else {
    heroBanner = [tmp.heroRow, "right" === str2 && tmp.heroRowReverse];
  }
  let obj5 = { style: heroBanner, children: null };
  if (!tmp7) {
    const items2 = [tmp7];
    if ("none" === renderFieldTextResult.kind) {
      if ("none" === content.kind) {
        items2[1] = null;
        obj5.children = items2;
        items1[1] = closure_5(tmp15, obj5);
        obj4.children = items1;
        tmp14Result = closure_5(tmp15, obj4);
      }
    }
    const obj6 = { style: tmp.heroText, children: null };
    if ("text" === renderFieldTextResult.kind) {
      const obj7 = {
        variant: "heading-lg/medium",
        color: "text-default",
        lineClamp: 2,
        style: emojiOverflowStyle,
        children: renderFieldTextResult.content,
      };
      let tmp22 = closure_4(Text(obj[10]).Heading, obj7);
    } else {
      tmp22 = null;
      if ("skeleton" === renderFieldTextResult.kind) {
        tmp22 = closure_4(Text(obj[9]).TextSkeleton, { variant: "heading-lg/medium" });
      }
    }
    const items3 = [tmp22];
    if ("text" === content.kind) {
      Text = Text(obj[10]).Text;
      obj = {
        variant: "body-sm/normal",
        color: "text-subtle",
        lineClamp: 2,
        style: emojiOverflowStyle1,
        children: null,
      };
      content = content.content;
      obj.children = content;
      let tmp25 = closure_4(Text, obj);
    } else {
      tmp25 = null;
      if ("skeleton" === content.kind) {
        tmp25 = closure_4(Text(obj[9]).TextSkeleton, { variant: "body-sm/normal" });
      }
    }
    items3[1] = tmp25;
    obj6.children = items3;
    closure_5(tmp15, obj6);
  } else if (null != fieldValue) {
    const obj8 = { source: null, style: null, resizeMode: "cover", accessibilityLabel: null };
    const obj9 = { uri: null };
    fieldValue = fieldValue.media.url;
    obj9.uri = fieldValue;
    obj8.source = obj9;
    obj8.style = thumbnailBanner;
    obj8.accessibilityLabel = widgetName;
    let tmp17 = closure_4(require("FastImage"), obj8);
  } else {
    const obj10 = { style: thumbnailBanner };
    tmp17 = closure_4(Text(obj[9]).ImageSkeleton, obj10);
  }
  const obj3 = resolveFieldValue(disableInteraction[5]);
}
