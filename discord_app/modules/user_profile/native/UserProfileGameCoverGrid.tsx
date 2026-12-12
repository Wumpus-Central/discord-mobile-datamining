// discord_app/modules/user_profile/native/UserProfileGameCoverGrid.tsx
import noop from "../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5244);
const obj2 = {
  grid: { flexDirection: "row", flexWrap: "wrap", gap: fn(14986).GAME_COVER_GRID_GAP },
  cover: { flexGrow: 1 },
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileGameCoverGrid.tsx");

export default function UserProfileGameCoverGrid(coverWidth) {
  coverWidth = coverWidth.coverWidth;
  ({ renderCover: dependencyMap, disableInteraction } = coverWidth);
  ({ games, columns } = coverWidth);
  const tmp = closure_7();
  noop = tmp;
  const expandableItems = coverWidth(15042).useExpandableItems(games, 2 * columns);
  const visibleItems = expandableItems.visibleItems;
  items = [tmp.cover, coverWidth];
  ({ hiddenCount, expanded, toggleExpanded } = expandableItems);
  const style = noop.useMemo(() => {
    items = [cover.cover, { flexBasis: coverWidth - 1, maxWidth: coverWidth }];
    return items;
  }, items);
  const obj = coverWidth(15042);
  const tmp2 = coverWidth;
  const children = [
    closure_4(style, {
      style: tmp.grid,
      children: visibleItems.map((gameId) => React4(View, { style, children: dependencyMap(gameId) }, gameId.gameId)),
    }),
  ];
  let tmp7Result = !disableInteraction;
  if (!disableInteraction) {
    const obj3 = { expanded, hiddenCount, onPress: toggleExpanded };
    tmp7Result = closure_4(tmp2(15042).WidgetViewMoreButton, obj3);
  }
  children[1] = tmp7Result;
  return closure_6(closure_5, { children });
}
