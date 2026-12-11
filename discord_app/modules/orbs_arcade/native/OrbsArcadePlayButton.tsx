// discord_app/modules/orbs_arcade/native/OrbsArcadePlayButton.tsx
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import ButtonConstants from "../../../design/components/Button/native/ButtonConstants.native.tsx";
import OrbsArcadeAnalytics from "../OrbsArcadeAnalytics.tsx";
import launchOrbsArcadeGameDefault from "launchOrbsArcadeGame.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import QuestHomeNavigationStore from "../../quests/QuestHomeNavigationStore.tsx";
import OrbsArcadeStore from "../OrbsArcadeStore.tsx";

require = fn;
function OrbsArcadePaidPlayLabel(count) {
  const size = count.size;
  const tmp = closure_9();
  closure_1 = tmp;
  const intl = size(1113).intl;
  const formatResult = intl.format(size(1113).t.oSWYca, {
    count: count.orbCost,
    orbIconHook() {
      return jsx(
        size(8763).OrbsIcon,
        { size: "xs", color: closure_1(575).colors.CONTROL_PRIMARY_TEXT_DEFAULT },
        "orbs-icon",
      );
    },
  });
  let arr = formatResult;
  if (!Array.isArray(formatResult)) {
    items = [formatResult];
    arr = items;
  }
  return (
    <View style={tmp.paidPlayLabel}>
      {arr.map((children, index) => {
        if (typeof children === "string") {
          const obj = {
            style: closure_1.paidPlayText,
            variant: ButtonConstants.getButtonDefaultTextVariant(size),
            color: "control-primary-text-default",
            lineClamp: 1,
            children,
          };
          let tmp7 = jsx(
            Text_Text.Text,
            {
              style: closure_1.paidPlayText,
              variant: ButtonConstants.getButtonDefaultTextVariant(size),
              color: "control-primary-text-default",
              lineClamp: 1,
              children,
            },
            index,
          );
        } else {
          tmp7 = children;
        }
        return tmp7;
      })}
    </View>
  );
}
const View = fn(17).View;
const QuestHomeSection = fn(9727).QuestHomeSection;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
let closure_9 = createStyles.createStyles({
  paidPlayLabel: { flexDirection: "row", alignItems: "center" },
  paidPlayText: { flexShrink: 1 },
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/orbs_arcade/native/OrbsArcadePlayButton.tsx");

export default function OrbsArcadePlayButton(game) {
  game = game.game;
  let DEFAULT_BUTTON_SIZE = game.size;
  if (DEFAULT_BUTTON_SIZE === undefined) {
    DEFAULT_BUTTON_SIZE = game(surface[10]).DEFAULT_BUTTON_SIZE;
  }
  const _location = game.location;
  surface = game.surface;
  const analyticsLocations = _location(surface[12])().analyticsLocations;
  const tmp4 = _location(surface[13])(game);
  let text = tmp4.text;
  ({ isPaidPlay, canAffordPlay } = tmp4);
  items = [OrbsArcadeStore];
  const items1 = [game.id];
  const stateFromStores = game(surface[14]).useStateFromStores(
    items,
    () => OrbsArcadeStore.getGameStateForGame(game.id),
    items1,
  );
  let str = _location(surface[15])(game, stateFromStores);
  let obj = game(surface[14]);
  const items2 = [OrbsArcadeStore];
  const items3 = [game.id];
  const items4 = [game, _location, surface];
  const stateFromStores1 = game(surface[14]).useStateFromStores(
    items2,
    () => OrbsArcadeStore.isLaunchingGame(game.id),
    items3,
  );
  const items5 = [game, analyticsLocations, _location, surface];
  const callback = analyticsLocations.useCallback(() => {
    const result = OrbsArcadeAnalytics.trackOrbsArcadeCtaClicked(
      game,
      OrbsArcadeAnalytics.OrbsArcadeCta.EARN_ORBS,
      _location,
      surface,
    );
    ActionSheetActionCreatorsDefault.hideActionSheet();
    QuestHomeNavigationStore.setState({ scrollToSection: QuestHomeSection.QUESTS });
  }, items4);
  const callback1 = analyticsLocations.useCallback(() => {
    const result = OrbsArcadeAnalytics.trackOrbsArcadeCtaClicked(
      game,
      OrbsArcadeAnalytics.OrbsArcadeCta.PLAY,
      _location,
      surface,
    );
    launchOrbsArcadeGameDefault(game, analyticsLocations, surface);
  }, items5);
  if (null != stateFromStores) {
    if (tmp5Result.mustClaimOrbsArcadeRewardsToPlay(stateFromStores)) {
      const obj3 = {
        grow: true,
        size: DEFAULT_BUTTON_SIZE,
        variant: "primary",
        text: null,
        disabled: true,
        onPress: "Array",
      };
      const intl3 = tmp5(tmp3[6]).intl;
      const obj4 = { count: tmp5(tmp3[19]).getOrbsArcadeClaimableRewards(game.rewards, stateFromStores).length };
      obj3.text = intl3.formatToPlainString(tmp5(tmp3[6]).t["18ToNc"], obj4);
      let tmp17Result2 = jsx(tmp5(tmp3[20]).Button, {
        grow: true,
        size: DEFAULT_BUTTON_SIZE,
        variant: "primary",
        text: null,
        disabled: true,
        onPress: "Array",
      });
      const tmp5Result3 = tmp5(tmp3[19]);
    }
    return tmp17Result2;
  }
  if (null != str) {
    const obj5 = {
      grow: true,
      size: DEFAULT_BUTTON_SIZE,
      variant: "primary",
      text: null,
      loading: null,
      disabled: true,
      onPress: "Boolean",
    };
    const kind = str.kind;
    if ("enrollmentClosed" === kind) {
      const intl2 = tmp5(tmp3[6]).intl;
      const obj6 = { duration: tmp5(tmp3[11]).formatOrbsArcadeTimeUntil(str.timeUntilNextRound) };
      text = intl2.formatToPlainString(tmp5(tmp3[6]).t["Uk+BE3"], obj6);
      obj5.text = text;
      str = "nextRoundStarting";
      obj5.loading = "nextRoundStarting" === str.kind;
      <tmp14 {...obj5} />;
      const tmp5Result4 = tmp5(tmp3[11]);
    }
    const intl = tmp5(tmp3[6]).intl;
    text = intl.string(tmp5(tmp3[6]).t.iJjbMd);
  } else if (canAffordPlay) {
    const obj7 = {
      grow: true,
      size: DEFAULT_BUTTON_SIZE,
      variant: "primary",
      text,
      textElement: null,
      disabled: null,
      loading: null,
      onPress: null,
    };
    let tmp17Result;
    if (isPaidPlay) {
      if (null != game.orbCost) {
        const obj8 = { orbCost: game.orbCost, size: DEFAULT_BUTTON_SIZE };
        tmp17Result = <OrbsArcadePaidPlayLabel orbCost={game.orbCost} size={DEFAULT_BUTTON_SIZE} />;
      }
    }
    obj7.textElement = tmp17Result;
    obj7.disabled = null == game.applicationId;
    obj7.loading = stateFromStores1;
    obj7.onPress = callback1;
    tmp17Result2 = jsx(tmp5(tmp3[21]).BaseTextButton, {
      grow: true,
      size: DEFAULT_BUTTON_SIZE,
      variant: "primary",
      text,
      textElement: null,
      disabled: null,
      loading: null,
      onPress: null,
    });
  } else {
    const obj9 = { grow: true, size: DEFAULT_BUTTON_SIZE, variant: "primary", text, onPress: callback };
    tmp17Result2 = jsx(tmp5(tmp3[20]).Button, {
      grow: true,
      size: DEFAULT_BUTTON_SIZE,
      variant: "primary",
      text,
      onPress: callback,
    });
  }
  const obj2 = game(surface[14]);
}
