// === Module 11404: keepLocalCopy ===

// Module 11404 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 11405 */;
import _mod11407 from "module_11407" /* 11407 */;
import _mod11408 from "module_11408" /* 11408 */;
import errorCodes from "errorCodes" /* 11409 */;
import _pickDirectory from "_pickDirectory" /* 11410 */;
import _pick from "_pick" /* 11411 */;
import _saveDocuments from "_saveDocuments" /* 11413 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11414 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11407.keepLocalCopy;
export const types = _mod11408.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;