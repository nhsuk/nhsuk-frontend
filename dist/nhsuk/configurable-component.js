'use strict';

require('./common/configuration/index.js');
var index = require('./common/index.js');
var component = require('./component.js');
var index$1 = require('./errors/index.js');
var normaliseDataset = require('./common/configuration/normalise-dataset.js');
var mergeConfigs = require('./common/configuration/merge-configs.js');
var validateConfig = require('./common/configuration/validate-config.js');

/**
 * Configurable base component class
 *
 * @abstract
 * @template {SchemaConfig<ConfigType>} [ConfigType=ObjectNested]
 * @template {HTMLElement} [RootElementType=HTMLElement]
 * @augments {Component<RootElementType>}
 */
class ConfigurableComponent extends component.Component {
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
    if (!index.isObject(childConstructor.schema)) {
      throw new index$1.ConfigError(index.formatErrorMessage(childConstructor, 'Config passed as parameter into constructor but no schema defined'));
    }
    if (!index.isObject(childConstructor.defaults)) {
      throw new index$1.ConfigError(index.formatErrorMessage(childConstructor, 'Config passed as parameter into constructor but no defaults defined'));
    }
    const schema = /** @type {Schema<ConfigType>} */childConstructor.schema;
    const datasetConfig = /** @type {Partial<ConfigType>} */
    normaliseDataset.normaliseDataset(childConstructor, this.$root.dataset);

    // Override defaults with JavaScript config
    this.config = /** @type {ConfigType} */
    mergeConfigs.mergeConfigs(childConstructor.defaults, config != null ? config : {});

    // Override merged config with dataset config
    this.config = /** @type {ConfigType} */
    mergeConfigs.mergeConfigs(this.config, this.configOverride(datasetConfig), datasetConfig);

    // Check for valid config
    const errors = validateConfig.validateConfig(schema, this.config);
    if (errors[0]) {
      throw new index$1.ConfigError(index.formatErrorMessage(childConstructor, errors[0]));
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

exports.ConfigurableComponent = ConfigurableComponent;
//# sourceMappingURL=configurable-component.js.map
