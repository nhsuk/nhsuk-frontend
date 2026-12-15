/**
 * Extracts keys starting with a particular namespace from dataset ('data-*')
 * object, removing the namespace in the process, normalising all values
 *
 * @template {SchemaConfig<ConfigType>} ConfigType
 * @param {Schema<ConfigType>} schema - The schema of a component
 * @param {DOMStringMap} dataset - The object to extract key-value pairs from
 * @param {keyof ConfigType} namespace - The namespace to filter keys with
 * @returns {ObjectNested | undefined} Nested object with dot-separated key namespace removed
 */
export function extractConfigByNamespace<ConfigType extends SchemaConfig<ConfigType>>(schema: Schema<ConfigType>, dataset: DOMStringMap, namespace: keyof ConfigType): ObjectNested | undefined;
/**
 * Schema for component config
 */
export type Schema<ConfigType extends SchemaConfig<ConfigType>> = {
    /**
     * - Schema properties
     */
    properties: Record<keyof ConfigType, SchemaProperty | undefined>;
    /**
     * - List of schema conditions, all must pass
     */
    allOf?: SchemaCondition<ConfigType>[] | undefined;
    /**
     * - List of schema conditions, any must pass
     */
    anyOf?: SchemaCondition<ConfigType>[] | undefined;
};
/**
 * Schema for component config
 */
export type SchemaConfig<ConfigType> = Partial<Record<keyof ConfigType, unknown>>;
/**
 * Schema property for component config
 */
export type SchemaProperty = {
    /**
     * - Property type
     */
    type: "string" | "boolean" | "number" | "object" | "array" | "function";
};
/**
 * Schema condition for component config
 */
export type SchemaCondition<ConfigType extends SchemaConfig<ConfigType>> = {
    /**
     * - List of required config fields
     */
    required: (keyof ConfigType)[];
    /**
     * - Error message when required config fields not provided
     */
    errorMessage: string;
};
export type NestedKey = keyof ObjectNested;
export type NestedValue = string | boolean | number;
export type ObjectNested = {
    [key: string]: NestedValue | NestedValue[] | ((...args: any[]) => NestedValue | NestedValue[] | undefined) | ObjectNested | undefined;
};
//# sourceMappingURL=extract-config-by-namespace.d.mts.map