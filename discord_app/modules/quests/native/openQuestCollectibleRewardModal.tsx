// discord_app/modules/quests/native/openQuestCollectibleRewardModal.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import getQuestLogger from "../lib/getQuestLogger.tsx";
import hooks_QuestHooks from "../hooks/QuestHooks.tsx";
import QuestRewardUtils from "../utils/QuestRewardUtils.tsx";
import ProductPurchaseSuccessActionCreatorsDefault from "../../collectibles/native/ProductPurchaseSuccessActionCreators.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function QuestCollectibleRewardModalMessages(quest) {
  quest = quest.quest;
  const tmp = closure_8();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const defaultRewardNameWithArticle = QuestRewardUtils.getDefaultRewardNameWithArticle(quest.config, stateFromStores);
  const obj4 = { children: null };
  const claimedCollectibleRewardMessage = hooks_QuestHooks.useClaimedCollectibleRewardMessage(quest.config);
  const obj5 = { variant: "heading-xl/semibold", style: tmp.title, children: null };
  const intl = util.intl;
  obj5.children = intl.format(util.t.YNaxMp, { itemName: defaultRewardNameWithArticle });
  const items1 = [
    hasOwnProperty(Text_Text.Heading, obj5),
    hasOwnProperty(Text_Text.Text, {
      variant: "body-md/medium",
      style: tmp.title,
      children: claimedCollectibleRewardMessage,
    }),
  ];
  obj4.children = items1;
  return metroImportDefault(timestampProducer, obj4);
}
const QuestsExperimentLocations = fn(6103).QuestsExperimentLocations;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5238);
let obj2 = { title: { textAlign: "center", marginHorizontal: nativeDefault.space.PX_32 } };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/openQuestCollectibleRewardModal.tsx");

export function openQuestCollectibleRewardModal(onSuccess) {
  ({ quest: require, product } = onSuccess);
  const questLogger = getQuestLogger.getQuestLogger({ location: QuestsExperimentLocations.QUEST_HOME_MOBILE });
  if (null != product) {
    const obj3 = {
      product,
      renderMessages() {
        return hasOwnProperty(QuestCollectibleRewardModalMessages, { quest });
      },
      onSuccess: onSuccess.onSuccess,
    };
    ProductPurchaseSuccessActionCreatorsDefault.open(obj3);
  } else {
    questLogger.warn("Product is null");
  }
  const obj2 = { location: QuestsExperimentLocations.QUEST_HOME_MOBILE };
}
