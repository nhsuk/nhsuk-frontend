/**
 * Configurable base component class
 *
 * @abstract
 * @template {SchemaConfig<ConfigType>} [ConfigType=ObjectNested]
 * @template {HTMLElement} [RootElementType=HTMLElement]
 * @augments {Component<RootElementType>}
 */
export class ConfigurableComponent<ConfigType extends SchemaConfig<ConfigType> = ObjectNested, RootElementType extends HTMLElement = HTMLElement> extends Component<RootElementType> {
    /**
     * Validate whether component is supported
     *
     * @abstract
     * @template {CompatibleClass} ComponentClass
     * @template {HTMLElement} [RootElementType=HTMLElement]
     * @this {ComponentClass}
     * @param {RootElementType} [$root] - HTML element to use for component
     * @param {ComponentConfig<ComponentClass>} [config] - Component config
     * @throws {SupportError} when component is not supported
     */
    static checkSupport<ComponentClass extends CompatibleClass, RootElementType_1 extends HTMLElement = HTMLElement>(this: ComponentClass, $root?: RootElementType_1, config?: ComponentConfig<ComponentClass>): void;
    /**
     * Constructs a new component, validating that NHS.UK frontend is supported
     *
     * @param {Element | null} $root - HTML element to use for component
     * @param {Partial<ConfigType>} [config] - Component config
     */
    constructor($root: Element | null, config?: Partial<ConfigType>);
    /**
     * @type {ConfigType}
     */
    config: ConfigType;
    /**
     * Config override
     *
     * It should take a subset of configuration as input and return
     * a new configuration object with properties that should be
     * overridden based on the root element's dataset
     *
     * @abstract
     * @param {Partial<ConfigType>} datasetConfig - Config specified by dataset
     * @returns {Partial<ConfigType>} Config to override by dataset
     */
    configOverride(datasetConfig: Partial<ConfigType>): Partial<ConfigType>;
}
import type { SchemaConfig } from './common/configuration/index.mjs';
import type { ObjectNested } from './common/configuration/index.mjs';
import { Component } from './component.mjs';
import type { CompatibleClass } from './component.mjs';
import type { ComponentConfig } from './index.mjs';
//# sourceMappingURL=configurable-component.d.mts.map