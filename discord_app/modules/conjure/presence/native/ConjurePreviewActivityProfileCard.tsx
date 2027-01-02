// discord_app/modules/conjure/presence/native/ConjurePreviewActivityProfileCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import MaskedLinkUtils from "../../../../utils/MaskedLinkUtils.tsx";
import LinkExternalSmallIcon from "../../../../design/components/Icon/native/redesign/generated/LinkExternalSmallIcon.tsx";
import joinConjurePreviewActivityDefault from "../joinConjurePreviewActivity.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import ConjurePreviewPauseStore from "../../preview/ConjurePreviewPauseStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjurePreviewPresenceStore from "../ConjurePreviewPresenceStore.tsx";

require = fn;
function MaybeLink(href) {
  href = href.href;
  const children = href.children;
  let tmp = children;
  if (null != href) {
    const obj = {
      accessibilityRole: "link",
      onPress() {
        return MaskedLinkUtils.handleClick({ href });
      },
      children,
    };
    tmp = closure_10(href(1189).PressableOpacity, obj);
  }
  return tmp;
}
function ConjurePreviewActivityProfileCardContent(projectId) {
  projectId = projectId.projectId;
  ({ project, activity, previewApplicationId } = projectId);
  ({ previewFrameId, onClose } = projectId);
  _slicedToArray = undefined;
  previewFrameId = undefined;
  let previewActivityJoinSecret;
  let previewActivityButtonUrls;
  ({ isSelf, style } = projectId);
  const tmp = closure_13();
  let tmp2 = _slicedToArray(previewFrameId.useState(false), 2);
  _slicedToArray = tmp2[1];
  items = [previewActivityButtonUrls];
  const items1 = [previewApplicationId];
  const stateFromStores = projectId(onClose[13]).useStateFromStores(
    items,
    () => {
      let application;
      if (null != previewApplicationId) {
        application = ApplicationStore.getApplication(tmp);
      }
      return application;
    },
    items1,
  );
  let obj = previewFrameId;
  let obj2 = projectId(onClose[13]);
  const items2 = [ConjurePreviewPauseStore];
  const items3 = [projectId];
  const stateFromStores1 = projectId(onClose[13]).useStateFromStores(
    items2,
    () => ConjurePreviewPauseStore.isPaused(projectId),
    items3,
  );
  if (null != previewApplicationId) {
    const conjurePreviewActivityFrame = tmp3(onClose[14]).getConjurePreviewActivityFrame(previewApplicationId);
    const tmp3Result = tmp3(onClose[14]);
  }
  if (previewFrameId == null) {
    let id;
    if (conjurePreviewActivityFrame != null) {
      id = conjurePreviewActivityFrame.id;
    }
    previewFrameId = id;
  }
  if (previewFrameId == null) {
    previewFrameId = null;
  }
  let tmp9 = !stateFromStores1;
  if (!stateFromStores1) {
    tmp9 = null != previewApplicationId;
  }
  if (tmp9) {
    tmp9 = null != previewFrameId;
  }
  const obj3 = projectId(onClose[13]);
  const tmp11 = previewApplicationId(onClose[15])(activity);
  const imageForActivity = projectId(onClose[16]).useImageForActivity(
    activity,
    stateFromStores,
    "user_profile_activity_native",
  );
  ({ largeImage, smallImage } = imageForActivity);
  const tmp3Result9 = projectId(onClose[16]);
  const previewActivityPartyText = projectId(onClose[17]).getPreviewActivityPartyText(activity);
  const tmp3Result10 = projectId(onClose[17]);
  previewActivityJoinSecret = projectId(onClose[17]).getPreviewActivityJoinSecret(activity);
  const tmp3Result11 = projectId(onClose[17]);
  let buttons = activity.buttons;
  const result = projectId(onClose[17]).hasPreviewActivityJoin(activity);
  if (buttons == null) {
    buttons = [];
  }
  const tmp3Result12 = projectId(onClose[17]);
  previewActivityButtonUrls = projectId(onClose[17]).getPreviewActivityButtonUrls(activity);
  const tmp16 = previewApplicationId(onClose[18])(activity);
  if (tmp16) {
    let name = activity.name;
  } else {
    name = activity.details;
    if (name == null) {
      name = activity.name;
    }
  }
  if (!tmp16) {
    const details_url = activity.details_url;
  }
  const tmp17 = tmp16 ? activity.details : activity.state;
  if (tmp16) {
    let large_text = activity.state;
  } else {
    const assets = activity.assets;
    if (assets != null) {
      large_text = assets.large_text;
    }
  }
  if (tmp16) {
    let large_url = activity.state_url;
  } else {
    const assets2 = activity.assets;
    if (assets2 != null) {
      large_url = assets2.large_url;
    }
  }
  let tmp19 = tmp16;
  if (tmp16) {
    tmp19 = !previewApplicationId(onClose[19])(activity);
  }
  if (tmp19) {
    tmp19 = null != activity.party;
  }
  if (null != project) {
    if (tmp3Result14.isProjectGuildCollaborationEnabled(project)) {
      let Dr7eiy = previewApplicationId(onClose[22]).IFjh8n;
    }
    const items4 = [previewActivityJoinSecret, onClose, previewApplicationId, previewFrameId];
    tmp3Result14 = tmp3(onClose[21]);
    const callback = obj.useCallback(() => {
      let tmp2 = null != previewApplicationId;
      if (tmp2) {
        tmp2 = null != previewActivityJoinSecret;
      }
      if (tmp2) {
        const obj = { applicationId: previewApplicationId, secret: previewActivityJoinSecret, frameId: previewFrameId };
        tmp2 = joinConjurePreviewActivityDefault(obj);
      }
      if (tmp2) {
        closure_3(true);
        if (onClose != null) {
          onClose();
        }
      }
    }, items4);
    let obj4 = { style: null, title: null, titleStyle: null, titleIcon: null, children: null };
    const items5 = [tmp.card, style];
    obj4.style = items5;
    obj4.title = tmp11.text;
    obj4.titleStyle = tmp.cardTitle;
    const obj5 = { style: tmp.previewTag, children: null };
    const tmp20Result = tmp20(Dr7eiy);
    const obj6 = { variant: "body-xs/medium", color: "text-muted", children: null };
    const intl = tmp3(onClose[20]).intl;
    obj6.children = intl.string(previewApplicationId(onClose[22])["2T2jB8"]);
    obj5.children = closure_10(tmp3(onClose[25]).Text, obj6);
    obj4.titleIcon = closure_10(previewActivityJoinSecret, obj5);
    const obj7 = { style: tmp.body, children: null };
    const obj8 = { style: tmp.imageBox, children: null };
    if (null != largeImage) {
      const obj9 = { source: null, accessibilityLabel: null, style: null };
      const tmp10Result4 = previewApplicationId(onClose[26]);
      obj9.source = tmp3(onClose[27]).makeSource(largeImage.src);
      obj9.accessibilityLabel = largeImage.alt;
      obj9.style = tmp.largeImage;
      let tmp25Result = closure_10(tmp10Result4, obj9);
      const tmp3Result15 = tmp3(onClose[27]);
    } else {
      const obj10 = { size: "md", color: previewApplicationId(onClose[9]).colors.ICON_MUTED };
      tmp25Result = closure_10(tmp3(onClose[28]).GameControllerIcon, obj10);
    }
    const items6 = [tmp25Result];
    let tmp25Result9 = null;
    if (null != smallImage) {
      const obj11 = { style: tmp.smallImageWrap, children: null };
      const obj12 = { source: null, accessibilityLabel: null, style: null };
      const tmp10Result5 = previewApplicationId(onClose[26]);
      obj12.source = tmp3(onClose[27]).makeSource(smallImage.src);
      obj12.accessibilityLabel = smallImage.alt;
      obj12.style = tmp.smallImage;
      obj11.children = closure_10(tmp10Result5, obj12);
      tmp25Result9 = closure_10(tmp26, obj11);
      const tmp3Result16 = tmp3(onClose[27]);
    }
    items6[1] = tmp25Result9;
    obj8.children = items6;
    const items7 = [closure_11(previewActivityJoinSecret, obj8)];
    const obj13 = { style: tmp.details, children: null };
    const obj14 = { href: details_url, children: null };
    const obj15 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: name };
    obj14.children = closure_10(tmp3(onClose[25]).Text, obj15);
    const items8 = [closure_10(MaybeLink, obj14), , ,];
    let tmp25Result10 = null;
    if (null != tmp17) {
      tmp25Result10 = null;
      if ("" !== tmp17) {
        const obj16 = { href: tmp18, children: null };
        const obj17 = { variant: "body-xs/medium", color: "text-default", lineClamp: 1, children: tmp17 };
        obj16.children = closure_10(tmp3(onClose[25]).Text, obj17);
        tmp25Result10 = closure_10(MaybeLink, obj16);
      }
    }
    items8[1] = tmp25Result10;
    let tmp23Result = null;
    if (!tmp19) {
      if (null == large_text) {
        tmp23Result = null;
      }
      const obj18 = { style: tmp.stateRow, children: null };
      let tmp25Result11 = null;
      if (null != large_text) {
        tmp25Result11 = null;
        if ("" !== large_text) {
          const obj19 = { href: large_url, children: null };
          const obj20 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: large_text };
          obj19.children = closure_10(tmp3(onClose[25]).Text, obj20);
          tmp25Result11 = closure_10(MaybeLink, obj19);
        }
      }
      const items9 = [tmp25Result11];
      let tmp25Result12 = null;
      if (null != previewActivityPartyText) {
        const obj21 = {
          variant: "body-xs/medium",
          color: "text-subtle",
          lineClamp: 1,
          children: previewActivityPartyText,
        };
        tmp25Result12 = closure_10(tmp3(onClose[25]).Text, obj21);
      }
      items9[1] = tmp25Result12;
      obj18.children = items9;
      tmp23Result = closure_11(tmp26, obj18);
    }
    items8[2] = tmp23Result;
    const obj22 = { activity, style: tmp.badges };
    items8[3] = closure_10(previewApplicationId(onClose[29]), obj22);
    obj13.children = items8;
    items7[1] = closure_11(previewActivityJoinSecret, obj13);
    obj7.children = items7;
    const items10 = [closure_11(previewActivityJoinSecret, obj7), , ,];
    let tmp25Result13 = null;
    if (previewApplicationId(onClose[30])(activity)) {
      const obj23 = { start: activity.timestamps.start, end: activity.timestamps.end };
      tmp25Result13 = closure_10(previewApplicationId(onClose[31]), obj23);
    }
    items10[1] = tmp25Result13;
    if (buttons.length > 0) {
      const obj24 = {
        style: tmp.actions,
        children: buttons.map((text, index) => {
          closure_0 = tmp;
          let obj = { variant: "secondary", size: "sm", text, icon: null, iconPosition: "end", onPress: null };
          let tmp2Result;
          if (null != closure_6[index]) {
            tmp2Result = refs(LinkExternalSmallIcon.LinkExternalSmallIcon, {});
          }
          obj.icon = tmp2Result;
          obj.onPress = function onPress() {
            if (null != closure_0) {
              const url = previewApplicationId(onClose[10]).safeParseWithQuery(tmp);
              let protocol;
              if (url != null) {
                protocol = url.protocol;
              }
              let tmp3 = null != protocol;
              if (tmp3) {
                let hostname;
                if (url != null) {
                  hostname = url.hostname;
                }
                tmp3 = null != hostname;
              }
              if (tmp3) {
                const obj2 = { href: null, trusted: false };
                const obj = projectId(onClose[11]);
                obj2.href = previewApplicationId(onClose[10]).format(url);
                obj.handleClick(obj2);
                const tmp7Result = previewApplicationId(onClose[10]);
              }
              const obj4 = previewApplicationId(onClose[10]);
            }
          };
          return refs(components_Button_Button.Button, obj, "" + index + ":" + text);
        }),
      };
      let tmp25Result14 = closure_10(tmp26, obj24);
    } else {
      tmp25Result14 = null;
      if (result) {
        const obj25 = { style: tmp.actions, children: null };
        if (isSelf) {
          const obj26 = { children: null };
          const obj27 = {
            variant: "secondary",
            size: "sm",
            icon: closure_10(tmp3(onClose[34]).DoorEnterIcon, {}),
            text: null,
            disabled: true,
            onPress: null,
          };
          const intl4 = tmp3(onClose[20]).intl;
          obj27.text = intl4.string(previewApplicationId(onClose[22]).RCAaRG);
          obj27.onPress = function onPress() {};
          const items11 = [closure_10(tmp3(onClose[32]).Button, obj27)];
          const obj28 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hint, children: null };
          const intl5 = tmp3(onClose[20]).intl;
          obj28.children = intl5.string(previewApplicationId(onClose[22]).zzvhcG);
          items11[1] = closure_10(tmp3(onClose[25]).Text, obj28);
          obj26.children = items11;
          let tmp23Result2 = closure_11(closure_12, obj26);
        } else {
          tmp23Result2 = null;
          if (null != previewActivityJoinSecret) {
            const obj29 = {
              variant: "primary",
              size: "sm",
              icon: closure_10(tmp3(onClose[34]).DoorEnterIcon, {}),
              text: null,
              disabled: null,
              onPress: null,
            };
            const intl2 = tmp3(onClose[20]).intl;
            const tmp10Result6 = previewApplicationId(onClose[22]);
            obj29.text = intl2.string(tmp2[0] ? tmp10Result6.MqK4L0 : tmp10Result6.RCAaRG);
            obj29.disabled = !tmp9;
            obj29.onPress = callback;
            const items12 = [closure_10(tmp3(onClose[32]).Button, obj29)];
            let tmp25Result15 = null;
            if (!tmp9) {
              const obj30 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hint, children: null };
              const intl3 = tmp3(onClose[20]).intl;
              obj30.children = intl3.string(previewApplicationId(onClose[22]).y6yM5N);
              tmp25Result15 = closure_10(tmp3(onClose[25]).Text, obj30);
            }
            const obj31 = { children: null };
            items12[1] = tmp25Result15;
            obj31.children = items12;
            tmp23Result2 = closure_11(closure_12, obj31);
          }
        }
        obj25.children = tmp23Result2;
        closure_10(tmp26, obj25);
      }
    }
    items10[2] = tmp25Result14;
    const obj32 = { variant: "body-xs/normal", color: "text-muted", children: tmp20Result };
    items10[3] = closure_10(tmp3(onClose[25]).Text, obj32);
    obj4.children = items10;
    return closure_11(previewApplicationId(onClose[24]), obj4);
  }
  Dr7eiy = previewApplicationId(onClose[22]).Dr7eiy;
  tmp18 = tmp16 ? activity.details_url : activity.state_url;
  const tmp3Result13 = projectId(onClose[17]);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11, Fragment: closure_12 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  card: { gap: nativeDefault.space.PX_12 },
  cardTitle: null,
  previewTag: null,
  body: null,
  imageBox: null,
  largeImage: null,
  smallImageWrap: null,
  smallImage: null,
  details: null,
  stateRow: null,
  badges: null,
  actions: null,
  hint: null,
};
let obj3 = { gap: nativeDefault.space.PX_12 };
obj2.cardTitle = { marginBottom: nativeDefault.space.PX_0 };
let obj4 = { marginBottom: nativeDefault.space.PX_0 };
obj2.previewTag = {
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let obj5 = {
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.body = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let size = {
  width: 60,
  height: 60,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
};
obj2.imageBox = size;
const size1 = { width: 60, height: 60, borderRadius: nativeDefault.radii.xs };
obj2.largeImage = size1;
const rect = {
  position: "absolute",
  right: -nativeDefault.space.PX_4,
  bottom: -nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  borderWidth: 2,
  borderColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
obj2.smallImageWrap = rect;
const size2 = { width: 24, height: 24, borderRadius: nativeDefault.radii.round };
obj2.smallImage = size2;
let obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.details = { flex: 1, gap: nativeDefault.space.PX_4 };
let obj7 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj2.stateRow = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
let obj8 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
obj2.badges = { flexDirection: "row", flexWrap: "wrap", columnGap: nativeDefault.space.PX_8 };
let obj9 = { flexDirection: "row", flexWrap: "wrap", columnGap: nativeDefault.space.PX_8 };
obj2.actions = { gap: nativeDefault.space.PX_6 };
obj2.hint = { textAlign: "center" };
let closure_13 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/presence/native/ConjurePreviewActivityProfileCard.tsx");

export default function ConjurePreviewActivityProfileCard(projectId) {
  projectId = projectId.projectId;
  const userId = projectId.userId;
  const isSelf = projectId.isSelf;
  let previewApplicationId;
  ({ previewFrameId, style, onClose } = projectId);
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(isSelf[13]).useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(projectId),
    items1,
  );
  if (previewApplicationId == null) {
    let prop;
    if (stateFromStores != null) {
      prop = stateFromStores.preview_application_id;
    }
    previewApplicationId = prop;
  }
  if (previewApplicationId == null) {
    application_id = undefined;
    if (stateFromStores != null) {
      application_id = stateFromStores.application_id;
    }
    previewApplicationId = application_id;
  }
  if (previewApplicationId == null) {
    previewApplicationId = null;
  }
  const obj = projectId(isSelf[13]);
  const items2 = [ConjurePreviewPresenceStore];
  const items3 = [isSelf, previewApplicationId, projectId, userId];
  const stateFromStores1 = projectId(isSelf[13]).useStateFromStores(
    items2,
    () => {
      if (isSelf) {
        let localActivity = null;
        if (null != previewApplicationId) {
          localActivity = ConjurePreviewPresenceStore.getLocalActivity(tmp6);
        }
        let activity = localActivity;
      } else {
        const remoteEntries = ConjurePreviewPresenceStore.getRemoteEntries(projectId);
        const found = remoteEntries.find((userId) => userId.userId === userId);
        activity = undefined;
        if (found != null) {
          activity = found.activity;
        }
        if (activity == null) {
          activity = null;
        }
      }
      return activity;
    },
    items3,
  );
  let tmp8 = null;
  if (null != stateFromStores1) {
    const obj2 = {
      projectId,
      project: stateFromStores,
      activity: stateFromStores1,
      isSelf,
      previewApplicationId,
      previewFrameId,
      style,
      onClose,
    };
    tmp8 = closure_10(ConjurePreviewActivityProfileCardContent, obj2);
  }
  return tmp8;
}
