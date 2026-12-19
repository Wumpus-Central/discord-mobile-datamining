// discord_app/modules/orbs_arcade/native/OrbsArcadeRewardUnlockedSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import OrbsArcadeStore from "../OrbsArcadeStore.tsx";

const require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5299);
let obj2 = { chain: { marginHorizontal: nativeDefault.space.PX_8 } };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/orbs_arcade/native/OrbsArcadeRewardUnlockedSheet.tsx");

export default function OrbsArcadeRewardUnlockedSheet(gameId) {
  gameId = gameId.gameId;
  let stateFromStores1;
  ({ surface, unlockedRewardIds } = gameId);
  const tmp = closure_7();
  items = [OrbsArcadeStore];
  const items1 = [gameId];
  const stateFromStores = gameId(stateFromStores1[6]).useStateFromStores(
    items,
    () => OrbsArcadeStore.getGame(gameId),
    items1,
  );
  const obj = gameId(stateFromStores1[6]);
  const items2 = [OrbsArcadeStore];
  const items3 = [gameId];
  stateFromStores1 = gameId(stateFromStores1[6]).useStateFromStores(
    items2,
    () => OrbsArcadeStore.getGameStateForGame(gameId),
    items3,
  );
  const obj2 = gameId(stateFromStores1[6]);
  const items4 = [OrbsArcadeStore];
  const stateFromStores2 = gameId(stateFromStores1[6]).useStateFromStores(
    items4,
    () => ownedRewardSkuIds.ownedRewardSkuIds,
  );
  let rewards;
  if (stateFromStores != null) {
    rewards = stateFromStores.rewards;
  }
  const items5 = [rewards, stateFromStores1, stateFromStores2];
  const memo = stateFromStores2.useMemo(() => {
    let flag;
    if (stateFromStores != null) {
      const rewards = stateFromStores.rewards;
      flag = rewards.every((item) => {
        const orbsArcadeRewardStatus = gameId(stateFromStores1[7]).getOrbsArcadeRewardStatus(
          item,
          closure_1_2,
          stateFromStores2,
        );
        return orbsArcadeRewardStatus !== gameId(stateFromStores1[8]).OrbsArcadeRewardStatus.LOCKED;
      });
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  }, items5);
  if (null == stateFromStores) {
    return null;
  } else {
    const length = tmp2(tmp3[7]).getOrbsArcadeClaimableRewards(stateFromStores.rewards, stateFromStores1).length;
    let str = stateFromStores.name;
    if (str == null) {
      str = "";
    }
    const obj4 = {
      gradientColor: "blue",
      illustration: jsx(tmp2(tmp3[10]).GameTrophySpotIllustration, { scale: 0.55 }),
      title: null,
      description: null,
      actions: null,
      children: null,
    };
    const intl = tmp2(tmp3[11]).intl;
    if (memo) {
      let v2ld2SU = tmp2(tmp3[11]).t["2ld2SU"];
    } else if (length > 1) {
      v2ld2SU = tmp2(tmp3[11]).t.NmSe9v;
    } else {
      v2ld2SU = tmp2(tmp3[11]).t["/xryus"];
    }
    obj4.title = intl.string(v2ld2SU);
    const intl2 = tmp2(tmp3[11]).intl;
    const t = tmp2(tmp3[11]).t;
    const obj5 = { gameName: str };
    obj4.description = intl2.formatToPlainString(memo ? t["x+5mCs"] : t.xUeO0j, obj5);
    const obj6 = {
      game: stateFromStores,
      sheetKey: "OrbsArcadeRewardUnlockedSheet",
      location: null,
      surface: null,
      primaryAction: null,
      secondaryAction: null,
    };
    const tmp12 = stateFromStores;
    const tmp2Result = tmp2(tmp3[7]);
    obj6.location = tmp2(tmp3[13]).OrbsArcadeCtaLocation.REWARD_UNLOCKED_SHEET;
    obj6.surface = surface;
    let CLAIM = null;
    if (length > 0) {
      CLAIM = tmp2(tmp3[12]).OrbsArcadeSheetPrimaryAction.CLAIM;
    }
    obj6.primaryAction = CLAIM;
    obj6.secondaryAction = tmp2(tmp3[12]).OrbsArcadeSheetSecondaryAction.CLOSE;
    obj4.actions = jsx(stateFromStores(tmp3[12]), {
      game: stateFromStores,
      sheetKey: "OrbsArcadeRewardUnlockedSheet",
      location: null,
      surface: null,
      primaryAction: null,
      secondaryAction: null,
    });
    const obj7 = { style: tmp.chain, children: null };
    const obj8 = {
      game: stateFromStores,
      gameState: stateFromStores1,
      grantAnimatedOnOpenRewardIds: unlockedRewardIds,
    };
    obj7.children = jsx(tmp12(tmp3[14]), {
      game: stateFromStores,
      gameState: stateFromStores1,
      grantAnimatedOnOpenRewardIds: unlockedRewardIds,
    });
    obj4.children = <View style={tmp.chain}>{null}</View>;
    return jsx(tmp2(tmp3[9]).PromoSheet, {
      gradientColor: "blue",
      illustration: jsx(tmp2(tmp3[10]).GameTrophySpotIllustration, { scale: 0.55 }),
      title: null,
      description: null,
      actions: null,
      children: null,
    });
  }
  const obj3 = gameId(stateFromStores1[6]);
}
