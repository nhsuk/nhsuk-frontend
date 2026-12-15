/**
 * Validate component config by schema
 *
 * Follows limited examples in JSON schema for wider support in future
 *
 * {@link https://ajv.js.org/json-schema.html#compound-keywords}
 * {@link https://ajv.js.org/packages/ajv-errors.html#single-message}
 *
 * @template {SchemaConfig<ConfigType>} ConfigType
 * @param {Schema<ConfigType>} schema - The schema of a component
 * @param {ConfigType} config - Component config
 * @returns {string[]} List of validation errors
 */
export function validateConfig<ConfigType extends SchemaConfig<ConfigType>>(schema: Schema<ConfigType>, config: ConfigType): string[];
import type { SchemaConfig } from './index.mjs';
import type { Schema } from './index.mjs';
//# sourceMappingURL=validate-config.d.mts.map