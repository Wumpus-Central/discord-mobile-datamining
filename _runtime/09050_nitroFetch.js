// _runtime/09050_nitroFetch.js
import _nitroFetch from "09052__nitroFetch.js";
import NitroRequest from "09053_NitroRequest.js";
import normalizeName from "09054_normalizeName.js";
import decodeFormComponent from "09058_decodeFormComponent.js";
import _mod9069 from "metro/09069__.js";
import _prefetch from "09071__prefetch.js";
import _nitroFetchOnWorklet from "09072__nitroFetchOnWorklet.js";
import e from "metro/09051__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9069.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
