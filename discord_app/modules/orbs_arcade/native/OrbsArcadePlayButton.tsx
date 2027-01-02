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
  const intl = size(1114).intl;
  const formatResult = intl.format(size(1114).t.oSWYca, {
    count: count.orbCost,
    orbIconHook() {
      return jsx(
        size(8958).OrbsIcon,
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
const QuestHomeSection = fn(9931).QuestHomeSection;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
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
  const tmp5 = _location(surface[13])(game);
  let text = tmp5.text;
  let formatOrbsArcadeTimeUntil = game;
  ({ isPaidPlay, canAffordPlay } = tmp5);
  items = [OrbsArcadeStore];
  const items1 = [game.id];
  const stateFromStores = game(surface[14]).useStateFromStores(
    items,
    () => OrbsArcadeStore.getGameStateForGame(game.id),
    items1,
  );
  let str = _location(surface[15])(game, stateFromStores);
  let obj = game(surface[14]);
  const tmp3 = _location;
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
    let result = formatOrbsArcadeTimeUntil(tmp4[19]);
    if (result.mustClaimOrbsArcadeRewardsToPlay(stateFromStores)) {
      const obj3 = { game, size: DEFAULT_BUTTON_SIZE };
      let tmp18Result2 = jsx(tmp3(tmp4[20]), { game, size: DEFAULT_BUTTON_SIZE });
    }
    return tmp18Result2;
  }
  if (null != str) {
    const obj4 = {
      grow: true,
      size: DEFAULT_BUTTON_SIZE,
      variant: "primary",
      text: null,
      loading: null,
      disabled: true,
      onPress: "isArray",
    };
    const kind = str.kind;
    if ("enrollmentClosed" === kind) {
      const intl2 = formatOrbsArcadeTimeUntil(tmp4[6]).intl;
      const obj5 = { duration: null };
      const result1 = formatOrbsArcadeTimeUntil(tmp4[11]);
      formatOrbsArcadeTimeUntil = result1.formatOrbsArcadeTimeUntil;
      obj5.duration = formatOrbsArcadeTimeUntil(str.timeUntilNextRound);
      text = intl2.formatToPlainString(formatOrbsArcadeTimeUntil(tmp4[6]).t["Uk+BE3"], obj5);
      obj4.text = text;
      str = "nextRoundStarting";
      obj4.loading = "nextRoundStarting" === str.kind;
      <tmp14 {...obj4} />;
    }
    const intl = formatOrbsArcadeTimeUntil(tmp4[6]).intl;
    text = intl.string(formatOrbsArcadeTimeUntil(tmp4[6]).t.iJjbMd);
  } else if (canAffordPlay) {
    const obj6 = {
      grow: true,
      size: DEFAULT_BUTTON_SIZE,
      variant: "primary",
      text,
      textElement: null,
      disabled: null,
      loading: null,
      onPress: null,
    };
    let tmp18Result;
    if (isPaidPlay) {
      if (null != game.orbCost) {
        const obj7 = { orbCost: game.orbCost, size: DEFAULT_BUTTON_SIZE };
        tmp18Result = <OrbsArcadePaidPlayLabel orbCost={game.orbCost} size={DEFAULT_BUTTON_SIZE} />;
      }
    }
    obj6.textElement = tmp18Result;
    obj6.disabled = null == game.applicationId;
    obj6.loading = stateFromStores1;
    obj6.onPress = callback1;
    tmp18Result2 = jsx(formatOrbsArcadeTimeUntil(tmp4[22]).BaseTextButton, {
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
    const obj8 = { grow: true, size: DEFAULT_BUTTON_SIZE, variant: "primary", text, onPress: callback };
    tmp18Result2 = jsx(formatOrbsArcadeTimeUntil(tmp4[21]).Button, {
      grow: true,
      size: DEFAULT_BUTTON_SIZE,
      variant: "primary",
      text,
      onPress: callback,
    });
  }
  const obj2 = game(surface[14]);
}
