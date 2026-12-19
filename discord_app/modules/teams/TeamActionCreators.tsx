// === Module 17188: TeamActionCreators ===

// Module 17188 (TeamActionCreators)
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1288 */;
import size from "module_2" /* 2 */;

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
  }
};