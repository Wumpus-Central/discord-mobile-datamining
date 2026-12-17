// === Module 20719: StaffMemberPreloader ===

// Module 20719 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6720 */;
import GuildStore from "GuildStore" /* 5179 */;
import UserStore from "UserStore" /* 1391 */;

const PRELOAD_SERVER_ID = fn(20720).PRELOAD_SERVER_ID;
const size = fn(2);
const result = size.fileFinishedImporting("modules/staff/StaffMemberPreloader.tsx");

export function preloadStaffMembers() {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  if (isStaffResult) {
    isStaffResult = null != GuildStore.getGuild(PRELOAD_SERVER_ID);
  }
  if (isStaffResult) {
    const obj2 = GuildActionCreatorsDefault;
    const members = obj2.requestMembers(PRELOAD_SERVER_ID, "", 0, false);
  }
}