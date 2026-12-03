// === Module 10757: BugReportStore ===

// Module 10757 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5739 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;