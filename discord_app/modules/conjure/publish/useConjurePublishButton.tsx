// discord_app/modules/conjure/publish/useConjurePublishButton.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import useConjurePublishActionDefault from "useConjurePublishAction.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishButton.tsx");

export default function useConjurePublishButton(arg0, guildId, busy, platform) {
  items = [guildId, platform, busy];
  const memo = noop.useMemo(() => ({ guildId, platform, busy }), items);
  let ebqlWe = dependencyMap;
  const tmp3 = useConjurePublishActionDefault(arg0, memo, true);
  let str;
  if (tmp3 != null) {
    str = tmp3.state;
  }
  if (str == null) {
    str = "hidden";
  }
  let safetyHold;
  if (tmp3 != null) {
    const status = tmp3.status;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
  }
  let tmp6 = tmp5;
  if (true !== safetyHold) {
    tmp6 = "up_to_date" === str;
  }
  if (!tmp6) {
    tmp6 = "auto_synced" === str;
  }
  const obj = {
    publishOptions: memo,
    publish: tmp3,
    state: str,
    variant: null,
    text: null,
    hint: null,
    pendingChanges: null,
  };
  let str4 = "primary";
  if (tmp6) {
    str4 = "secondary";
  }
  obj.variant = str4;
  if (tmp6) {
    if (!tmp5) {
      const intl = util.intl;
      let stringResult = intl.string(_modDef4499.kAfbEN);
    }
    obj.text = stringResult;
    let failure;
    if (tmp3 != null) {
      failure = tmp3.failure;
    }
    if (failure != null) {
      obj.hint = failure;
      let tmp16 = null != tmp3;
      if (tmp16) {
        let isUpdate = tmp3.isUpdate;
        if (!isUpdate) {
          const status2 = tmp3.status;
          let publishState;
          if (status2 != null) {
            publishState = status2.publishState;
          }
          isUpdate = "not_live" === publishState;
        }
        tmp16 = isUpdate;
      }
      obj.pendingChanges = tmp16;
      return obj;
    } else if (tmp5) {
      const intl4 = util.intl;
      ebqlWe = _modDef4499.ebqlWe;
      let stringResult1 = intl4.string(ebqlWe);
    } else {
      stringResult1 = null;
      if ("auto_synced" === str) {
        const intl3 = util.intl;
        stringResult1 = intl3.string(_modDef4499.W4LzCY);
      }
    }
  }
  let label;
  if (tmp3 != null) {
    label = tmp3.label;
  }
  if (label == null) {
    const intl2 = util.intl;
    label = intl2.string(_modDef4499["120EFN"]);
  }
  stringResult = label;
}
