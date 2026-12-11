// === Module 13374: GameMentionSearchBar ===

// Module 13374 (GameMentionSearchBar)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import Text_Text from "Text/Text" /* 5759 */;
import GameControllerIcon from "GameControllerIcon" /* 7914 */;
import Form from "Form" /* 8242 */;
import useGameMentionSearchBarHeight from "useGameMentionSearchBarHeight" /* 13359 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5238);
let obj = { container: { backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND }, headerRow: null, icon: null, description: null, divider: null };
const obj3 = { backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND };
obj.headerRow = { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: fn(13359).GAME_MENTION_SEARCH_BAR_HEADER_PADDING_VERTICAL };
obj.icon = { marginRight: 12 };
const obj4 = { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: fn(13359).GAME_MENTION_SEARCH_BAR_HEADER_PADDING_VERTICAL };
obj.description = { paddingHorizontal: 16, paddingBottom: fn(13359).GAME_MENTION_SEARCH_BAR_DESCRIPTION_PADDING_BOTTOM };
let obj5 = { paddingHorizontal: 16, paddingBottom: fn(13359).GAME_MENTION_SEARCH_BAR_DESCRIPTION_PADDING_BOTTOM };
obj.divider = { marginLeft: 0, backgroundColor: nativeDefault.colors.MOBILE_COMMAND_BAR_DIVIDER };
let closure_5 = createStyles.createStyles(obj);
let obj6 = { marginLeft: 0, backgroundColor: nativeDefault.colors.MOBILE_COMMAND_BAR_DIVIDER };
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_mentions/native/GameMentionSearchBar.tsx");

export default noop.memo(function GameMentionSearchBar(error) {
  error = error.error;
  const tmp = closure_5();
  const obj = { style: tmp.container, children: null };
  const obj2 = { style: tmp.headerRow, children: null };
  items = [React3(GameControllerIcon.GameControllerIcon, { size: "sm", style: tmp.icon }), React3(Text_Text.Text, { variant: useGameMentionSearchBarHeight.GAME_MENTION_SEARCH_BAR_TITLE_VARIANT, color: "mobile-text-heading-primary", children: "@game" })];
  obj2.children = items;
  const items1 = [React4(View, obj2), ];
  const obj5 = { style: tmp.description, variant: useGameMentionSearchBarHeight.GAME_MENTION_SEARCH_BAR_DESCRIPTION_VARIANT, color: null, children: null };
  let str = "text-muted";
  if (error) {
    str = "text-feedback-critical";
  }
  obj5.color = str;
  const intl = util.intl;
  const t = util.t;
  const obj6 = { accessible: true, accessibilityRole: "header", children: null };
  obj5.children = intl.string(error ? t.Amioqg : t["1kR88y"]);
  items1[1] = React3(Text_Text.Text, obj5);
  obj6.children = items1;
  const items2 = [React4(View, obj6), React3(Form.FormDivider, { style: tmp.divider })];
  obj.children = items2;
  return React4(View, obj);
});