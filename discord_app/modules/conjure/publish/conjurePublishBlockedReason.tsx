// discord_app/modules/conjure/publish/conjurePublishBlockedReason.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4497 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

const ConjurePublishBlockedReason = {
  PUBLISH_APPROVAL_REQUIRED: "publish-approval-required",
  PUBLISH_ENROLL_APPROVAL_REQUIRED: "publish-enroll-approval-required",
  PUBLISH_LINK_APPROVAL_REQUIRED: "publish-link-approval-required",
  NO_PREVIEW: "no-preview",
  MISSING_MANAGE_SERVER: "missing-manage-server",
  MISSING_MANAGE_CHANNELS: "missing-manage-channels",
  PUBLISH_FAILED: "publish-failed",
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
      const intl20 = util.intl;
      title = intl20.string(_modDef4497["5qiUbF"]);
    }
    const obj2 = { title, body: null, action: null, cancel: null };
    let body;
    if (override != null) {
      body = override.body;
    }
    if (body == null) {
      const intl21 = util.intl;
      body = intl21.string(_modDef4497["8kdvyn"]);
    }
    obj2.body = body;
    const intl22 = util.intl;
    obj2.action = intl22.string(_modDef4497.z25acw);
    const intl23 = util.intl;
    obj2.cancel = intl23.string(util.t["ETE/oC"]);
    return obj2;
  } else if (tmp.PUBLISH_ENROLL_APPROVAL_REQUIRED === reason) {
    let title1;
    if (override != null) {
      title1 = override.title;
    }
    if (title1 == null) {
      const intl16 = util.intl;
      title1 = intl16.string(_modDef4497.UO6m21);
    }
    const obj3 = { title: title1, body: null, action: null, cancel: null };
    let body1;
    if (override != null) {
      body1 = override.body;
    }
    if (body1 == null) {
      const intl17 = util.intl;
      body1 = intl17.string(_modDef4497.THVBXs);
    }
    obj3.body = body1;
    const intl18 = util.intl;
    obj3.action = intl18.string(_modDef4497.z25acw);
    const intl19 = util.intl;
    obj3.cancel = intl19.string(util.t["ETE/oC"]);
    return obj3;
  } else if (tmp.PUBLISH_LINK_APPROVAL_REQUIRED === reason) {
    let title2;
    if (override != null) {
      title2 = override.title;
    }
    if (title2 == null) {
      const intl12 = util.intl;
      title2 = intl12.string(_modDef4497["6yJrna"]);
    }
    const obj4 = { title: title2, body: null, action: null, cancel: null };
    let body2;
    if (override != null) {
      body2 = override.body;
    }
    if (body2 == null) {
      const intl13 = util.intl;
      body2 = intl13.string(_modDef4497.XFjPBA);
    }
    obj4.body = body2;
    const intl14 = util.intl;
    obj4.action = intl14.string(_modDef4497.z25acw);
    const intl15 = util.intl;
    obj4.cancel = intl15.string(util.t["ETE/oC"]);
    return obj4;
  } else if (tmp.NO_PREVIEW === reason) {
    const obj5 = { title: null, body: null, action: null };
    const intl9 = util.intl;
    obj5.title = intl9.string(_modDef4497.ZNGLFE);
    const intl10 = util.intl;
    obj5.body = intl10.string(_modDef4497.ffxKGK);
    const intl11 = util.intl;
    obj5.action = intl11.string(_modDef4497["/omTNx"]);
    return obj5;
  } else if (tmp.MISSING_MANAGE_SERVER === reason) {
    const obj6 = { title: null, body: null, action: null };
    const intl7 = util.intl;
    obj6.title = intl7.string(_modDef4497.qpffbI);
    let str2;
    if (override != null) {
      str2 = override.body;
    }
    if (str2 == null) {
      str2 = "";
    }
    obj6.body = str2;
    const intl8 = util.intl;
    obj6.action = intl8.string(util.t.BddRzS);
    return obj6;
  } else if (tmp.MISSING_MANAGE_CHANNELS === reason) {
    const obj7 = { title: null, body: null, action: null, cancel: null };
    const intl4 = util.intl;
    obj7.title = intl4.string(_modDef4497.qpffbI);
    let str;
    if (override != null) {
      str = override.body;
    }
    if (str == null) {
      str = "";
    }
    obj7.body = str;
    const intl5 = util.intl;
    obj7.action = intl5.string(_modDef4497.dVtQRH);
    const intl6 = util.intl;
    obj7.cancel = intl6.string(util.t["ETE/oC"]);
    return obj7;
  } else if (tmp.PUBLISH_FAILED === reason) {
    obj = { title: null, body: null, action: null };
    const intl = util.intl;
    obj.title = intl.string(_modDef4497["9fmb/7"]);
    let body3;
    if (override != null) {
      body3 = override.body;
    }
    if (body3 == null) {
      const intl2 = util.intl;
      body3 = intl2.string(_modDef4497.gMWZeG);
    }
    obj.body = body3;
    const intl3 = util.intl;
    obj.action = intl3.string(util.t.BddRzS);
    return obj;
  }
}
