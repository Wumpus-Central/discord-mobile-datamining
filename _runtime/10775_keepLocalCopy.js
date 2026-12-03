// === Module 10775: keepLocalCopy ===

// Module 10775 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10776 */;
import _mod10778 from "module_10778" /* 10778 */;
import _mod10779 from "module_10779" /* 10779 */;
import errorCodes from "errorCodes" /* 10780 */;
import _pickDirectory from "_pickDirectory" /* 10781 */;
import _pick from "_pick" /* 10782 */;
import _saveDocuments from "_saveDocuments" /* 10784 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10785 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10778.keepLocalCopy;
export const types = _mod10779.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;