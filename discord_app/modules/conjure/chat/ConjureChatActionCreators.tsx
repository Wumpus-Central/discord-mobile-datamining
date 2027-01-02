// === Module 11395: ConjureChatActionCreators ===

// Module 11395 (ConjureChatActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/chat/ConjureChatActionCreators.tsx");

export function setComposerDraft(CONJURE_HOME_DRAFT_KEY, draftPrompt) {
  DispatcherDefault.dispatch({ type: "CONJURE_COMPOSER_DRAFT_SET", projectId: CONJURE_HOME_DRAFT_KEY, draft: draftPrompt });
}