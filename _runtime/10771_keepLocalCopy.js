// === Module 10771: keepLocalCopy ===

// Module 10771 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10772 */;
import _mod10774 from "module_10774" /* 10774 */;
import _mod10775 from "module_10775" /* 10775 */;
import errorCodes from "errorCodes" /* 10776 */;
import _pickDirectory from "_pickDirectory" /* 10777 */;
import _pick from "_pick" /* 10778 */;
import _saveDocuments from "_saveDocuments" /* 10780 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10781 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10774.keepLocalCopy;
export const types = _mod10775.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;