// === Module 5426: cloneTypedArray ===

// Module 5426 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5424 */;


export default function cloneTypedArray(buffer, arg1) {
  if (arg1) {
    buffer = cloneArrayBuffer(buffer.buffer);
  } else {
    buffer = buffer.buffer;
  }
  const constructor = new buffer.constructor(buffer, buffer.byteOffset, buffer.length);
  return constructor;
};