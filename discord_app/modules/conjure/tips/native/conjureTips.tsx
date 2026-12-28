// === Module 19674: conjureTips ===

// Module 19674 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19675 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19680 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19681 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;