// _runtime/08978_nitroFetch.js
import _nitroFetch from "08980__nitroFetch.js";
import NitroRequest from "08981_NitroRequest.js";
import normalizeName from "08982_normalizeName.js";
import decodeFormComponent from "08986_decodeFormComponent.js";
import _mod8997 from "metro/08997__.js";
import _prefetch from "08999__prefetch.js";
import _nitroFetchOnWorklet from "09000__nitroFetchOnWorklet.js";
import e from "metro/08979__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod8997.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
