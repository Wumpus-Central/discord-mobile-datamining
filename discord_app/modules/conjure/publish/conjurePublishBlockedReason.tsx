// discord_app/modules/conjure/publish/conjurePublishBlockedReason.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

const ConjurePublishBlockedReason = {
  PUBLISH_APPROVAL_REQUIRED: "publish-approval-required",
  PUBLISH_ENROLL_APPROVAL_REQUIRED: "publish-enroll-approval-required",
  NO_PREVIEW: "no-preview",
  MISSING_MANAGE_SERVER: "missing-manage-server",
  MISSING_MANAGE_CHANNELS: "missing-manage-channels",
};
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishBlockedReason.tsx");

export { ConjurePublishBlockedReason };
export function getConjurePublishBlockedCopy(reason, message) {
  if (obj.PUBLISH_APPROVAL_REQUIRED === reason) {
    const obj2 = { title: null, body: null, action: null, cancel: null };
    const intl13 = util.intl;
    obj2.title = intl13.string(_modDef4381["5qiUbF"]);
    const intl14 = util.intl;
    obj2.body = intl14.string(_modDef4381["8kdvyn"]);
    const intl15 = util.intl;
    obj2.action = intl15.string(_modDef4381.z25acw);
    const intl16 = util.intl;
    obj2.cancel = intl16.string(util.t["ETE/oC"]);
    return obj2;
  } else if (tmp.PUBLISH_ENROLL_APPROVAL_REQUIRED === reason) {
    const obj3 = { title: null, body: null, action: null, cancel: null };
    const intl9 = util.intl;
    obj3.title = intl9.string(_modDef4381.UO6m21);
    const intl10 = util.intl;
    obj3.body = intl10.string(_modDef4381.THVBXs);
    const intl11 = util.intl;
    obj3.action = intl11.string(_modDef4381.z25acw);
    const intl12 = util.intl;
    obj3.cancel = intl12.string(util.t["ETE/oC"]);
    return obj3;
  } else if (tmp.NO_PREVIEW === reason) {
    const obj4 = { title: null, body: null, action: null };
    const intl6 = util.intl;
    obj4.title = intl6.string(_modDef4381.ZNGLFE);
    const intl7 = util.intl;
    obj4.body = intl7.string(_modDef4381.ffxKGK);
    const intl8 = util.intl;
    obj4.action = intl8.string(_modDef4381["/omTNx"]);
    return obj4;
  } else {
    let str2 = message;
    if (tmp.MISSING_MANAGE_SERVER === reason) {
      const obj5 = { title: null, body: null, action: null };
      const intl4 = util.intl;
      obj5.title = intl4.string(_modDef4381.qpffbI);
      if (str2 == null) {
        str2 = "";
      }
      obj5.body = str2;
      const intl5 = util.intl;
      obj5.action = intl5.string(util.t.BddRzS);
      return obj5;
    } else if (tmp.MISSING_MANAGE_CHANNELS === reason) {
      obj = { title: null, body: null, action: null, cancel: null };
      const intl = util.intl;
      obj.title = intl.string(_modDef4381.qpffbI);
      let str = str2;
      if (str2 == null) {
        str = "";
      }
      obj.body = str;
      const intl2 = util.intl;
      obj.action = intl2.string(_modDef4381.dVtQRH);
      const intl3 = util.intl;
      obj.cancel = intl3.string(util.t["ETE/oC"]);
      return obj;
    }
  }
}
