// discord_app/modules/global_discovery/games/hooks/useVisibleTrendingGames.tsx
import GlobalUtils from "../../../../utils/GlobalUtils.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GameStore from "../../../games/GameStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
let closure_5 = [];
const size = fn(2);
let result = size.fileFinishedImporting("modules/global_discovery/games/hooks/useVisibleTrendingGames.tsx");

export default function useVisibleTrendingGames(games) {
  games = undefined;
  if (games != null) {
    games = games.games;
  }
  if (games == null) {
    games = closure_5;
  }
  let week;
  if (games != null) {
    week = games.week;
  }
  if (week == null) {
    week = null;
  }
  items = [stateFromStores];
  const items1 = [games];
  const stateFromStoresArray = games(week[5]).useStateFromStoresArray(
    items,
    () => games.map((game_id) => game.getGame(game_id.game_id)),
    items1,
  );
  const obj = games(week[5]);
  const items2 = [UserStore];
  stateFromStores = games(week[5]).useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let nsfwAllowed;
    if (currentUser != null) {
      nsfwAllowed = currentUser.nsfwAllowed;
    }
    return nsfwAllowed;
  });
  const items3 = [games, stateFromStoresArray, week, stateFromStores];
  return stateFromStoresArray.useMemo(() => {
    const mapped = games.map((entry, index) => {
      let tmp5 = null;
      if (obj.isGameDisplayable(stateFromStoresArray[index], stateFromStores)) {
        const obj2 = { entry, game: tmp, isNewRelease: null };
        let result = null != closure_1_1;
        if (result) {
          result = games(week[4]).isNewReleaseTrendingGame(
            entry.total_players_pct_change,
            tmp.firstReleaseDate,
            closure_1_1,
          );
          const tmp3Result = games(week[4]);
        }
        obj2.isNewRelease = result;
        tmp5 = obj2;
      }
      return tmp5;
    });
    return mapped.filter(GlobalUtils.isNotNullish);
  }, items3);
}
