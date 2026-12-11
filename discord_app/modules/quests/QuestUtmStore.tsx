// === Module 9742: QuestUtmStore ===

// Module 9742 (QuestUtmStore)
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const obj = module_560.create((arg0) => {
  state = arg0;
  return {
    utmSourceCurrent: "isArray",
    utmMediumCurrent: "fileFinishedImporting",
    utmCampaignCurrent: "__packager_asset",
    utmContentCurrent: "AnalyticEvents",
    setUtmCurrentContext(utmSourceCurrent) {
      return state({ utmSourceCurrent: utmSourceCurrent.utmSourceCurrent, utmMediumCurrent: utmSourceCurrent.utmMediumCurrent, utmCampaignCurrent: utmSourceCurrent.utmCampaignCurrent, utmContentCurrent: utmSourceCurrent.utmContentCurrent });
    },
    getUtmCurrentContext() {
      return state.getState();
    }
  };
});
const result = size.fileFinishedImporting("modules/quests/QuestUtmStore.tsx");

export default obj;