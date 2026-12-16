// === Module 11104: keepLocalCopy ===

// Module 11104 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 11105 */;
import _mod11107 from "module_11107" /* 11107 */;
import _mod11108 from "module_11108" /* 11108 */;
import errorCodes from "errorCodes" /* 11109 */;
import _pickDirectory from "_pickDirectory" /* 11110 */;
import _pick from "_pick" /* 11111 */;
import _saveDocuments from "_saveDocuments" /* 11113 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11114 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11107.keepLocalCopy;
export const types = _mod11108.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;