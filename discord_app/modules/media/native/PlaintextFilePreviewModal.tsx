// discord_app/modules/media/native/PlaintextFilePreviewModal.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import CheckmarkSmallIcon2 from "../../../design/components/Icon/native/redesign/generated/CheckmarkSmallIcon.tsx";
import openPlaintextFilePreview from "openPlaintextFilePreview.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function closeModal() {
  ModalActionCreatorsDefault.popWithKey(openPlaintextFilePreview.PLAINTEXT_FILE_PREVIEW_MODAL_KEY);
}
function PlaintextFilePreviewContent(wordWrap) {
  ({ url, fileName, renderMarkdown } = wordWrap);
  const tmp = closure_11();
  const downloadedFile = fileContents(12149).useDownloadedFile(url, undefined);
  ({ fileContents, hadError } = downloadedFile);
  let tmp5 = !renderMarkdown;
  if (!renderMarkdown) {
    tmp5 = !hadError;
  }
  const obj = fileContents(12149);
  const parts = fileName.split(".");
  let tmp7 = null;
  const tmp2Result = fileContents(8572);
  if (tmp5) {
    tmp7 = fileContents;
  }
  const linearHighlightLanguage = tmp2Result.useLinearHighlightLanguage(
    "syntax_highlighting_file_preview",
    parts.at(-1),
    tmp7,
  );
  const atResult = parts.at(-1);
  [tmp10, dependencyMap] = noop.useState(null);
  items = [fileContents, linearHighlightLanguage];
  const effect = noop.useEffect(() => {
    closure_1 = async function _highlightContents(arg0) {
      closure_130_0 = closure_0;
      closure_130_1 = closure_1;
      await closure_2_0(8572).loadMobileGrammars();
      if (1 === tmp5) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          return { value, done: true };
        } else {
          if (value) {
            if (closure_131_0) {
              if (obj3.shipsLinearGrammar(closure_130_0)) {
                c4 = 2;
                c5 = 1;
                return {
                  value: fileContents(8572).highlightMobileCodeAsync(closure_130_0, closure_130_1),
                  done: false,
                };
              }
              obj3 = fileContents(8572);
            }
          }
          c5 = 3;
        }
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 !== 2) {
        closure_130_2 = value;
        if (closure_131_0) {
          tmp2({ contents: closure_130_1, spans: closure_130_2 });
        }
      }
      return value;
    };
    if (null != closure_1) {
      if (null != c0) {
        c0 = true;
        (function highlightContents(arg0, arg1) {
          const self = this;
          const apply = closure_1.apply;
          if (typeof apply === "unknown") {
            HermesBuiltin.applyArguments(self);
          } else {
            apply(self, arguments);
          }
        })(tmp, tmp2);
        return () => {
          c0 = false;
        };
      }
    }
  }, items);
  if (null != linearHighlightLanguage) {
    let contents;
    if (tmp10 != null) {
      contents = tmp10.contents;
    }
    if (contents === fileContents) {
      const spans = tmp10.spans;
    }
  }
  if (hadError) {
    const obj2 = { style: tmp.errorContainer, children: null };
    let obj3 = { variant: "body-md/normal", color: "text-muted", children: null };
    const intl = fileContents(1113).intl;
    obj3.children = intl.string(fileContents(1113).t.fEptJP);
    obj2.children = closure_8(fileContents(5762).Text, obj3);
    return closure_8(closure_7, obj2);
  } else if (null == fileContents) {
    const obj4 = { style: tmp.loadingContainer, children: closure_8(fileContents(6702).ActivityIndicator, {}) };
    return closure_8(closure_7, obj4);
  } else {
    const bytesLeftNotice = fileContents(12149).getBytesLeftNotice(downloadedFile.bytesLeft);
    const obj5 = {
      variant: "body-sm/normal",
      color: "text-default",
      style: tmp.code,
      selectable: true,
      children: null,
    };
    let tmp14 = fileContents;
    if (null != spans) {
      const obj6 = { text: fileContents, spans, maxRuns: 8192 };
      tmp14 = closure_8(fileContents(12150).HighlightedCodeText, obj6);
    }
    const items1 = [tmp14];
    let combined = null;
    if ("" !== bytesLeftNotice) {
      const _HermesInternal = HermesInternal;
      combined = "\n" + bytesLeftNotice;
    }
    items1[1] = combined;
    obj5.children = items1;
    const tmp28Result = closure_9(fileContents(5762).Text, obj5);
    if (wordWrap.wordWrap) {
      const obj8 = { style: null, contentContainerStyle: null, children: null };
      ({ scroller: obj7.style, scrollerContent: obj7.contentContainerStyle } = tmp);
      obj8.children = tmp28Result;
      let obj10 = obj8;
    } else {
      obj10 = { style: tmp.scroller, children: null };
      const obj11 = { horizontal: true, contentContainerStyle: tmp.scrollerContent, children: tmp28Result };
      obj10.children = closure_8(closure_6, obj11);
    }
    const tmp18Result = closure_8(closure_6, obj10);
    let tmp18Result2 = tmp18Result;
    if (renderMarkdown) {
      const obj12 = { fallback: tmp18Result, children: null };
      const obj13 = { style: null, contentContainerStyle: null, children: null };
      ({ scroller: obj9.style, scrollerContent: obj9.contentContainerStyle } = tmp);
      const obj14 = { text: fileContents, notice: bytesLeftNotice };
      obj13.children = closure_8(linearHighlightLanguage(12152), obj14);
      obj12.children = closure_8(closure_6, obj13);
      tmp18Result2 = closure_8(fileContents(12151).ErrorBoundary, obj12, url);
    }
    return tmp18Result2;
  }
  const tmp9 = _slicedToArray(noop.useState(null), 2);
}
get_ActivityIndicator = fn(17);
({ ScrollView: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const constants = { PREVIEW: "PREVIEW" };
const createStyles = fn(5244);
let obj2 = {
  container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  loadingContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  scroller: { flex: 1 },
  scrollerContent: null,
  code: null,
  errorContainer: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.scrollerContent = { padding: nativeDefault.space.PX_16 };
obj2.code = { fontFamily: fn(1082).Fonts.CODE_NORMAL };
let obj4 = { padding: nativeDefault.space.PX_16 };
obj2.errorContainer = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_16 };
let closure_11 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/media/native/PlaintextFilePreviewModal.tsx");

export default function PlaintextFilePreviewModal(url) {
  url = url.url;
  const str = url.fileName;
  first = undefined;
  _slicedToArray = undefined;
  let hasItem;
  let memo;
  const tmp = closure_11();
  dependencyMap = tmp;
  [first, _slicedToArray] = hasItem.useState(true);
  const MARKDOWN_LANGUAGES = url(12160).MARKDOWN_LANGUAGES;
  const parts = str.split(".");
  hasItem = MARKDOWN_LANGUAGES.has(parts.slice(-1)[0]);
  const tmp7 = _slicedToArray(hasItem.useState(true), 2);
  closure_6 = tmp7[1];
  let first1 = hasItem;
  if (hasItem) {
    first1 = tmp7[0];
  }
  items = [hasItem, first1, url, first];
  memo = obj.useMemo(() => {
    if (hasItem) {
      let obj = { label: null, trailingIndicator: null, action: null };
      const intl = util.intl;
      obj.label = intl.string(util.t.zstmkn);
      let CheckmarkSmallIcon;
      if (first1) {
        CheckmarkSmallIcon = CheckmarkSmallIcon2.CheckmarkSmallIcon;
      }
      obj.trailingIndicator = CheckmarkSmallIcon;
      obj.action = function action() {
        return closure_1_6((arg0) => !arg0);
      };
      items = [obj];
      let items1 = items;
    } else {
      items1 = [];
    }
    const items2 = [...items1];
    if (first1) {
      let items3 = [];
    } else {
      let obj2 = { label: null, trailingIndicator: null, action: null };
      const intl2 = util.intl;
      obj2.label = intl2.string(util.t.AMKNT1);
      let CheckmarkSmallIcon1;
      if (first) {
        CheckmarkSmallIcon1 = CheckmarkSmallIcon2.CheckmarkSmallIcon;
      }
      obj2.trailingIndicator = CheckmarkSmallIcon1;
      obj2.action = function action() {
        return closure_1_4((arg0) => !arg0);
      };
      items3 = [obj2];
    }
    let obj3 = { label: null, action: null };
    const intl3 = util.intl;
    obj3.label = intl3.string(util.t["1WjMbC"]);
    obj3.action = function action() {
      if (null == obj.isSuspiciousDownload(closure_1_0)) {
        str(dependencyMap[12]).openURL(closure_1_0);
        const obj3 = str(dependencyMap[12]);
      } else {
        str(dependencyMap[11]).show(closure_1_0);
        const obj2 = str(dependencyMap[11]);
      }
      obj = url(dependencyMap[10]);
    };
    items2[HermesBuiltin.arraySpread(items3, tmp9)] = obj3;
    return items2;
  }, items);
  let items1 = [str, memo, first1, tmp.container, url, first];
  const memo1 = obj.useMemo(() => {
    let obj = {};
    const obj2 = {
      title: str,
      headerLeft: NavigatorHeader.getHeaderCloseButton(closeModal),
      headerRight() {
        return memo(url(container[24]).ContextMenu, {
          items,
          children(ref) {
            const merged = Object.assign(ref, Object.assign({ ref: 0 }));
            const obj = { IconComponent: url(7913).MoreHorizontalIcon, accessibilityLabel: null, ref: null };
            const intl = url(1113).intl;
            obj.accessibilityLabel = intl.string(url(1113).t.PdRCRg);
            obj.ref = ref.ref;
            const merged1 = Object.assign(merged);
            return items(url(7919).HeaderActionButton, obj);
          },
        });
      },
      render() {
        const obj = {
          style: container.container,
          children: memo(PlaintextFilePreviewContent, { url, fileName, wordWrap, renderMarkdown }, url),
        };
        return memo(first1, obj);
      },
    };
    obj[constants.PREVIEW] = obj2;
    return obj;
  }, items1);
  return memo(url(12161).Modal, { screens: memo1, initialRouteName: constants.PREVIEW });
}
