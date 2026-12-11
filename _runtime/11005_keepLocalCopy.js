// === Module 11005: keepLocalCopy ===

// Module 11005 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 11006 */;
import _mod11008 from "module_11008" /* 11008 */;
import _mod11009 from "module_11009" /* 11009 */;
import errorCodes from "errorCodes" /* 11010 */;
import _pickDirectory from "_pickDirectory" /* 11011 */;
import _pick from "_pick" /* 11012 */;
import _saveDocuments from "_saveDocuments" /* 11014 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11015 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11008.keepLocalCopy;
export const types = _mod11009.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;