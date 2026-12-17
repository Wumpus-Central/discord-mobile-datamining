// _runtime/09143_nitroFetch.js
import _nitroFetch from "09145__nitroFetch.js";
import NitroRequest from "09146_NitroRequest.js";
import normalizeName from "09147_normalizeName.js";
import decodeFormComponent from "09151_decodeFormComponent.js";
import _mod9162 from "metro/09162__.js";
import _prefetch from "09164__prefetch.js";
import _nitroFetchOnWorklet from "09165__nitroFetchOnWorklet.js";
import e from "metro/09144__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9162.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
