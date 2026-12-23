// discord_app/modules/conjure/share/useConjureRecipientFrame.tsx
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import leaveFrame from "../../frames/leaveFrame.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import FramesStore from "../../frames/FramesStore.tsx";

require = fn;
const FramesConstants = fn(5578);
({ asLaunched: closure_6, makeFrameId: metroImportDefault } = FramesConstants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/useConjureRecipientFrame.tsx");

export default function useConjureRecipientFrame(channelId) {
  ({ shared, guildId } = channelId);
  channelId = channelId.channelId;
  const ticket = channelId.ticket;
  _slicedToArray = undefined;
  let guildId1;
  let channelId1;
  let id;
  let id1;
  let attempt;
  let startAt;
  closure_10 = undefined;
  c11 = undefined;
  let memo;
  closure_13 = undefined;
  closure_14 = undefined;
  let stateFromStores;
  closure_16 = undefined;
  closure_17 = undefined;
  ({ project, application } = shared);
  const sharedFrameDestination = guildId(channelId[5]).useSharedFrameDestination(project, application, {
    guildId,
    channelId,
  });
  const tmp5 = _slicedToArray(guildId1.useState(false), 2);
  _slicedToArray = tmp5[1];
  let tmp6;
  if (!tmp5[0]) {
    guildId1 = undefined;
    if (sharedFrameDestination != null) {
      guildId1 = sharedFrameDestination.guildId;
    }
    tmp6 = guildId1;
  }
  guildId1 = tmp6;
  channelId1 = undefined;
  if (sharedFrameDestination != null) {
    channelId1 = sharedFrameDestination.channelId;
  }
  id = application.id;
  id1 = obj2.useId();
  [first, closure_10] = guildId1.useState({ attempt: 0, startAt: 0 });
  attempt = first.attempt;
  startAt = first.startAt;
  let obj = guildId(channelId[5]);
  [tmp14, c11] = guildId1.useState();
  items = [tmp6, channelId1, id1, attempt];
  memo = obj2.useMemo(() => {
    const combined = "share-" + id1 + "-" + attempt;
    if (null == guildId1) {
      const obj2 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO, instanceKey: combined };
      let obj = obj2;
    } else if (null == channelId1) {
      const obj3 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN, shareModalId: combined };
      obj = obj3;
    } else {
      obj = {
        type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL,
        channelId: tmp9,
        guildId: tmp2,
        shareModalId: combined,
      };
    }
    return obj;
  }, items);
  const tmp16 = id1(id, memo);
  closure_13 = tmp16;
  const tmp17 = memo.type === guildId(channelId[6]).EmbeddedSurfaceType.DEMO;
  closure_14 = tmp17;
  const tmp4Result2 = _slicedToArray(guildId1.useState(), 2);
  const items1 = [channelId1];
  const items2 = [tmp16];
  stateFromStores = guildId(channelId[7]).useStateFromStores(
    items1,
    () => {
      const tmp = timestampProducer(FramesStore.getFrame(closure_13));
      let demoStatus;
      if (tmp != null) {
        demoStatus = tmp.data.demoStatus;
      }
      return demoStatus;
    },
    items2,
  );
  closure_16 = tmp19;
  const items3 = [id, channelId, tmp17, tmp16, guildId, project.application_id === id, startAt, memo, ticket];
  const effect = obj2.useEffect(() => {
    closure_2 = async function _open() {
      if (applicationId === 2) {
        applicationId = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          applicationId = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              applicationId = 3;
              throw value;
            } else if (arg0 === 2) {
              applicationId = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const shareTicket = tmp3;
              closure_1 = tmp7;
              c4 = 1;
              let launchFrame = guildId(10106).launchFrame;
              const obj4 = { applicationId, surface, showErrorModal: false };
              if (closure_1_14) {
                const obj5 = { shareTicket };
                let obj6 = obj5;
              } else {
                let _undefined = closure_1;
                if (closure_1 == null) {
                  _undefined = undefined;
                }
                obj6 = { launch: null };
                const obj7 = { entry: "share", sourceChannelId: _undefined, sourceGuildId: _undefined };
                obj6.launch = obj7;
              }
              const merged = Object.assign(obj6);
              launchFrame = launchFrame(obj4);
              c5 = 2;
              applicationId = 1;
              const tmp50 = guildId(10106);
            }
          } else {
            if (1 === tmp7) {
              c4 = 0;
              closure_129_0 = tmp40;
              if (closure_130_0) {
                applicationId = 3;
                return { value: "JSON", done: null };
              } else {
                if (!closure_1_14) {
                  if (closure_129_0 instanceof guildId(1289).HTTPResponseError) {
                    tmp40(true);
                    applicationId = 3;
                    const obj8 = { value: undefined, done: true };
                    return obj8;
                  }
                }
                const obj9 = { id, state: "failed" };
                closure_1_11(obj9);
                applicationId = 3;
              }
            } else if (arg0 === 1) {
              applicationId = 3;
              throw value;
            } else if (arg0 !== 2) {
              if (!closure_130_0) {
                const obj = { id, state: "ready" };
                closure_1_11(obj);
              }
              c4 = 0;
            }
            c4 = 0;
            applicationId = 3;
            const obj10 = { value, done: true };
            return obj10;
          }
        } catch (tmp40) {
          if (tmp4 === c4) {
            applicationId = tmp2;
            throw tmp40;
          } else {
            c5 = tmp;
          }
        }
      }
    };
    if (closure_16) {
      function open() {
        const self = this;
        const apply = closure_2.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      }
      c0 = false;
      const _Date = Date;
      const diff = startAt - Date.now();
      let timerId = null;
      if (diff > 0) {
        const _setTimeout = setTimeout;
        timerId = setTimeout(open, diff);
      }
      if (null == timerId) {
        open();
      }
      return () => {
        if (null != timerId) {
          const _clearTimeout = clearTimeout;
          clearTimeout(tmp);
        }
        c0 = true;
        leaveFrame.leaveFrame(closure_13);
      };
    }
  }, items3);
  let id2;
  if (tmp14 != null) {
    id2 = tmp14.id;
  }
  if (id2 === tmp16) {
    state = tmp14.state;
  }
  let tmp22 = tmp17;
  if (tmp17) {
    tmp22 = "ready" === state;
  }
  if (tmp22) {
    tmp22 = null == stateFromStores;
  }
  closure_17 = tmp22;
  const items4 = [tmp16, tmp22];
  const effect1 = obj2.useEffect(() => {
    if (closure_17) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_11({ id, state: "failed" }), 120000);
      return () => clearTimeout(closure_0);
    }
  }, items4);
  let obj3 = {
    frameId: tmp16,
    demo: tmp17,
    attempt,
    retry() {
      let num = 0;
      if (null != stateFromStores) {
        num = 0;
        if ("ready" !== stateFromStores) {
          num = stateFromStores.retryAt;
        }
      }
      closure_10({ attempt: attempt + 1, startAt: num });
      const obj = { attempt: attempt + 1, startAt: num };
    },
    reset() {
      closure_10({ attempt: attempt + 1, startAt: 0 });
    },
    state: null,
  };
  let str2 = "failed";
  if (project.application_id === id) {
    str2 = "failed";
    if ("failed" !== state) {
      if (null == stateFromStores) {
        if (null == state) {
          let str5 = "loading";
          if (tmp17) {
            str5 = "pending";
          }
          let str4 = str5;
        } else {
          str4 = "ready";
        }
        str2 = str4;
      } else {
        str2 = "failed";
      }
    }
  }
  obj3.state = str2;
  return obj3;
}
