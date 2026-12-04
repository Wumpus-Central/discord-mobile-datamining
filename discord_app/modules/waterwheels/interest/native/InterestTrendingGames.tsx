// discord_app/modules/waterwheels/interest/native/InterestTrendingGames.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5218);
let obj2 = { content: { paddingHorizontal: nativeDefault.space.PX_16 }, title: null };
let obj3 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.title = { paddingBottom: nativeDefault.space.PX_8 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestTrendingGames.tsx");

export default function InterestTrendingGames(arg0) {
  ({ selection: require, onGamePress: importDefault } = arg0);
  let found;
  const tmp = closure_6();
  ({ rows, loading, error } = require("useGlobalDiscoveryTrendingGames")());
  const mapped = rows.map((game) => game.game);
  found = mapped.filter(require("WidgetUtils").isGameAllowedInGameWidgets);
  let obj = { style: tmp.content, children: null };
  let obj2 = { variant: "body-sm/semibold", color: "text-muted", style: tmp.title, children: null };
  const intl = require("util").intl;
  obj2.children = intl.string(require("util").t.TsWCdW);
  items = [closure_4(require("Text/Text").Heading, obj2), , , ,];
  let tmp8Result = loading;
  if (loading) {
    const obj3 = { variant: "body-sm/normal", color: "text-muted", children: null };
    const intl2 = require("util").intl;
    obj3.children = intl2.string(require("util").t.ZTNur7);
    tmp8Result = closure_4(require("Text/Text").Text, obj3);
  }
  items[1] = tmp8Result;
  let tmp8Result3 = null != error;
  if (tmp8Result3) {
    const obj4 = { variant: "body-sm/normal", color: "text-muted", children: null };
    const intl3 = require("util").intl;
    obj4.children = intl3.string(require("../../Waterwheels.messages.js")["+np3yH"]);
    tmp8Result3 = closure_4(require("Text/Text").Text, obj4);
  }
  items[2] = tmp8Result3;
  let tmp8Result4 = !loading;
  if (!loading) {
    tmp8Result4 = null == error;
  }
  if (tmp8Result4) {
    tmp8Result4 = 0 === found.length;
  }
  if (tmp8Result4) {
    const obj5 = { variant: "body-sm/normal", color: "text-muted", children: null };
    const intl4 = require("util").intl;
    obj5.children = intl4.string(require("../../Waterwheels.messages.js").V7UsE0);
    tmp8Result4 = closure_4(require("Text/Text").Text, obj5);
  }
  items[3] = tmp8Result4;
  items[4] = found.map((game, index) => {
    const obj = { label: game.name, icon: null, start: null, end: null, checked: null, onPress: null };
    const obj2 = { game, size: require("native").space.PX_24, fallback: "placeholder" };
    obj.icon = closure_1_4(require("GameActivityIcon"), obj2);
    obj.start = 0 === index;
    obj.end = index === found.length - 1;
    obj.checked = game.includes(game.id);
    obj.onPress = function onPress() {
      return importDefault(game.id);
    };
    return closure_1_4(require("TableCheckboxRow").TableCheckboxRow, obj, game.id);
  });
  obj.children = items;
  return closure_5(View, obj);
}
