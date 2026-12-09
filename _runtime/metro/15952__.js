// === Module 15952: ? ===

// Module 15952
let closure_0 = Object.freeze({ loose: true });
let closure_1 = Object.freeze({});

export default (arg0) => {
  let tmp = arg0;
  if (arg0) {
    if (typeof tmp !== "object") {
      tmp = closure_0;
    }
    let tmp2 = tmp;
  } else {
    tmp2 = closure_1;
  }
  return tmp2;
};