// discord_app/modules/conversations/useConversationBackoffRef.tsx
import BackoffDefault from "../../../discord_common/js/packages/backoff/Backoff.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import noop from "../../../_runtime/metro/00019__.js";

const ConversationConstants = fn(5971);
({ FETCH_BACKOFF_MAX_MS: c3, FETCH_BACKOFF_MIN_MS: closure_4 } = ConversationConstants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conversations/useConversationBackoffRef.tsx");

export function useConversationBackoffRef() {
  if (items === undefined) {
    items = [];
  }
  let ref;
  ref = noop.useRef(new ref(559)(closure_4, closure_3));
  const effect = noop.useEffect(() => {
    function reset() {
      const current = reset.current;
      current.succeed();
      reset.current = new ref(559)(closure_2_4, closure_2_3);
    }
    const subscription = ref(572).subscribe("CONNECTION_OPEN", reset);
    let obj = ref(572);
    const subscription1 = ref(572).subscribe("LOGOUT", reset);
    return () => {
      DispatcherDefault.unsubscribe("CONNECTION_OPEN", reset);
      DispatcherDefault.unsubscribe("LOGOUT", reset);
      const current = ref.current;
      current.succeed();
      ref.current = new BackoffDefault(React4, React3);
    };
  }, items);
  return ref;
}
