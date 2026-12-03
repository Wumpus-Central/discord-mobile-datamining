// === Module 5423: cloneTypedArray ===

// Module 5423 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5421 */;


export default function cloneTypedArray(buffer, arg1) {
  if (arg1) {
    buffer = cloneArrayBuffer(buffer.buffer);
  } else {
    buffer = buffer.buffer;
  }
  const constructor = new buffer.constructor(buffer, buffer.byteOffset, buffer.length);
  return constructor;
};