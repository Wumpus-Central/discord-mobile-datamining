// discord_app/modules/share/native/ShareFlow.tsx
import useInitialValueDefault from "../../../hooks/useInitialValue.tsx";
import MobileShareSheetAttachmentEditingExperimentDefault from "MobileShareSheetAttachmentEditingExperiment.tsx";
import ShareScreenDefault from "ShareScreen.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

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
      let tmp6 = jsx(tmp(15619), {});
      const tmpResult = tmp(15619);
    }
    return tmp6;
  }
  let obj = {};
  const merged1 = Object.assign(appEntryKey);
  obj.attachmentEditingEnabled = tmp3;
  tmp6 = jsx(ShareScreenDefault, {});
  const tmpResult2 = ShareScreenDefault;
}
