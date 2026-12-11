// discord_app/modules/syntax_highlighting/native/HighlightedCodeText.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import MobileCodeHighlighter from "MobileCodeHighlighter.tsx";
import SyntaxHighlighter from "../../../../discord_common/js/packages/syntax-highlighting/SyntaxHighlighter.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const Text = fn(17).Text;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
const obj2 = {
  comment: { color: nativeDefault.colors.TEXT_CODE_COMMENT },
  string: null,
  escape: null,
  number: null,
  keyword: null,
  operator: null,
  title: null,
  decorator: null,
  namespace: null,
  builtin: null,
  error: null,
};
const obj3 = { color: nativeDefault.colors.TEXT_CODE_COMMENT };
obj2.string = { color: nativeDefault.colors.TEXT_CODE_STRING };
const obj4 = { color: nativeDefault.colors.TEXT_CODE_STRING };
obj2.escape = { color: nativeDefault.colors.TEXT_CODE_ESCAPE };
const obj5 = { color: nativeDefault.colors.TEXT_CODE_ESCAPE };
obj2.number = { color: nativeDefault.colors.TEXT_CODE_NUMBER };
const obj6 = { color: nativeDefault.colors.TEXT_CODE_NUMBER };
obj2.keyword = { color: nativeDefault.colors.TEXT_CODE_KEYWORD };
const obj7 = { color: nativeDefault.colors.TEXT_CODE_KEYWORD };
obj2.operator = { color: nativeDefault.colors.TEXT_CODE_OPERATOR };
const obj8 = { color: nativeDefault.colors.TEXT_CODE_OPERATOR };
obj2.title = { color: nativeDefault.colors.TEXT_CODE_TITLE };
const obj9 = { color: nativeDefault.colors.TEXT_CODE_TITLE };
obj2.decorator = { color: nativeDefault.colors.TEXT_CODE_DECORATOR };
const obj10 = { color: nativeDefault.colors.TEXT_CODE_DECORATOR };
obj2.namespace = { color: nativeDefault.colors.TEXT_CODE_NAMESPACE };
const obj11 = { color: nativeDefault.colors.TEXT_CODE_NAMESPACE };
obj2.builtin = { color: nativeDefault.colors.TEXT_CODE_BUILTIN };
const obj12 = { color: nativeDefault.colors.TEXT_CODE_BUILTIN };
obj2.error = { color: nativeDefault.colors.TEXT_CODE_ERROR };
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/syntax_highlighting/native/HighlightedCodeText.tsx");

export function HighlightedCodeText(text) {
  text = text.text;
  require = text;
  const spans = text.spans;
  let num = text.maxRuns;
  if (num === undefined) {
    num = 384;
  }
  let tmp = closure_5();
  closure_3 = tmp;
  items = [num, spans, tmp, text];
  return num.useMemo(() => {
    const toHighlightRunsResult = MobileCodeHighlighter.toHighlightRuns(text, spans);
    let mapped = text;
    if (0 !== toHighlightRunsResult.length) {
      mapped = text;
      if (toHighlightRunsResult.length <= num) {
        const tmpResult = SyntaxHighlighter;
        mapped = SyntaxHighlighter.segment(text, toHighlightRunsResult).map((item, index) => {
          ({ text, className } = item);
          let tmp = text;
          if (null != className) {
            const obj = { style: closure_1_3[className], children: text };
            tmp = (
              <closure_3 key={index} style={closure_1_3[className]}>
                {text}
              </closure_3>
            );
          }
          return tmp;
        });
        const segmentResult = SyntaxHighlighter.segment(text, toHighlightRunsResult);
      }
    }
    return mapped;
  }, items);
}
