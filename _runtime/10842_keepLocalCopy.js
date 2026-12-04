// === Module 10842: keepLocalCopy ===

// Module 10842 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10843 */;
import _mod10845 from "module_10845" /* 10845 */;
import _mod10846 from "module_10846" /* 10846 */;
import errorCodes from "errorCodes" /* 10847 */;
import _pickDirectory from "_pickDirectory" /* 10848 */;
import _pick from "_pick" /* 10849 */;
import _saveDocuments from "_saveDocuments" /* 10851 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10852 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10845.keepLocalCopy;
export const types = _mod10846.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;