// === Module 5660: cloneTypedArray ===

// Module 5660 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5658 */;


export default function cloneTypedArray(buffer, arg1) {
  if (arg1) {
    buffer = cloneArrayBuffer(buffer.buffer);
  } else {
    buffer = buffer.buffer;
  }
  const constructor = new buffer.constructor(buffer, buffer.byteOffset, buffer.length);
  return constructor;
};