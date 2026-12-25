// === Module 15816: ShareFlow ===

// Module 15816 (ShareFlow)
import useInitialValueDefault from "useInitialValue" /* 6884 */;
import MobileShareSheetAttachmentEditingExperimentDefault from "MobileShareSheetAttachmentEditingExperiment" /* 15817 */;
import ShareScreenDefault from "ShareScreen" /* 15819 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/share/native/ShareFlow.tsx");

export default function ShareFlow(appEntryKey) {
  importDefault = appEntryKey;
  const tmp3 = useInitialValueDefault(() => {
    let enabled = appEntryKey.sharedContent.attachments.length > 0;
    if (enabled) {
      enabled = MobileShareSheetAttachmentEditingExperimentDefault.getConfig({ location: "ShareFlow" }).enabled;
    }
    return enabled;
  });
  if (tmp3) {
    if ("share" === appEntryKey.appEntryKey) {
      const obj2 = {};
      const merged = Object.assign(appEntryKey);
      obj2.appEntryKey = appEntryKey.appEntryKey;
      let tmp6 = jsx(tmp(15818), {});
      const tmpResult = tmp(15818);
    }
    return tmp6;
  }
  let obj = {};
  const merged1 = Object.assign(appEntryKey);
  obj.attachmentEditingEnabled = tmp3;
  tmp6 = jsx(ShareScreenDefault, {});
  const tmpResult2 = ShareScreenDefault;
};