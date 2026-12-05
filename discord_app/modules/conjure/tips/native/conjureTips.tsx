// === Module 19071: conjureTips ===

// Module 19071 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19072 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19077 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19078 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;