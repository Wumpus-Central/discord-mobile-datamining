// discord_app/modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal.tsx";
import prefetchGameOrganizationAccountLinkStateDefault from "../prefetchGameOrganizationAccountLinkState.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";

const require = fn;
const ActivityIndicator = fn(17).ActivityIndicator;
const GameOrganizationInviteConstants = fn(11852);
({ GameOrganizationInviteJoinImpressionSteps: closure_6, GAME_ORGANIZATION_JOIN_ACTION_SHEET_KEY: metroImportDefault } =
  GameOrganizationInviteConstants);
const jsx = fn(21).jsx;
const createStyles = fn(5299);
let obj2 = { loading: { paddingVertical: nativeDefault.space.PX_32 } };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx",
);

export default function GameOrganizationJoinActionSheet(code) {
  code = code.code;
  const analyticsLocations = code.analyticsLocations;
  let id2;
  let gameOrganizationAccountLinkStatus;
  let startAuthorization;
  const tmp4 = analyticsLocations(id2[7])(code);
  let id;
  const tmp = closure_9();
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  const tmp5 = analyticsLocations(id2[8]);
  let id1;
  const tmp5Result = analyticsLocations(id2[8])(id);
  if (tmp4 != null) {
    id1 = tmp4.application.id;
  }
  const tmp2ResultResult = analyticsLocations(id2[9])(id1);
  id2 = undefined;
  if (tmp4 != null) {
    id2 = tmp4.application.id;
  }
  const tmp2Result = analyticsLocations(id2[9]);
  items = [ApplicationStore];
  const stateFromStores = code(id2[10]).useStateFromStores(items, () => ApplicationStore.getApplication(id2));
  let obj = code(id2[10]);
  gameOrganizationAccountLinkStatus = code(id2[11]).useGameOrganizationAccountLinkStatus(id2);
  startAuthorization = tmp2(tmp3[12])(stateFromStores).startAuthorization;
  const items1 = [code];
  const effect = gameOrganizationAccountLinkStatus.useEffect(() => {
    prefetchGameOrganizationAccountLinkStateDefault(code);
  }, items1);
  const items2 = [gameOrganizationAccountLinkStatus, code];
  const effect1 = gameOrganizationAccountLinkStatus.useEffect(() => {
    if ("linked" === gameOrganizationAccountLinkStatus) {
      ActionSheetActionCreatorsDefault.hideActionSheet(metroImportDefault);
      openGameOrganizationJoinModalDefault(code);
    }
  }, items2);
  const items3 = [analyticsLocations, startAuthorization, code];
  const callback = gameOrganizationAccountLinkStatus.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet(metroImportDefault);
    startAuthorization({
      analyticsLocations,
      onSuccess() {
        return analyticsLocations(id2[15])(code);
      },
    });
  }, items3);
  if ("needs_link" === gameOrganizationAccountLinkStatus) {
    let LINK_ACCOUNT = constants.LINK_ACCOUNT;
  } else {
    let tmp18 = "error" !== gameOrganizationAccountLinkStatus;
    if (tmp18) {
      tmp18 = "link_unavailable" !== gameOrganizationAccountLinkStatus;
    }
    LINK_ACCOUNT = null;
    if (!tmp18) {
      LINK_ACCOUNT = constants.LINK_UNAVAILABLE;
    }
  }
  const obj3 = { invite: tmp4, step: LINK_ACCOUNT, type: null, accountLinkRequired: true };
  const obj2 = code(id2[11]);
  obj3.type = code(id2[17]).ImpressionTypes.HALFSHEET;
  analyticsLocations(id2[16])(obj3);
  if (null == tmp4) {
    return null;
  } else {
    if ("loading" !== gameOrganizationAccountLinkStatus) {
      if ("linked" !== gameOrganizationAccountLinkStatus) {
        if ("error" !== gameOrganizationAccountLinkStatus) {
          if ("link_unavailable" !== gameOrganizationAccountLinkStatus) {
            if ("needs_link" === gameOrganizationAccountLinkStatus) {
              const obj4 = {
                application: stateFromStores,
                game: tmp2ResultResult,
                gameName: null,
                displayNoun: null,
                onLinkAccount: null,
              };
              const tmp2Result5 = tmp2(tmp3[22]);
              obj4.gameName = tmp12(tmp3[21]).getGameOrganizationGameName(tmp4.application, tmp2ResultResult);
              obj4.displayNoun = tmp5Result.displayNoun;
              obj4.onLinkAccount = callback;
              return (
                <tmp2Result5
                  application={stateFromStores}
                  game={tmp2ResultResult}
                  gameName={null}
                  displayNoun={null}
                  onLinkAccount={null}
                />
              );
            }
          }
        }
        const obj5 = { gameName: null, status: null };
        const tmp2Result6 = tmp2(tmp3[20]);
        obj5.gameName = tmp12(tmp3[21]).getGameOrganizationGameName(tmp4.application, tmp2ResultResult);
        obj5.status = gameOrganizationAccountLinkStatus;
        return <tmp2Result6 gameName={null} status={null} />;
      }
    }
    const obj6 = {
      startExpanded: true,
      header: jsx(tmp12(tmp3[19]).BottomSheetTitleHeader, { title: null }),
      children: null,
    };
    const obj7 = { style: tmp.loading };
    obj6.children = <startAuthorization style={tmp.loading} />;
    return jsx(tmp12(tmp3[18]).BottomSheet, {
      startExpanded: true,
      header: jsx(tmp12(tmp3[19]).BottomSheetTitleHeader, { title: null }),
      children: null,
    });
  }
  const tmp2Result4 = analyticsLocations(id2[16]);
}
