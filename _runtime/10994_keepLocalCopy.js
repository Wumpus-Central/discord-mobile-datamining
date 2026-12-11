// === Module 10994: keepLocalCopy ===

// Module 10994 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10995 */;
import _mod10997 from "module_10997" /* 10997 */;
import _mod10998 from "module_10998" /* 10998 */;
import errorCodes from "errorCodes" /* 10999 */;
import _pickDirectory from "_pickDirectory" /* 11000 */;
import _pick from "_pick" /* 11001 */;
import _saveDocuments from "_saveDocuments" /* 11003 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11004 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10997.keepLocalCopy;
export const types = _mod10998.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;