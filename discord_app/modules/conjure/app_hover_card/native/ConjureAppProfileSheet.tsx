// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfileSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import conjureSharedProjectSurfaces from "../../share/conjureSharedProjectSurfaces.tsx";
import ConjureAppProfileCreatorDefault from "ConjureAppProfileCreator.tsx";
import openConjureAppProfileSheet from "openConjureAppProfileSheet.tsx";
import useConjureProjectCreator from "../../projects/useConjureProjectCreator.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(openConjureAppProfileSheet.CONJURE_APP_PROFILE_SHEET_KEY);
}
function Creator(arg0) {
  ({ project, guildId } = arg0);
  const creator = useConjureProjectCreator.useConjureProjectPeople(project).creator;
  let tmp2 = null;
  if (null != creator) {
    const obj2 = { creator, guildId, onClose: hideSheet };
    tmp2 = hasOwnProperty(ConjureAppProfileCreatorDefault, obj2);
  }
  return tmp2;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5238);
let obj2 = { state: { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 }, notice: { flexShrink: 1 } };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileSheet.tsx");

export default function ConjureAppProfileSheet(applicationId) {
  ({ guildId, ticket } = applicationId);
  let project;
  let project1;
  const tmp = closure_7();
  const tmp4 = project(project1[7])(applicationId.applicationId, ticket);
  project = null;
  if ("ready" === tmp4.type) {
    project = tmp4.project;
  }
  project1 = null;
  if ("ready" === tmp4.type) {
    project1 = null;
    if (tmp4.canRemix) {
      project1 = tmp4.project;
    }
  }
  items = [project1, ticket];
  const items1 = [project];
  const memo = noop.useMemo(() => ({ project: project1, ticket }), items);
  const memo1 = noop.useMemo(() => {
    let supported_surfaces;
    if (project != null) {
      supported_surfaces = project.supported_surfaces;
    }
    if (supported_surfaces == null) {
      supported_surfaces = [];
    }
    return conjureSharedProjectSurfaces.conjureSharedProjectTypes(supported_surfaces);
  }, items1);
  if ("ready" === tmp4.type) {
    let application = tmp4.application;
  } else {
    application = null;
  }
  ({ coverURL, onCoverError } = project(project1[9])(application));
  const type = tmp4.type;
  if ("loading" === type) {
    const obj2 = { style: tmp.state, children: closure_5(ticket(tmp3[10]).ActivityIndicator, {}) };
    let tmp24Result2 = closure_5(View, obj2);
  } else {
    if ("unavailable" !== type) {
      if ("no_access" !== type) {
        if ("expired" !== type) {
          if ("info_only" === type) {
            const obj3 = {
              application: tmp4.application,
              coverURL,
              onCoverError,
              onClose: hideSheet,
              types: memo1,
              hasFullDescription: true,
              actions: null,
            };
            const obj4 = { variant: "body-sm/normal", color: "text-muted", children: null };
            const intl = ticket(tmp3[14]).intl;
            obj4.children = intl.string(tmp2(tmp3[15])["2DSRxV"]);
            obj3.actions = closure_5(ticket(tmp3[13]).Text, obj4);
            tmp24Result2 = closure_5(tmp2(tmp3[16]), obj3);
            const tmp2Result = tmp2(tmp3[16]);
          } else if ("ready" === type) {
            const obj5 = {
              application: tmp4.application,
              coverURL,
              onCoverError,
              onClose: hideSheet,
              types: memo1,
              hasFullDescription: true,
              actions: null,
              footer: null,
            };
            const obj6 = { remixProject: null, editProject: null, guildId, linkRemix: memo, onClose: hideSheet };
            obj5.actions = closure_5(tmp2(tmp3[17]), obj6);
            let tmp24Result = null;
            if (null != project) {
              const obj = { project, guildId };
              tmp24Result = closure_5(Creator, obj);
            }
            obj5.footer = tmp24Result;
            tmp24Result2 = closure_5(tmp2(tmp3[16]), obj5);
            const tmp2Result2 = tmp2(tmp3[16]);
          }
        }
      }
    }
    const obj7 = {
      direction: "horizontal",
      spacing: tmp2(tmp3[4]).space.PX_8,
      align: "center",
      justify: "center",
      style: tmp.state,
      children: null,
    };
    const obj8 = { size: "sm", color: tmp2(tmp3[4]).colors.TEXT_MUTED };
    const items2 = [closure_5(ticket(tmp3[12]).LockIcon, obj8)];
    const obj9 = { variant: "body-sm/medium", color: "text-muted", style: tmp.notice, children: null };
    const intl2 = ticket(tmp3[14]).intl;
    if ("expired" === tmp4.type) {
      let mQma36 = tmp2(tmp3[15]).wahvH2;
    } else {
      mQma36 = tmp2(tmp3[15]).mQma36;
    }
    obj9.children = intl2.string(mQma36);
    items2[1] = closure_5(ticket(tmp3[13]).Text, obj9);
    obj7.children = items2;
    tmp24Result2 = closure_6(ticket(tmp3[11]).Stack, obj7);
  }
  return closure_5(ticket(project1[18]).ActionSheet, {
    startExpanded: true,
    handleDisabled: null != coverURL,
    children: tmp24Result2,
  });
}
