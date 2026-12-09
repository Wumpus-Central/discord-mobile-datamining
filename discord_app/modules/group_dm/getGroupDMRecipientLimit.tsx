// === Module 12106: getGroupDMRecipientLimit ===

// Module 12106 (getGroupDMRecipientLimit)
import PremiumPerkGates from "PremiumPerkGates" /* 10074 */;
import UserStore from "UserStore" /* 1389 */;

require = fn;
let closure_3 = fn(12107).MAX_GROUP_DM_NITRO_PARTICIPANTS;
const Constants = fn(1071);
({ MAX_GROUP_DM_PARTICIPANTS: closure_4, MAX_GROUP_DM_STAFF_PARTICIPANTS: hasOwnProperty } = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/group_dm/getGroupDMRecipientLimit.tsx");

export default function getGroupDMRecipientLimit() {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  if (isStaffResult) {
    let tmp4 = hasOwnProperty;
  } else {
    tmp4 = PremiumPerkGates.canUseIncreasedGroupDMSizeLimit(currentUser) ? closure_3 : React4;
  }
  return tmp4;
};