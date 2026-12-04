// === Module 19888: waitForPlayableOpenTransition ===

// Module 19888 (waitForPlayableOpenTransition)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/waitForPlayableOpenTransition.tsx");

export default function waitForPlayableOpenTransition(addListener, arg1) {
  closure_1 = arg1;
  c3 = true;
  closure_4 = false;
  closure_5 = addListener.addListener("transitionEnd", (arg0) => {
    if (c3) {
      const _clearTimeout = clearTimeout;
      clearTimeout(timeout);
      closure_4 = tmp5;
      closure_1(!tmp.closing);
      if (!closure_4) {
        const _clearTimeout2 = clearTimeout;
        clearTimeout(timeout);
        let isFocusedResult = c3;
        if (c3) {
          isFocusedResult = !closure_4;
        }
        if (isFocusedResult) {
          isFocusedResult = addListener.isFocused();
        }
        if (isFocusedResult) {
          const _setTimeout = setTimeout;
          timeout = setTimeout(() => {
            let isFocusedResult = closure_1_3;
            if (closure_1_3) {
              isFocusedResult = !c4;
            }
            if (isFocusedResult) {
              isFocusedResult = focused.isFocused();
            }
            if (isFocusedResult) {
              c4 = true;
              closure_1_1(true);
            }
          }, 1000);
        }
      }
    }
  });
  closure_6 = addListener.addListener("focus", function armFallback() {
    clearTimeout(timeout);
    let isFocusedResult = c3;
    if (c3) {
      isFocusedResult = !closure_4;
    }
    if (isFocusedResult) {
      isFocusedResult = addListener.isFocused();
    }
    if (isFocusedResult) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(() => {
        let isFocusedResult = closure_1_3;
        if (closure_1_3) {
          isFocusedResult = !c4;
        }
        if (isFocusedResult) {
          isFocusedResult = focused.isFocused();
        }
        if (isFocusedResult) {
          c4 = true;
          closure_1_1(true);
        }
      }, 1000);
    }
  });
  closure_7 = addListener.addListener("blur", function clearFallback() {
    clearTimeout(closure_2);
  });
  clearTimeout(timeout);
  let isFocusedResult = c3;
  if (c3) {
    isFocusedResult = !closure_4;
  }
  if (isFocusedResult) {
    isFocusedResult = addListener.isFocused();
  }
  if (isFocusedResult) {
    let _setTimeout = setTimeout;
    timeout = setTimeout(() => {
      let isFocusedResult = closure_1_3;
      if (closure_1_3) {
        isFocusedResult = !c4;
      }
      if (isFocusedResult) {
        isFocusedResult = focused.isFocused();
      }
      if (isFocusedResult) {
        c4 = true;
        closure_1_1(true);
      }
    }, 1000);
  }
  return () => {
    c3 = false;
    clearTimeout(closure_2);
    closure_5();
    closure_6();
    closure_7();
  };
};