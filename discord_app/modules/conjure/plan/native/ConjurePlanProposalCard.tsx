// discord_app/modules/conjure/plan/native/ConjurePlanProposalCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import MarkupUtilsDefault from "../../../markup/MarkupUtils.tsx";
import useConjureAttachmentImage from "../../chat/useConjureAttachmentImage.tsx";
import openConjureNativeImages from "../../chat/native/openConjureNativeImages.tsx";
import ConjureNativeMarkdown from "../../chat/native/ConjureNativeMarkdown.tsx";
import conjurePlanOverlayDesign from "../conjurePlanOverlayDesign.tsx";
import conjurePlanDesign from "../conjurePlanDesign.tsx";
import useConjureOverlayBackgroundDefault from "../../preview/useConjureOverlayBackground.tsx";
import _modDef19365 from "../../../../../_runtime/metro/19365__.js";
import ConjurePlanWidgetDefault from "ConjurePlanWidget.tsx";
import ConjurePlanAutomodExamplesDefault from "ConjurePlanAutomodExamples.tsx";
import ConjurePlanBotPreviewDefault from "ConjurePlanBotPreview.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
function PlanOverlayWidget(arg0) {
  ({ projectId, src, alt, size, onError } = arg0);
  const tmp = closure_14();
  const tmp4Result = useConjureOverlayBackgroundDefault(projectId, _modDef19365);
  const size2 = conjurePlanOverlayDesign.conjurePlanOverlayWidgetBox(size);
  const obj2 = { style: tmp.overlayDesign, children: null };
  let tmp9Result = null;
  if (null != tmp4Result.src) {
    if (typeof tmp4Result.src === "string") {
      const obj3 = { uri: tmp4Result.src };
      let src2 = obj3;
    } else {
      src2 = tmp4Result.src;
    }
    const obj4 = {
      source: src2,
      style: null,
      resizeMode: "cover",
      blurRadius: null,
      onError: null,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    };
    items = [absoluteFill.absoluteFill, tmp4Result.blurred && tmp.blurredBackground];
    obj4.style = items;
    let num;
    if (tmp4Result.blurred) {
      num = 4;
    }
    obj4.blurRadius = num;
    obj4.onError = tmp4Result.handleError;
    tmp9Result = closure_1_11(FastImageDefault, obj4);
    const tmp2Result = FastImageDefault;
  }
  const items1 = [tmp9Result];
  const obj5 = {
    source: { uri: src },
    style: null,
    resizeMode: "contain",
    onError,
    accessible: true,
    accessibilityRole: "image",
    accessibilityLabel: alt,
  };
  const items2 = [tmp.overlayWidget, { width: size2.width, height: size2.height }];
  obj5.style = items2;
  items1[1] = closure_1_11(FastImageDefault, obj5);
  obj2.children = items1;
  return application_id(React6, obj2);
}
function PlanDesign(projectId) {
  projectId = projectId.projectId;
  const design = projectId.design;
  const alt = projectId.alt;
  let tmp = closure_14();
  const conjureAttachmentImage = projectId(alt[12]).useConjureAttachmentImage(projectId, design.id);
  const src = conjureAttachmentImage.src;
  if (conjureAttachmentImage.gone) {
    return null;
  } else {
    const obj2 = {
      onPress() {
        items = [{ id: design.id, alt }];
        return openConjureNativeImages.openConjureNativeImages(projectId, items, 0);
      },
      accessibilityRole: "imagebutton",
      accessibilityLabel: alt,
      accessibilityHint: null,
      children: null,
    };
    const intl = tmp2(tmp3[14]).intl;
    obj2.accessibilityHint = intl.string(design(tmp3[15]).TvAPIm);
    if (null == src) {
      const obj3 = { style: tmp.design, children: null };
      tmp = closure_6;
      obj3.children = closure_11(closure_6, { size: "small" });
      let tmp6Result = closure_11(closure_9, obj3);
    } else {
      const obj4 = { source: null, style: null, resizeMode: "contain", onError: null };
      const obj5 = { uri: src };
      obj4.source = obj5;
      obj4.style = tmp.design;
      obj4.onError = tmp5;
      tmp6Result = closure_11(tmp8(tmp3[11]), obj4);
    }
    obj2.children = tmp6Result;
    closure_11(closure_7, obj2);
    tmp8 = design;
  }
  const obj = projectId(alt[12]);
  tmp2 = projectId;
}
function PlanOverlayDesign(projectId) {
  projectId = projectId.projectId;
  const design = projectId.design;
  c4 = undefined;
  c5 = undefined;
  const tmp = closure_14();
  dependencyMap = tmp;
  const conjureAttachmentImage = projectId(19107).useConjureAttachmentImage(projectId, design.id);
  ({ src, handleError, gone } = conjureAttachmentImage);
  let obj = projectId(19107);
  const conjurePlanOverlaySlides = projectId(19366).useConjurePlanOverlaySlides({ ready: null != src });
  const slide = conjurePlanOverlaySlides.slide;
  ({ labels, pick: c4 } = conjurePlanOverlaySlides);
  if (gone) {
    return null;
  } else {
    const intl = tmp2(1113).intl;
    const stringResult = intl.string(design(4381).mjryK4);
    c5 = stringResult;
    const intl2 = tmp2(1113).intl;
    const stringResult1 = intl2.string(design(4381)["rPpf5/"]);
    const obj4 = { style: tmp.stack, children: null };
    const obj5 = {
      onPressIn: tmp6,
      onPress() {
        items = [{ id: design.id, alt }];
        return openConjureNativeImages.openConjureNativeImages(projectId, items, 0);
      },
      accessibilityRole: "imagebutton",
      accessibilityLabel: null,
      accessibilityHint: null,
      children: null,
    };
    let tmp15 = stringResult1;
    if (0 === slide) {
      tmp15 = stringResult;
    }
    obj5.accessibilityLabel = tmp15;
    const intl3 = tmp2(1113).intl;
    obj5.accessibilityHint = intl3.string(design(4381).TvAPIm);
    if (null == src) {
      const obj6 = { style: null, children: null };
      items = [,];
      ({ overlayDesign: arr2[0], overlayWidgetSlide: arr2[1] } = tmp);
      obj6.style = items;
      obj6.children = closure_11(closure_6, { size: "small" });
      let tmp12Result = closure_11(closure_9, obj6);
    } else if (tmp14) {
      const obj7 = { style: null, children: null };
      const items1 = [,];
      ({ overlayDesign: arr[0], overlayWidgetSlide: arr[1] } = tmp);
      obj7.style = items1;
      const obj8 = { source: null, style: null, resizeMode: "contain", onError: null };
      const obj9 = { uri: src };
      obj8.source = obj9;
      obj8.style = tmp.overlayFullWidget;
      obj8.onError = handleError;
      obj7.children = closure_11(tmp7(5958), obj8);
      tmp12Result = closure_11(closure_9, obj7);
    } else {
      const obj10 = { projectId, src, alt: stringResult1, size: projectId.size, onError: handleError };
      tmp12Result = closure_11(PlanOverlayWidget, obj10);
    }
    obj5.children = tmp12Result;
    const items2 = [closure_11(closure_7, obj5)];
    const obj11 = { style: tmp.slidePicker, accessibilityRole: "tablist", accessibilityLabel: null, children: null };
    const intl4 = tmp2(1113).intl;
    obj11.accessibilityLabel = intl4.string(design(4381).EH36X6);
    obj11.children = labels.map((children, index) => {
      closure_0 = index;
      items = [closure_2.slideButton];
      let slideButtonActive = tmp3;
      if (slide === index) {
        slideButtonActive = closure_2.slideButtonActive;
      }
      const obj = {
        style: items,
        onPress() {
          return c4(closure_0);
        },
        accessibilityRole: "tab",
        accessibilityState: { selected: slide === index },
        children: null,
      };
      items[1] = slideButtonActive;
      let str = "text-muted";
      if (slide === index) {
        str = "text-default";
      }
      obj.children = closure_1_11(projectId(closure_2[17]).Text, { variant: "body-xs/medium", color: str, children });
      return closure_1_11(closure_1_7, obj, children);
    });
    items2[1] = closure_11(closure_9, obj11);
    obj4.children = items2;
    return closure_12(closure_9, obj4);
  }
  const obj2 = projectId(19366);
  const obj3 = { ready: null != src };
}
function PlanReference(arg0) {
  c0 = undefined;
  ({ projectId, id, alt, onOpen } = arg0);
  let tmp = closure_14();
  const conjureAttachmentImage = useConjureAttachmentImage.useConjureAttachmentImage(projectId, id);
  const src = conjureAttachmentImage.src;
  ({ gone, handleError } = conjureAttachmentImage);
  [tmp5, c0] = noop.useState(null);
  if (gone) {
    return null;
  } else {
    let num2 = 64;
    if (null != tmp5) {
      const _Math = Math;
      num2 = Math.min(192, 64 * tmp5);
    }
    const obj2 = {
      onPress: onOpen,
      style: null,
      accessibilityRole: "imagebutton",
      accessibilityLabel: null,
      children: null,
    };
    items = [tmp.reference];
    const obj3 = { width: num2 };
    items[1] = obj3;
    obj2.style = items;
    obj2.accessibilityLabel = alt;
    let tmp7Result = null;
    if (null != src) {
      const obj4 = { source: null, style: null, resizeMode: "contain", onLoad: null, onError: null, accessible: false };
      const obj5 = { uri: src };
      obj4.source = obj5;
      obj4.style = tmp.referenceImage;
      obj4.onLoad = function onLoad(nativeEvent) {
        nativeEvent = nativeEvent.nativeEvent;
        let source = nativeEvent;
        if ("source" in nativeEvent) {
          source = nativeEvent.source;
        }
        if (tmp) {
          _undefined(source.width / source.height);
        }
        tmp = source.width > 0 && source.height > 0;
      };
      obj4.onError = handleError;
      tmp7Result = closure_1_11(FastImageDefault, obj4);
    }
    obj2.children = tmp7Result;
    return closure_1_11(metroImportDefault, obj2);
  }
  const tmp4 = _slicedToArray(noop.useState(null), 2);
}
function PlanReferences(projectId) {
  projectId = projectId.projectId;
  const tmp = closure_14();
  const result = projectId(19361).conjurePlanReferenceImages(projectId.proposal);
  importDefault = result;
  let tmp4 = null;
  if (0 !== result.length) {
    const obj2 = { style: tmp.stack, children: null };
    const obj3 = { variant: "body-xs/medium", color: "text-muted", children: null };
    const intl = tmp2(1113).intl;
    obj3.children = intl.string(_modDef4381.ubBJcy);
    items = [closure_11(tmp2(5762).Text, obj3)];
    const obj4 = {
      style: tmp.referenceList,
      children: result.map((alt, index) => {
        const id = alt.id;
        projectId = index;
        return closure_1_11(
          PlanReference,
          {
            projectId,
            id,
            alt: alt.alt,
            onOpen() {
              return openConjureNativeImages.openConjureNativeImages(projectId, c1, closure_0);
            },
          },
          id,
        );
      }),
    };
    items[1] = closure_11(closure_9, obj4);
    obj2.children = items;
    tmp4 = closure_12(closure_9, obj2);
  }
  return tmp4;
}
get_ActivityIndicator = fn(17);
({
  ActivityIndicator: closure_6,
  Pressable: metroImportDefault,
  StyleSheet: closure_8,
  View: closure_9,
} = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  surface: { padding: 0, overflow: "hidden" },
  content: { padding: nativeDefault.space.PX_12 },
  whatChanged: null,
  footer: null,
  replyHint: null,
  design: null,
  overlayDesign: null,
  blurredBackground: null,
  overlayWidget: null,
  stack: null,
  overlayWidgetSlide: null,
  overlayFullWidget: null,
  slidePicker: null,
  slideButton: null,
  slideButtonActive: null,
  referenceList: null,
  reference: null,
  referenceImage: null,
};
let obj3 = { padding: nativeDefault.space.PX_12 };
obj2.whatChanged = { gap: nativeDefault.space.PX_8 };
let obj4 = { gap: nativeDefault.space.PX_8 };
obj2.footer = {
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  rowGap: nativeDefault.space.PX_8,
  columnGap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_12,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_MUTED,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
};
obj2.replyHint = { flexShrink: 1 };
let obj5 = {
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  rowGap: nativeDefault.space.PX_8,
  columnGap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_12,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_MUTED,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
};
obj2.design = {
  width: "100%",
  aspectRatio: 1.5,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  alignItems: "center",
  justifyContent: "center",
};
let obj6 = {
  width: "100%",
  aspectRatio: 1.5,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  alignItems: "center",
  justifyContent: "center",
};
obj2.overlayDesign = {
  width: "100%",
  aspectRatio: fn(19359).CONJURE_PLAN_OVERLAY_SCENE_ASPECT_RATIO,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  overflow: "hidden",
};
let obj8 = { transform: null };
let items = [{ scale: 1.04 }];
obj8.transform = items;
obj2.blurredBackground = obj8;
let obj7 = {
  width: "100%",
  aspectRatio: fn(19359).CONJURE_PLAN_OVERLAY_SCENE_ASPECT_RATIO,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  overflow: "hidden",
};
obj2.overlayWidget = {
  position: "absolute",
  top: fn(19359).CONJURE_PLAN_OVERLAY_WIDGET_TOP,
  end: fn(19359).CONJURE_PLAN_OVERLAY_WIDGET_END,
};
let obj9 = {
  position: "absolute",
  top: fn(19359).CONJURE_PLAN_OVERLAY_WIDGET_TOP,
  end: fn(19359).CONJURE_PLAN_OVERLAY_WIDGET_END,
};
obj2.stack = { gap: nativeDefault.space.PX_8 };
let obj10 = { gap: nativeDefault.space.PX_8 };
obj2.overlayWidgetSlide = { padding: nativeDefault.space.PX_16, alignItems: "center", justifyContent: "center" };
obj2.overlayFullWidget = { width: "100%", height: "100%" };
let obj11 = { padding: nativeDefault.space.PX_16, alignItems: "center", justifyContent: "center" };
obj2.slidePicker = { flexDirection: "row", gap: nativeDefault.space.PX_4 };
let obj12 = { flexDirection: "row", gap: nativeDefault.space.PX_4 };
obj2.slideButton = {
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.round,
};
let obj13 = {
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.round,
};
obj2.slideButtonActive = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
let obj14 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj2.referenceList = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
let obj15 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
obj2.reference = {
  height: 64,
  overflow: "hidden",
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
};
obj2.referenceImage = { width: "100%", height: "100%" };
let closure_14 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/plan/native/ConjurePlanProposalCard.tsx");

