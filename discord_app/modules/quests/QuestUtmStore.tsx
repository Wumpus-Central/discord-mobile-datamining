// discord_app/modules/quests/QuestUtmStore.tsx
import 00560__ from "../../../_runtime/metro/00560__.js";
import size from "../../../_runtime/metro/00002__.js";

let obj = module_560.create((arg0) => {
  state = arg0;
  obj = {
    utmSourceCurrent: "isArray",
    utmMediumCurrent: "fileFinishedImporting",
    utmCampaignCurrent: "AnalyticEvents",
    utmContentCurrent: "filter",
    setUtmCurrentContext(utmSourceCurrent) {
      return state({ utmSourceCurrent: utmSourceCurrent.utmSourceCurrent, utmMediumCurrent: utmSourceCurrent.utmMediumCurrent, utmCampaignCurrent: utmSourceCurrent.utmCampaignCurrent, utmContentCurrent: utmSourceCurrent.utmContentCurrent });
    },
    getUtmCurrentContext() {
      return state.getState();
    }
  };
  return obj;
});
const result = size.fileFinishedImporting("modules/quests/QuestUtmStore.tsx");

export default obj;