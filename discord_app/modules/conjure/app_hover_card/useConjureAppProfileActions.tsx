// === Module 13904: useConjureAppProfileActions ===

// Module 13904 (useConjureAppProfileActions)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppProfileActions.tsx");

export default function useConjureAppProfileActions(arg0, ownerProject, arg2) {
  if (null != arg2) {
    const obj3 = { ownerProject: null, copyProject: null, copyTicket: null };
    ({ project: obj2.copyProject, ticket } = arg2);
    obj3.copyTicket = ticket;
    let obj = obj3;
  } else {
    obj = { ownerProject, copyProject: null, copyTicket: "fileFinishedImporting" };
    let tmp3 = null;
    if (tmp) {
      tmp3 = arg0;
    }
    obj.copyProject = tmp3;
  }
  return obj;
};