export default function ConjurePlanProposalCard(projectId) {
  projectId = projectId.projectId;
  const proposal = projectId.proposal;
  ({ version, superseded } = projectId);
  if (superseded === undefined) {
    superseded = false;
  }
  let flag = projectId.expanded;
  if (flag === undefined) {
    flag = true;
  }
  const onApprove = projectId.onApprove;
  _slicedToArray = undefined;
  let botExchanges;
  let conjurePlanCommandExchanges;
  let ui;
  c8 = undefined;
  closure_9 = undefined;
  closure_10 = undefined;
  closure_11 = undefined;
  closure_12 = undefined;
  let ref;
  closure_14 = undefined;
  let tmp = closure_14();
  dependencyMap = tmp;
  const trimmed = proposal.summary.trim();
  let str3;
  if (proposal.what_changed != null) {
    str3 = str2.trim();
  }
  if (str3 == null) {
    str3 = "";
  }
  items = [trimmed];
  const memo = botExchanges.useMemo(
    () => MarkupUtilsDefault.parse(trimmed, true, ConjureNativeMarkdown.CONJURE_MARKUP_OPTIONS),
    items,
  );
  const conjurePlanSlashCommandNames = projectId(19367).useConjurePlanSlashCommandNames(proposal.commands);
  let obj = projectId(19367);
  _slicedToArray = projectId(19370).useConjurePlanWidget(projectId, proposal);
  let obj2 = projectId(19370);
  botExchanges = projectId(19373).useConjurePlanBotExchanges(proposal).botExchanges;
  let obj3 = projectId(19373);
  conjurePlanCommandExchanges = projectId(19373).useConjurePlanCommandExchanges(proposal);
  let obj4 = projectId(19373);
  ui = projectId(19359).conjurePlanDesignPreviews(proposal);
  let obj5 = projectId(19359);
  let items1 = [closure_10];
  const items2 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items1,
    () => {
      const project = ConjureProjectStore.getProject(projectId);
      let name;
      if (project != null) {
        name = project.name;
      }
      return name;
    },
    items2,
  );
  let obj6 = projectId(504);
  const items3 = [closure_10];
  const items4 = [projectId];
  const stateFromStores1 = projectId(504).useStateFromStores(
    items3,
    () => {
      const project = ConjureProjectStore.getProject(projectId);
      let install_scope;
      if (project != null) {
        install_scope = project.install_scope;
      }
      return "guild" === install_scope;
    },
    items4,
  );
  let obj7 = projectId(504);
  const tmp11 = proposal(19375)(projectId);
  [tmp13, c8] = botExchanges.useState(false);
  closure_9 = botExchanges.useRef(false);
  closure_10 = botExchanges.useRef(false);
  closure_11 = botExchanges.useRef(true);
  const effect = botExchanges.useEffect(() => {
    closure_11.current = true;
    return () => {
      closure_1_11.current = false;
    };
  }, []);
  closure_12 = tmp15;
  const items5 = [null != onApprove];
  const effect1 = botExchanges.useEffect(() => {
    if (!closure_12) {
      closure_10.current = false;
      closure_9.current = false;
      _undefined(false);
    }
  }, items5);
  const items6 = [projectId, proposal];
  const effect2 = botExchanges.useEffect(() => {
    closure_10.current = false;
    closure_9.current = false;
    _undefined(false);
  }, items6);
  ref = botExchanges.useRef({ projectId, proposal, superseded, onApprove });
  ref.current = { projectId, proposal, superseded, onApprove };
  const items7 = [proposal.experiences, botExchanges, conjurePlanCommandExchanges];
  closure_14 = botExchanges.useMemo(() => {
    let experiences = proposal.experiences;
    if (experiences == null) {
      experiences = [];
    }
    const found = experiences.filter((kind) => {
      kind = kind.kind;
      let tmp = "bot" === kind;
      if (!tmp) {
        tmp = "commands" === kind;
      }
      return tmp;
    });
    return new Map(
      found.map((id) => {
        items = [
          id.id,
          projectId(closure_2[26]).getConjurePlanSectionBotExchanges(id, botExchanges, conjurePlanCommandExchanges),
        ];
        return items;
      }),
    );
  }, items7);
  const obj8 = { style: tmp.surface, children: null };
  const obj9 = { style: tmp.content, children: null };
  const tmp12 = _slicedToArray(botExchanges.useState(false), 2);
  if (superseded) {
    if (null != version) {
      const intl2 = tmp4(1113).intl;
      const obj10 = { version };
      let formatToPlainStringResult = intl2.formatToPlainString(tmp10(4381).YZ3qJs, obj10);
    }
    const obj11 = {
      title: formatToPlainStringResult,
      meta: null,
      superseded: null,
      expanded: null,
      onToggleExpanded: null,
      children: null,
    };
    let tmp21Result = null;
    if (superseded) {
      const obj12 = { children: null };
      const intl3 = tmp4(1113).intl;
      obj12.children = intl3.string(tmp10(4381).hF2c41);
      tmp21Result = tmp21(tmp4(19357).ConjureNativeCollapsibleMeta, obj12);
    }
    obj11.meta = tmp21Result;
    obj11.superseded = superseded;
    obj11.expanded = flag;
    obj11.onToggleExpanded = projectId.onToggleExpanded;
    let str4 = stateFromStores;
    if (stateFromStores == null) {
      let experiences = proposal.experiences;
      let name;
      if (experiences != null) {
        const first = experiences[0];
        if (first != null) {
          name = first.name;
        }
      }
      str4 = name;
    }
    if (str4 == null) {
      str4 = "";
    }
    const obj13 = {
      appName: str4,
      inServer: stateFromStores1,
      guild: tmp11,
      intro: null,
      proposal: null,
      renderPreview: null,
      commandNames: null,
    };
    let tmp21Result2 = null;
    if ("" !== trimmed) {
      const obj14 = { variant: "body-md/normal", color: "text-default", children: null };
      const obj15 = { markup: memo, commandNames: conjurePlanSlashCommandNames, size: "body-md" };
      obj14.children = tmp21(tmp4(19383).ConjurePlanCommandMarkup, obj15);
      tmp21Result2 = tmp21(tmp4(5762).Text, obj14);
    }
    const items8 = [tmp21Result2, ,];
    const obj16 = { projectId, proposal };
    items8[1] = tmp21(PlanReferences, obj16);
    let tmp19Result = null;
    if ("" !== str3) {
      const obj17 = { style: tmp.whatChanged, children: null };
      const obj18 = { variant: "body-xs/medium", color: "text-muted", children: null };
      const intl6 = tmp4(1113).intl;
      obj18.children = intl6.string(tmp10(4381).iNS4dl);
      const items9 = [tmp21(tmp4(5762).Text, obj18)];
      const obj19 = { variant: "body-md/normal", color: "text-default", children: null };
      const obj20 = { text: str3, commandNames: conjurePlanSlashCommandNames, size: "body-md" };
      obj19.children = tmp21(tmp4(19383).ConjurePlanCommandText, obj20);
      items9[1] = tmp21(tmp4(5762).Text, obj19);
      obj17.children = items9;
      tmp19Result = tmp19(tmp22, obj17);
    }
    const obj21 = { children: null };
    items8[2] = tmp19Result;
    obj21.children = items8;
    obj13.intro = tmp19(ref, obj21);
    obj13.proposal = proposal;
    obj13.renderPreview = function renderPreview(kind) {
      kind = kind.kind;
      if ("frame" !== kind) {
        if ("overlay_widget" !== kind) {
          if ("user_widget" === kind) {
            let tmp15 = null;
            if (null != closure_4) {
              const obj2 = {};
              const merged = Object.assign(closure_4);
              tmp15 = closure_2_11(ConjurePlanWidgetDefault, obj2);
            }
            return tmp15;
          } else if ("automod" === kind) {
            let tmp10 = null;
            if (null != proposal.automod) {
              tmp10 = null;
              if (proposal.automod.examples.length > 0) {
                const obj3 = { automod: proposal.automod };
                tmp10 = closure_2_11(ConjurePlanAutomodExamplesDefault, obj3);
              }
            }
            return tmp10;
          } else {
            let items1 = closure_14.get(kind.id);
            if (items1 == null) {
              items1 = [];
            }
            let tmp3 = null;
            if (items1.length > 0) {
              const obj = { projectId, exchanges: items1 };
              tmp3 = closure_2_11(ConjurePlanBotPreviewDefault, obj);
            }
            return tmp3;
          }
        }
      }
      ui = ui.ui;
      let experienceId;
      if (ui != null) {
        experienceId = ui.experienceId;
      }
      let tmp25 = null;
      if (kind.id === experienceId) {
        const obj4 = { projectId, design: tmp23.ui.design, alt: null };
        const intl = util.intl;
        obj4.alt = intl.string(conjurePlanDesign.conjurePlanDesignAlt(proposal));
        tmp25 = closure_2_11(PlanDesign, obj4);
      }
      const overlay = tmp23.overlay;
      let experienceId1;
      if (overlay != null) {
        experienceId1 = overlay.experienceId;
      }
      let tmp34 = null;
      if (kind.id === experienceId1) {
        const obj6 = { projectId, design: tmp23.overlay.design, size: tmp23.overlay.size };
        tmp34 = closure_2_11(PlanOverlayDesign, obj6);
      }
      if (null != tmp25) {
        const obj7 = { style: stack.stack, children: null };
        items = [tmp25, tmp34];
        obj7.children = items;
        let tmp38 = application_id(React6, obj7);
      } else {
        tmp38 = null;
      }
      return tmp38;
    };
    obj13.commandNames = conjurePlanSlashCommandNames;
    obj11.children = tmp21(tmp10(19376), obj13);
    obj9.children = tmp21(tmp23, obj11);
    const items10 = [tmp21(tmp22, obj9)];
    let tmp19Result2 = null;
    if (null != onApprove) {
      tmp19Result2 = null;
      if (!superseded) {
        const obj22 = { style: tmp.footer, children: null };
        const obj23 = { text: null, variant: "primary", size: "sm", disabled: null, onPress: null };
        const intl4 = tmp4(1113).intl;
        obj23.text = intl4.string(tmp10(4381)["6S+wRM"]);
        obj23.disabled = tmp13;
        obj23.onPress = trimmed(function* () {
          if (c5 === 2) {
            c5 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp6 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj2 = { value, done: true };
              return obj2;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            try {
              c5 = 2;
              if (0 === c4) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_0 = tmp7;
                  closure_128_0 = undefined;
                  let current6;
                  let current5;
                  if (!ref.current) {
                    if (!ref2.current) {
                      ref.current = true;
                      _undefined(true);
                      c3 = 1;
                      c4 = 2;
                      c5 = 1;
                      const obj4 = { value: tmp3(tmp93[35])(projectId, proposal), done: false };
                      return obj4;
                    }
                  }
                  c5 = 3;
                }
              } else if (1 === tmp7) {
                c3 = 0;
                current5 = closure_129_13.current;
                let tmp72 = current5.projectId === closure_129_0;
                if (tmp72) {
                  tmp72 = current5.proposal === closure_129_1;
                }
                if (tmp72) {
                  closure_129_9.current = false;
                  let current4 = closure_129_11.current;
                  if (current4) {
                    current4 = !closure_129_10.current;
                  }
                  if (current4) {
                    closure_129_8(false);
                  }
                }
                throw tmp93;
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                current5 = closure_129_13.current;
                let tmp52 = current5.projectId === closure_129_0;
                if (tmp52) {
                  tmp52 = current5.proposal === closure_129_1;
                }
                if (tmp52) {
                  closure_129_9.current = false;
                  let current3 = closure_129_11.current;
                  if (current3) {
                    current3 = !closure_129_10.current;
                  }
                  if (current3) {
                    closure_129_8(false);
                  }
                }
                c5 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                closure_128_0 = value;
                current6 = closure_129_13.current;
                if (closure_128_0) {
                  if (closure_129_11.current) {
                    if (current6.projectId === closure_129_0) {
                      if (current6.proposal === closure_129_1) {
                        if (!current6.superseded) {
                          if (null != current6.onApprove) {
                            closure_129_10.current = true;
                            current6.onApprove();
                            c3 = 0;
                            current5 = closure_129_13.current;
                            let tmp20 = current5.projectId === closure_129_0;
                            if (tmp20) {
                              tmp20 = current5.proposal === closure_129_1;
                            }
                            if (tmp20) {
                              closure_129_9.current = false;
                              let current = closure_129_11.current;
                              if (current) {
                                current = !closure_129_10.current;
                              }
                              if (current) {
                                closure_129_8(false);
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
              c3 = 0;
              current5 = closure_129_13.current;
              let tmp34 = current5.projectId === closure_129_0;
              if (tmp34) {
                tmp34 = current5.proposal === closure_129_1;
              }
              if (tmp34) {
                closure_129_9.current = false;
                let current2 = closure_129_11.current;
                if (current2) {
                  current2 = !closure_129_10.current;
                }
                if (current2) {
                  closure_129_8(false);
                }
              }
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } catch (tmp93) {
              if (tmp4 === c3) {
                c5 = tmp2;
                throw tmp93;
              } else {
                c4 = tmp;
              }
            }
          }
        });
        const items11 = [tmp21(tmp4(5776).Button, obj23)];
        const obj24 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.replyHint, children: null };
        const intl5 = tmp4(1113).intl;
        obj24.children = intl5.string(tmp10(4381).IZoqbR);
        items11[1] = tmp21(tmp4(5762).Text, obj24);
        obj22.children = items11;
        tmp19Result2 = tmp19(tmp22, obj22);
      }
    }
    items10[1] = tmp19Result2;
    obj8.children = items10;
    return tmp19(tmp20, obj8);
  }
  let intl = tmp4(1113).intl;
  formatToPlainStringResult = intl.string(tmp10(4381)["3b6e7o"]);
  tmp20 = proposal(19090);
}
