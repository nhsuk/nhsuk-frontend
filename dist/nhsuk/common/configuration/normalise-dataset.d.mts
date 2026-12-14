/**
 * Normalise dataset
 *
 * Loop over an object and normalise each value using {@link normaliseString},
 * optionally expanding `data-i18n.property` nested values
 *
 * @template {SchemaConfig<ConfigType>} ConfigType
 * @param {CompatibleClass & { schema?: Schema<ConfigType> }} Component - Component class
 * @param {DOMStringMap} dataset - HTML element dataset
 * @returns {ObjectNested} Normalised dataset
 */
export function normaliseDataset<ConfigType extends SchemaConfig<ConfigType>>(Component: CompatibleClass & {
    schema?: Schema<ConfigType>;
}, dataset: DOMStringMap): ObjectNested;
import type { SchemaConfig } from './index.mjs';
import type { CompatibleClass } from '../../component.mjs';
import type { Schema } from './index.mjs';
import type { ObjectNested } from './index.mjs';
//# sourceMappingURL=normalise-dataset.d.mts.map