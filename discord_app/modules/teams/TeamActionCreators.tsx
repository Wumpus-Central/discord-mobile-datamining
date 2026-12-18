// discord_app/modules/teams/TeamActionCreators.tsx
import Constants from "../../Constants.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/teams/TeamActionCreators.tsx");

export default {
  fetchTeams() {
    let flag = arg0;
    if (arg0 === undefined) {
      flag = false;
    }
    const HTTP = HTTPUtils.HTTP;
    const request = { url: Endpoints.TEAMS, query: { include_payout_account_status: flag }, rejectWithError: false };
    return HTTP.get(request);
  },
};
