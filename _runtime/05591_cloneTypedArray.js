// === Module 5591: cloneTypedArray ===

// Module 5591 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5589 */;


export default function cloneTypedArray(buffer, arg1) {
  if (arg1) {
    buffer = cloneArrayBuffer(buffer.buffer);
  } else {
    buffer = buffer.buffer;
  }
  const constructor = new buffer.constructor(buffer, buffer.byteOffset, buffer.length);
  return constructor;
};