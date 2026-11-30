// === Module 1329: ? ===

// Module 1329
import bind from "bind" /* 1310 */;

const call2 = bind.call;

export default typeof call2 === "unknown" ? bind(hasOwnProperty) : call2(call, hasOwnProperty);