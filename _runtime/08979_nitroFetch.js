// _runtime/08979_nitroFetch.js
import _nitroFetch from "08981__nitroFetch.js";
import NitroRequest from "08982_NitroRequest.js";
import normalizeName from "08983_normalizeName.js";
import decodeFormComponent from "08987_decodeFormComponent.js";
import _mod8998 from "metro/08998__.js";
import _prefetch from "09000__prefetch.js";
import _nitroFetchOnWorklet from "09001__nitroFetchOnWorklet.js";
import e from "metro/08980__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod8998.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
