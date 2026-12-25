// discord_app/modules/conjure/managed_copy/conjureManagedCopyStatusText.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import DateUtils from "../../../utils/DateUtils.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/managed_copy/conjureManagedCopyStatusText.tsx");

export function conjureCopySourceLine(sourceName, manualPublish) {
  sourceName = sourceName.sourceName;
  if (null == sourceName) {
    const intl2 = util.intl;
    const tmp8 = _modDef4499;
    intl2.string(manualPublish ? tmp8["5wuDGB"] : tmp8.rxvuqx);
  } else {
    const intl = util.intl;
    const tmp4 = _modDef4499;
    const obj = { name: sourceName };
    return intl.formatToPlainString(manualPublish ? tmp4.HHthpS : tmp4.qpGg7d, obj);
  }
}
export function conjureCopySyncLine(lastSync, updatesPaused, arg2) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  if (updatesPaused) {
    const intl8 = util.intl;
    return intl8.string(_modDef4499["uV/luq"]);
  } else {
    let status1;
    if (lastSync != null) {
      status1 = lastSync.status;
    }
    if ("updating" === status1) {
      const intl7 = util.intl;
      return intl7.string(_modDef4499.sFOiWF);
    } else if (flag) {
      const intl6 = util.intl;
      return intl6.string(_modDef4499.ZZaGps);
    } else {
      if (null != lastSync) {
        if (null != lastSync.atMs) {
          const _Date = Date;
          const date = new Date(lastSync.atMs);
          const dateFormatResult = DateUtils.dateFormat(date, "LLL");
          const status = lastSync.status;
          if ("updated" === status) {
            const intl4 = util.intl;
            const obj2 = { time: dateFormatResult };
            return intl4.formatToPlainString(_modDef4499["6rQ8So"], obj2);
          } else if ("failed" === status) {
            const intl3 = util.intl;
            const obj3 = { time: dateFormatResult };
            return intl3.formatToPlainString(_modDef4499.HZnsMq, obj3);
          } else if ("held" === status) {
            const intl2 = util.intl;
            return intl2.string(_modDef4499.AwPHix);
          } else {
            const intl = util.intl;
            const obj = { time: dateFormatResult };
            return intl.formatToPlainString(_modDef4499.yc0AaP, obj);
          }
        }
      }
      const intl5 = util.intl;
      return intl5.string(_modDef4499.gHndTq);
    }
  }
}
