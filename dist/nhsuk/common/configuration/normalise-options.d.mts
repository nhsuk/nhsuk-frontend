/**
 * Normalise options passed to `initAll` or `createAll`
 *
 * @template ComponentClass
 * @param {CreateAllOptions<ComponentClass> | OnErrorCallback<ComponentClass> | Element | Document | null} [scopeOrOptions] - Scope of the document to search within, initialisation options or error callback function
 * @returns {{ scope: Element | Document | null, onError?: OnErrorCallback<ComponentClass> }} Normalised options
 */
export function normaliseOptions<ComponentClass>(scopeOrOptions?: CreateAllOptions<ComponentClass> | OnErrorCallback<ComponentClass> | Element | Document | null): {
    scope: Element | Document | null;
    onError?: OnErrorCallback<ComponentClass>;
};
import type { CreateAllOptions } from '../../index.mjs';
import type { OnErrorCallback } from '../../index.mjs';
//# sourceMappingURL=normalise-options.d.mts.map