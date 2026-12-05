// === Module 10892: keepLocalCopy ===

// Module 10892 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10893 */;
import _mod10895 from "module_10895" /* 10895 */;
import _mod10896 from "module_10896" /* 10896 */;
import errorCodes from "errorCodes" /* 10897 */;
import _pickDirectory from "_pickDirectory" /* 10898 */;
import _pick from "_pick" /* 10899 */;
import _saveDocuments from "_saveDocuments" /* 10901 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10902 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10895.keepLocalCopy;
export const types = _mod10896.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;