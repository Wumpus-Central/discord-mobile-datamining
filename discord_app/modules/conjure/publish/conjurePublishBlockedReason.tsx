// discord_app/modules/conjure/publish/conjurePublishBlockedReason.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

const ConjurePublishBlockedReason = {
  PUBLISH_APPROVAL_REQUIRED: "publish-approval-required",
  PUBLISH_ENROLL_APPROVAL_REQUIRED: "publish-enroll-approval-required",
  PUBLISH_LINK_APPROVAL_REQUIRED: "publish-link-approval-required",
  NO_PREVIEW: "no-preview",
  MISSING_MANAGE_SERVER: "missing-manage-server",
  MISSING_MANAGE_CHANNELS: "missing-manage-channels",
};
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishBlockedReason.tsx");

export { ConjurePublishBlockedReason };
export function getConjurePublishBlockedCopy(reason, override) {
  if (obj.PUBLISH_APPROVAL_REQUIRED === reason) {
    let title;
    if (override != null) {
      title = override.title;
    }
    if (title == null) {
      const intl17 = util.intl;
      title = intl17.string(_modDef4381["5qiUbF"]);
    }
    const obj2 = { title, body: null, action: null, cancel: null };
    let body;
    if (override != null) {
      body = override.body;
    }
    if (body == null) {
      const intl18 = util.intl;
      body = intl18.string(_modDef4381["8kdvyn"]);
    }
    obj2.body = body;
    const intl19 = util.intl;
    obj2.action = intl19.string(_modDef4381.z25acw);
    const intl20 = util.intl;
    obj2.cancel = intl20.string(util.t["ETE/oC"]);
    return obj2;
  } else if (tmp.PUBLISH_ENROLL_APPROVAL_REQUIRED === reason) {
    let title1;
    if (override != null) {
      title1 = override.title;
    }
    if (title1 == null) {
      const intl13 = util.intl;
      title1 = intl13.string(_modDef4381.UO6m21);
    }
    const obj3 = { title: title1, body: null, action: null, cancel: null };
    let body1;
    if (override != null) {
      body1 = override.body;
    }
    if (body1 == null) {
      const intl14 = util.intl;
      body1 = intl14.string(_modDef4381.THVBXs);
    }
    obj3.body = body1;
    const intl15 = util.intl;
    obj3.action = intl15.string(_modDef4381.z25acw);
    const intl16 = util.intl;
    obj3.cancel = intl16.string(util.t["ETE/oC"]);
    return obj3;
  } else if (tmp.PUBLISH_LINK_APPROVAL_REQUIRED === reason) {
    let title2;
    if (override != null) {
      title2 = override.title;
    }
    if (title2 == null) {
      const intl9 = util.intl;
      title2 = intl9.string(_modDef4381["6yJrna"]);
    }
    const obj4 = { title: title2, body: null, action: null, cancel: null };
    let body2;
    if (override != null) {
      body2 = override.body;
    }
    if (body2 == null) {
      const intl10 = util.intl;
      body2 = intl10.string(_modDef4381.XFjPBA);
    }
    obj4.body = body2;
    const intl11 = util.intl;
    obj4.action = intl11.string(_modDef4381.z25acw);
    const intl12 = util.intl;
    obj4.cancel = intl12.string(util.t["ETE/oC"]);
    return obj4;
  } else if (tmp.NO_PREVIEW === reason) {
    const obj5 = { title: null, body: null, action: null };
    const intl6 = util.intl;
    obj5.title = intl6.string(_modDef4381.ZNGLFE);
    const intl7 = util.intl;
    obj5.body = intl7.string(_modDef4381.ffxKGK);
    const intl8 = util.intl;
    obj5.action = intl8.string(_modDef4381["/omTNx"]);
    return obj5;
  } else if (tmp.MISSING_MANAGE_SERVER === reason) {
    const obj6 = { title: null, body: null, action: null };
    const intl4 = util.intl;
    obj6.title = intl4.string(_modDef4381.qpffbI);
    let str2;
    if (override != null) {
      str2 = override.body;
    }
    if (str2 == null) {
      str2 = "";
    }
    obj6.body = str2;
    const intl5 = util.intl;
    obj6.action = intl5.string(util.t.BddRzS);
    return obj6;
  } else if (tmp.MISSING_MANAGE_CHANNELS === reason) {
    obj = { title: null, body: null, action: null, cancel: null };
    const intl = util.intl;
    obj.title = intl.string(_modDef4381.qpffbI);
    let str;
    if (override != null) {
      str = override.body;
    }
    if (str == null) {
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
