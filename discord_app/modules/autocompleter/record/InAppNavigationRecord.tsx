// discord_app/modules/autocompleter/record/InAppNavigationRecord.tsx
import UserSettingsURLUtils from "../../user_settings/UserSettingsURLUtils.tsx";
import Record from "../../../lib/Record.tsx";

require = fn;
const Routes = fn(1071).Routes;
const RewardFilterTypes = fn(6272).RewardFilterTypes;
const UserSettingsPath = fn(1081).UserSettingsPath;
const InAppNavigationType = {
  SHOP: "SHOP",
  SHOP_ORBS_TAB: "SHOP_ORBS_TAB",
  NITRO_HOME: "NITRO_HOME",
  QUEST_HOME: "QUEST_HOME",
  QUEST_ORBS: "QUEST_ORBS",
  APPS_HOME: "APPS_HOME",
  SETTINGS: "SETTINGS",
  PLAYGROUND: "PLAYGROUND",
  CONJURE_HOME: "CONJURE_HOME",
  CONJURE_PROJECT: "CONJURE_PROJECT",
};
const prototype = function InAppNavigationRecord(projectId) {
  const tmp3 = new prototype(tmp2, tmp);
  if (null != projectId.projectId) {
    const _HermesInternal2 = HermesInternal;
    let type = "" + projectId.type + "_" + projectId.projectId;
  } else if (null != projectId.collectionId) {
    const _HermesInternal = HermesInternal;
    type = "" + projectId.type + "_" + projectId.collectionId;
  } else {
    type = projectId.type;
  }
  tmp3.id = type;
  ({
    path: tmp3.path,
    type: tmp3.type,
    label: tmp3.label,
    collectionId: tmp3.collectionId,
    projectId: tmp3.projectId,
    IconComponent: tmp3.IconComponent,
  } = projectId);
  return tmp3;
}.prototype;
class prototype extends tmp2 {}
prototype["fromConjureProject"] = function fromConjureProject(id, path, name) {
  obj = { path, label: name, projectId: id, type: obj.CONJURE_PROJECT };
  if (typeof prototype === "function") {
    const tmp6 = new prototype(tmp2, tmp);
    if (null != obj.projectId) {
      const _HermesInternal2 = HermesInternal;
      let type = "" + obj.type + "_" + obj.projectId;
    } else if (null != obj.collectionId) {
      const _HermesInternal = HermesInternal;
      type = "" + obj.type + "_" + obj.collectionId;
    } else {
      type = obj.type;
    }
    tmp6.id = type;
    ({
      path: tmp6.path,
      type: tmp6.type,
      label: tmp6.label,
      collectionId: tmp6.collectionId,
      projectId: tmp6.projectId,
      IconComponent: tmp6.IconComponent,
    } = obj);
    return tmp6;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
};
prototype["fromType"] = function fromType(arg0, arg1, label, collectionId, IconComponent) {
  if (obj.SHOP === arg0) {
    const obj2 = { path: Routes.COLLECTIBLES_SHOP, type: tmp8.SHOP };
    if (typeof prototype === "function") {
      const tmp124 = new prototype(tmp7, tmp6, tmp5);
      if (null != obj2.projectId) {
        const _HermesInternal21 = HermesInternal;
        let type10 = "" + obj2.type + "_" + obj2.projectId;
      } else if (null != obj2.collectionId) {
        const _HermesInternal20 = HermesInternal;
        type10 = "" + obj2.type + "_" + obj2.collectionId;
      } else {
        type10 = obj2.type;
      }
      tmp124.id = type10;
      ({
        path: tmp124.path,
        type: tmp124.type,
        label: tmp124.label,
        collectionId: tmp124.collectionId,
        projectId: tmp124.projectId,
        IconComponent: tmp124.IconComponent,
      } = obj2);
      return tmp124;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  } else if (tmp8.NITRO_HOME === arg0) {
    const obj3 = { path: Routes.NITRO_HOME, type: tmp8.NITRO_HOME };
    if (typeof prototype === "function") {
      const tmp113 = new prototype(tmp7, tmp6, tmp5, tmp4, tmp3);
      if (null != obj3.projectId) {
        const _HermesInternal19 = HermesInternal;
        let type9 = "" + obj3.type + "_" + obj3.projectId;
      } else if (null != obj3.collectionId) {
        const _HermesInternal18 = HermesInternal;
        type9 = "" + obj3.type + "_" + obj3.collectionId;
      } else {
        type9 = obj3.type;
      }
      tmp113.id = type9;
      ({
        path: tmp113.path,
        type: tmp113.type,
        label: tmp113.label,
        collectionId: tmp113.collectionId,
        projectId: tmp113.projectId,
        IconComponent: tmp113.IconComponent,
      } = obj3);
      return tmp113;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  } else if (tmp8.QUEST_HOME === arg0) {
    const obj4 = { path: Routes.QUEST_HOME, type: tmp8.QUEST_HOME };
    if (typeof prototype === "function") {
      const tmp102 = new prototype(tmp7, tmp6, tmp5, tmp4, tmp3);
      if (null != obj4.projectId) {
        const _HermesInternal17 = HermesInternal;
        let type8 = "" + obj4.type + "_" + obj4.projectId;
      } else if (null != obj4.collectionId) {
        const _HermesInternal16 = HermesInternal;
        type8 = "" + obj4.type + "_" + obj4.collectionId;
      } else {
        type8 = obj4.type;
      }
      tmp102.id = type8;
      ({
        path: tmp102.path,
        type: tmp102.type,
        label: tmp102.label,
        collectionId: tmp102.collectionId,
        projectId: tmp102.projectId,
        IconComponent: tmp102.IconComponent,
      } = obj4);
      return tmp102;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  } else if (tmp8.APPS_HOME === arg0) {
    const obj5 = { path: Routes.GLOBAL_DISCOVERY_APPS, type: tmp8.APPS_HOME };
    if (typeof prototype === "function") {
      const tmp91 = new prototype(tmp7, tmp6, tmp5, tmp4, tmp3);
      if (null != obj5.projectId) {
        const _HermesInternal15 = HermesInternal;
        let type7 = "" + obj5.type + "_" + obj5.projectId;
      } else if (null != obj5.collectionId) {
        const _HermesInternal14 = HermesInternal;
        type7 = "" + obj5.type + "_" + obj5.collectionId;
      } else {
        type7 = obj5.type;
      }
      tmp91.id = type7;
      ({
        path: tmp91.path,
        type: tmp91.type,
        label: tmp91.label,
        collectionId: tmp91.collectionId,
        projectId: tmp91.projectId,
        IconComponent: tmp91.IconComponent,
      } = obj5);
      return tmp91;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  } else {
    let settingsPathToRouteResult = arg1;
    if (tmp8.SETTINGS === arg0) {
      if (settingsPathToRouteResult == null) {
        settingsPathToRouteResult = UserSettingsURLUtils.settingsPathToRoute(UserSettingsPath.ACCOUNT);
      }
      const obj7 = { path: settingsPathToRouteResult, label, type: tmp8.SETTINGS };
      if (typeof prototype === "function") {
        const tmp81 = new prototype(tmp7, tmp6, tmp5, tmp4, tmp3);
        if (null != obj7.projectId) {
          const _HermesInternal13 = HermesInternal;
          let type6 = "" + obj7.type + "_" + obj7.projectId;
        } else if (null != obj7.collectionId) {
          const _HermesInternal12 = HermesInternal;
          type6 = "" + obj7.type + "_" + obj7.collectionId;
        } else {
          type6 = obj7.type;
        }
        tmp81.id = type6;
        ({
          path: tmp81.path,
          type: tmp81.type,
          label: tmp81.label,
          collectionId: tmp81.collectionId,
          projectId: tmp81.projectId,
          IconComponent: tmp81.IconComponent,
        } = obj7);
        return tmp81;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else if (tmp8.PLAYGROUND === arg0) {
      let APP = settingsPathToRouteResult;
      if (settingsPathToRouteResult == null) {
        APP = Routes.APP;
      }
      const obj8 = { path: APP, type: tmp8.PLAYGROUND, label, collectionId, IconComponent };
      if (typeof prototype === "function") {
        const tmp67 = new prototype(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
        if (null != obj8.projectId) {
          const _HermesInternal11 = HermesInternal;
          let type5 = "" + obj8.type + "_" + obj8.projectId;
        } else if (null != obj8.collectionId) {
          const _HermesInternal10 = HermesInternal;
          type5 = "" + obj8.type + "_" + obj8.collectionId;
        } else {
          type5 = obj8.type;
        }
        tmp67.id = type5;
        ({
          path: tmp67.path,
          type: tmp67.type,
          label: tmp67.label,
          collectionId: tmp67.collectionId,
          projectId: tmp67.projectId,
          IconComponent: tmp67.IconComponent,
        } = obj8);
        return tmp67;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else if (tmp8.SHOP_ORBS_TAB === arg0) {
      const obj9 = { path: Routes.COLLECTIBLES_SHOP, type: tmp8.SHOP_ORBS_TAB };
      if (typeof prototype === "function") {
        const tmp53 = new prototype(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
        if (null != obj9.projectId) {
          const _HermesInternal9 = HermesInternal;
          let type4 = "" + obj9.type + "_" + obj9.projectId;
        } else if (null != obj9.collectionId) {
          const _HermesInternal8 = HermesInternal;
          type4 = "" + obj9.type + "_" + obj9.collectionId;
        } else {
          type4 = obj9.type;
        }
        tmp53.id = type4;
        ({
          path: tmp53.path,
          type: tmp53.type,
          label: tmp53.label,
          collectionId: tmp53.collectionId,
          projectId: tmp53.projectId,
          IconComponent: tmp53.IconComponent,
        } = obj9);
        return tmp53;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else if (tmp8.QUEST_ORBS === arg0) {
      const obj10 = { path: null, type: null };
      const QUEST_HOME = Routes.QUEST_HOME;
      const _HermesInternal5 = HermesInternal;
      obj10.path = "" + QUEST_HOME + "?filter=" + RewardFilterTypes.VIRTUAL_CURRENCY;
      obj10.type = tmp8.QUEST_ORBS;
      if (typeof prototype === "function") {
        const tmp44 = new prototype(tmp7, tmp6, tmp5, tmp4, "", tmp2, QUEST_HOME);
        if (null != obj10.projectId) {
          const _HermesInternal7 = HermesInternal;
          let type3 = "" + obj10.type + "_" + obj10.projectId;
        } else if (null != obj10.collectionId) {
          const _HermesInternal6 = HermesInternal;
          type3 = "" + obj10.type + "_" + obj10.collectionId;
        } else {
          type3 = obj10.type;
        }
        tmp44.id = type3;
        ({
          path: tmp44.path,
          type: tmp44.type,
          label: tmp44.label,
          collectionId: tmp44.collectionId,
          projectId: tmp44.projectId,
          IconComponent: tmp44.IconComponent,
        } = obj10);
        return tmp44;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else if (tmp8.CONJURE_HOME === arg0) {
      let CONJURE2 = settingsPathToRouteResult;
      if (settingsPathToRouteResult == null) {
        CONJURE2 = Routes.CONJURE;
      }
      const obj11 = { path: CONJURE2, label, type: tmp8.CONJURE_HOME };
      if (typeof prototype === "function") {
        const tmp32 = new prototype(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
        if (null != obj11.projectId) {
          const _HermesInternal4 = HermesInternal;
          let type2 = "" + obj11.type + "_" + obj11.projectId;
        } else if (null != obj11.collectionId) {
          const _HermesInternal3 = HermesInternal;
          type2 = "" + obj11.type + "_" + obj11.collectionId;
        } else {
          type2 = obj11.type;
        }
        tmp32.id = type2;
        ({
          path: tmp32.path,
          type: tmp32.type,
          label: tmp32.label,
          collectionId: tmp32.collectionId,
          projectId: tmp32.projectId,
          IconComponent: tmp32.IconComponent,
        } = obj11);
        return tmp32;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else if (tmp8.CONJURE_PROJECT === arg0) {
      let CONJURE = settingsPathToRouteResult;
      if (settingsPathToRouteResult == null) {
        CONJURE = Routes.CONJURE;
      }
      obj = { path: CONJURE, label, type: tmp8.CONJURE_PROJECT };
      if (typeof prototype === "function") {
        const tmp21 = new prototype(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
        if (null != obj.projectId) {
          const _HermesInternal2 = HermesInternal;
          let type = "" + obj.type + "_" + obj.projectId;
        } else if (null != obj.collectionId) {
          const _HermesInternal = HermesInternal;
          type = "" + obj.type + "_" + obj.collectionId;
        } else {
          type = obj.type;
        }
        tmp21.id = type;
        ({
          path: tmp21.path,
          type: tmp21.type,
          label: tmp21.label,
          collectionId: tmp21.collectionId,
          projectId: tmp21.projectId,
          IconComponent: tmp21.IconComponent,
        } = obj);
        return tmp21;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else {
      const _Error = Error;
      const error = new Error("Unhandled InAppNavigationType");
      throw error;
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/autocompleter/record/InAppNavigationRecord.tsx");

export default prototype;
export const InAppNavigationRecord = prototype;
export { InAppNavigationType };
