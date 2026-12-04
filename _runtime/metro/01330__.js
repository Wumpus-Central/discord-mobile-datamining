// === Module 1330: ? ===

// Module 1330
import bind from "bind" /* 1311 */;

const call2 = bind.call;

export default typeof call2 === "unknown" ? bind(hasOwnProperty) : call2(call, hasOwnProperty);