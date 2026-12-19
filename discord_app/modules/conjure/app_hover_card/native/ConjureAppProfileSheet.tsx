// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfileSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import conjureSharedProjectSurfaces from "../../share/conjureSharedProjectSurfaces.tsx";
import openConjureAppProfileSheet from "openConjureAppProfileSheet.tsx";
import useConjureProjectPeople from "../../projects/useConjureProjectPeople.tsx";
import ConjureAppProfileCreatorDefault from "ConjureAppProfileCreator.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import SelectedChannelStore from "../../../../stores/SelectedChannelStore.tsx";

require = fn;
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(openConjureAppProfileSheet.CONJURE_APP_PROFILE_SHEET_KEY);
}
function Creator(arg0) {
  ({ project, guildId } = arg0);
  const creator = useConjureProjectPeople.useConjureProjectPeople(project).creator;
  let tmp2 = null;
  if (null != creator) {
    const obj2 = { creator, guildId, onClose: hideSheet };
    tmp2 = timestampProducer(ConjureAppProfileCreatorDefault, obj2);
  }
  return tmp2;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5299);
let obj2 = { state: { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 }, notice: { flexShrink: 1 } };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileSheet.tsx");

export default function ConjureAppProfileSheet(applicationId) {
  ({ guildId, channelId, ticket } = applicationId);
  let project;
  let project1;
  const tmp = closure_8();
  const tmp4 = project(project1[8])(applicationId.applicationId, ticket);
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
  ({ coverURL, onCoverError } = project(project1[10])(application));
  const type = tmp4.type;
  if ("loading" === type) {
    const obj2 = { style: tmp.state, children: closure_6(ticket(tmp3[11]).ActivityIndicator, {}) };
    let tmp21Result = closure_6(View, obj2);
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
            const intl = ticket(tmp3[15]).intl;
            obj4.children = intl.string(tmp2(tmp3[16])["2DSRxV"]);
            obj3.actions = closure_6(ticket(tmp3[14]).Text, obj4);
            tmp21Result = closure_6(tmp2(tmp3[17]), obj3);
            const tmp2Result = tmp2(tmp3[17]);
          } else if ("ready" === type) {
            const obj5 = { accessibilityViewIsModal: true, onAccessibilityEscape: hideSheet, children: null };
            const obj6 = { shared: tmp4, guildId, channelId: null, ticket: null };
            if (channelId == null) {
              channelId = SelectedChannelStore.getChannelId();
            }
            if (channelId == null) {
              channelId = null;
            }
            obj6.channelId = channelId;
            obj6.ticket = ticket;
            const items2 = [closure_6(tmp2(tmp3[18]), obj6)];
            const obj = {
              application: tmp4.application,
              coverURL: null,
              onCoverError,
              onClose: hideSheet,
              types: [],
              hasFullDescription: true,
              actions: null,
              footer: null,
            };
            const tmp2Result3 = tmp2(tmp3[18]);
            const obj7 = { spacing: tmp2(tmp3[5]).space.PX_16, children: null };
            const obj8 = { shared: tmp4 };
            const items3 = [closure_6(ticket(tmp3[18]).ConjureShareIncludes, obj8)];
            const obj9 = { remixProject: null, editProject: null, guildId, linkRemix: memo, onClose: hideSheet };
            items3[1] = closure_6(tmp2(tmp3[19]), obj9);
            obj7.children = items3;
            obj.actions = closure_7(ticket(tmp3[12]).Stack, obj7);
            let tmp32Result = null;
            if (null != project) {
              const obj10 = { project, guildId };
              tmp32Result = closure_6(Creator, obj10);
            }
            obj.footer = tmp32Result;
            items2[1] = closure_6(tmp2(tmp3[17]), obj);
            obj5.children = items2;
            tmp21Result = closure_7(View, obj5);
            const tmp2Result4 = tmp2(tmp3[17]);
          }
        }
      }
    }
    const obj11 = {
      direction: "horizontal",
      spacing: tmp2(tmp3[5]).space.PX_8,
      align: "center",
      justify: "center",
      style: tmp.state,
      children: null,
    };
    const obj12 = { size: "sm", color: tmp2(tmp3[5]).colors.TEXT_MUTED };
    const items4 = [closure_6(ticket(tmp3[13]).LockIcon, obj12)];
    const obj13 = { variant: "body-sm/medium", color: "text-muted", style: tmp.notice, children: null };
    const intl2 = ticket(tmp3[15]).intl;
    if ("expired" === tmp4.type) {
      let mQma36 = tmp2(tmp3[16]).wahvH2;
    } else {
      mQma36 = tmp2(tmp3[16]).mQma36;
    }
    obj13.children = intl2.string(mQma36);
    items4[1] = closure_6(ticket(tmp3[14]).Text, obj13);
    obj11.children = items4;
    tmp21Result = closure_7(ticket(tmp3[12]).Stack, obj11);
  }
  let handleDisabled = "info_only" === tmp4.type;
  if (handleDisabled) {
    handleDisabled = null != coverURL;
  }
  return closure_6(ticket(project1[20]).ActionSheet, { startExpanded: true, handleDisabled, children: tmp21Result });
}
