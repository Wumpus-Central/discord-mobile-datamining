// discord_app/modules/conjure/server_widgets/useConjureServerWidgetUpsell.tsx
import Storage3 from "../../../../discord_common/js/packages/storage/Storage.tsx";
import useConjureServerWidgetOffersDefault from "useConjureServerWidgetOffers.tsx";
import useIsWidgetLimitReachedDefault from "../../user_profile/hooks/useIsWidgetLimitReached.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import ConjureServerWidgetStore from "ConjureServerWidgetStore.tsx";

const require = globalThis.__r;

require = fn;
const conjureServerWidgetUpsellDismissals = "conjureServerWidgetUpsellDismissals";
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_widgets/useConjureServerWidgetUpsell.tsx");

export function useConjureServerWidgetUpsellOffer(userId) {
  closure_0 = userId;
  const arr = useConjureServerWidgetOffersDefault();
  const tmp = useIsWidgetLimitReachedDefault();
  [importDefault, dependencyMap] = guildId(
    noop.useState(() => {
      const Storage = Storage3.Storage;
      value = Storage.get(conjureServerWidgetUpsellDismissals);
      items = undefined;
      if (value != null) {
        items = value[closure_0];
      }
      if (items == null) {
        items = [];
      }
      return items;
    }),
    2,
  );
  const found = arr.find((guildId) => !importDefault.includes(guildId.guildId));
  guildId = undefined;
  if (found != null) {
    guildId = found.guildId;
  }
  if (found != null) {
    const first = found.widgets[0];
  }
  items = [userId, guildId];
  let tmp7 = null;
  if (!tmp) {
    tmp7 = null;
    if (null != guildId) {
      tmp7 = null;
      if (null != first) {
        let obj = { guildId, widget: first, dismiss: tmp6 };
        tmp7 = obj;
      }
    }
  }
  return tmp7;
}
export function useConjureServerWidgetUpsellDetails(userId, widget, guildId) {
  _require = guildId;
  const applicationId = widget.applicationId;
  items = [GuildStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => GuildStore.getGuild(closure_0));
  let obj = require("initialize");
  const tmp = _require;
  const getOrFetchApplication = require("useGetOrFetchApplications").useGetOrFetchApplication(applicationId);
  const obj2 = require("useGetOrFetchApplications");
  const items1 = [ConjureServerWidgetStore];
  const items2 = [applicationId];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => {
      const project = ConjureServerWidgetStore.getProject(applicationId);
      let owner_user_id;
      if (project != null) {
        owner_user_id = project.owner_user_id;
      }
      return owner_user_id;
    },
    items2,
  );
  const obj3 = require("initialize");
  let tmp6;
  if (obj4.useIsConjureGuildEnabled(obj5)) {
    tmp6 = stateFromStores1;
  }
  obj4 = require("ConjureGuildExperiment");
  obj5 = { guildId, location: "ConjureServerWidgetUpsell" };
  const messageAuthorUser = tmp(11777).useMessageAuthorUser(tmp6);
  const tmp8 = applicationId(14941)(userId, applicationId);
  dependencyMap = tmp8;
  [][0] = tmp8;
  let tmp10 = null;
  if (null != stateFromStores) {
    tmp10 = null;
    if (null != getOrFetchApplication) {
      const obj6 = { guild: stateFromStores, application: getOrFetchApplication, creator: null, rendererProps: null };
      let tmp11 = null;
      if (null != tmp6) {
        tmp11 = messageAuthorUser;
      }
      obj6.creator = tmp11;
      obj6.rendererProps = tmp9;
      tmp10 = obj6;
    }
  }
  return tmp10;
}
