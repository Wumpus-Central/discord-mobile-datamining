// === Module 11025: keepLocalCopy ===

// Module 11025 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 11026 */;
import _mod11028 from "module_11028" /* 11028 */;
import _mod11029 from "module_11029" /* 11029 */;
import errorCodes from "errorCodes" /* 11030 */;
import _pickDirectory from "_pickDirectory" /* 11031 */;
import _pick from "_pick" /* 11032 */;
import _saveDocuments from "_saveDocuments" /* 11034 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11035 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11028.keepLocalCopy;
export const types = _mod11029.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;