import './common/configuration/index.mjs';
import { isObject, formatErrorMessage } from './common/index.mjs';
import { Component } from './component.mjs';
import { ConfigError } from './errors/index.mjs';
import { normaliseDataset } from './common/configuration/normalise-dataset.mjs';
import { mergeConfigs } from './common/configuration/merge-configs.mjs';
import { validateConfig } from './common/configuration/validate-config.mjs';

/**
 * Configurable base component class
 *
 * @abstract
 * @template {SchemaConfig<ConfigType>} [ConfigType=ObjectNested]
 * @template {HTMLElement} [RootElementType=HTMLElement]
 * @augments {Component<RootElementType>}
 */
class ConfigurableComponent extends Component {
  /**
   * Constructs a new component, validating that NHS.UK frontend is supported
   *
   * @param {Element | null} $root - HTML element to use for component
   * @param {Partial<ConfigType>} [config] - Component config
   */
  constructor($root, config) {
    super($root);
    /**
     * @type {ConfigType}
     */
    this.config = void 0;
    const childConstructor = /** @type {ComponentConstructor<typeof ConfigurableComponent>} */
    this.constructor;
    if (!isObject(childConstructor.schema)) {
      throw new ConfigError(formatErrorMessage(childConstructor, 'Config passed as parameter into constructor but no schema defined'));
    }
    if (!isObject(childConstructor.defaults)) {
      throw new ConfigError(formatErrorMessage(childConstructor, 'Config passed as parameter into constructor but no defaults defined'));
    }
    const schema = /** @type {Schema<ConfigType>} */childConstructor.schema;
    const datasetConfig = /** @type {Partial<ConfigType>} */
    normaliseDataset(childConstructor, this.$root.dataset);

    // Override defaults with JavaScript config
    this.config = /** @type {ConfigType} */
    mergeConfigs(childConstructor.defaults, config != null ? config : {});

    // Override merged config with dataset config
    this.config = /** @type {ConfigType} */
    mergeConfigs(this.config, this.configOverride(datasetConfig), datasetConfig);

    // Check for valid config
    const errors = validateConfig(schema, this.config);
    if (errors[0]) {
      throw new ConfigError(formatErrorMessage(childConstructor, errors[0]));
    }
    childConstructor.checkSupport(this.$root, this.config);
    this.setInitialised();
  }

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
  configOverride(datasetConfig) {
    return {};
  }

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
  static checkSupport($root, config) {
    super.checkSupport($root);
  }
}

/**
 * @import { ObjectNested, Schema, SchemaConfig } from './common/configuration/index.mjs'
 * @import { CompatibleClass, ComponentConstructor } from './component.mjs'
 * @import { ComponentConfig } from './index.mjs'
 */

export { ConfigurableComponent };
//# sourceMappingURL=configurable-component.mjs.map
