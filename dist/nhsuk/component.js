'use strict';

var index$1 = require('./common/index.js');
var index = require('./errors/index.js');

/* eslint-disable es-x/no-global-this */
const _self = typeof globalThis !== 'undefined' ? globalThis // Modern browsers, Node.js
: self; // Old browsers, web workers

/**
 * Base component class
 *
 * Centralises the behaviours shared by our components
 *
 * @abstract
 * @template {HTMLElement} [RootElementType=HTMLElement]
 */
class Component {
  /**
   * Constructs a new component, validating that NHS.UK frontend is supported
   *
   * @param {Element | null} $root - HTML element to use for component
   */
  constructor($root) {
    /**
     * @type {RootElementType}
     */
    this.$root = void 0;
    const childConstructor = /** @type {ComponentConstructor<typeof Component>} */this.constructor;
    if (!$root || !($root instanceof childConstructor.elementType)) {
      throw new index.ElementError({
        element: $root,
        component: childConstructor,
        identifier: 'Root element (`$root`)',
        expectedType: childConstructor.elementType.name
      });
    }
    this.$root = /** @type {RootElementType} */$root;
    if (!('defaults' in childConstructor)) {
      childConstructor.checkSupport(this.$root);
      this.setInitialised();
    }
  }

  /**
   * Set component as initialised
   */
  setInitialised() {
    const childConstructor = /** @type {ComponentConstructor} */
    this.constructor;
    this.checkInitialised();
    const {
      moduleName
    } = childConstructor;
    this.$root.setAttribute(`data-${moduleName}-init`, '');
  }

  /**
   * Validates whether component is already initialised
   *
   * @throws {InitError} when component is already initialised
   */
  checkInitialised() {
    const childConstructor = /** @type {ComponentConstructor} */
    this.constructor;
    if (index$1.isInitialised(this.$root, childConstructor.moduleName)) {
      throw new index.InitError(childConstructor);
    }
  }

  /**
   * Validate whether component is supported
   *
   * @abstract
   * @template {HTMLElement} [RootElementType=HTMLElement]
   * @param {RootElementType} [$root] - HTML element to use for component
   * @throws {SupportError} when component is not supported
   */
  static checkSupport($root) {
    if (!index$1.isSupported()) {
      throw new index.SupportError();
    }
  }

  /**
   * Name for the component used when initialising using data-module attributes
   */
}

/**
 * Component compatible class
 *
 * @template {new (...args: never[]) => Component} [ComponentType=typeof Component | typeof ConfigurableComponent<ObjectNested>]
 * @typedef {ComponentType extends unknown ? {
 *   new(...args: ConstructorParameters<ComponentType>): InstanceType<ComponentType>,
 *   defaults?: object,
 *   schema?: Schema<ObjectNested>,
 *   moduleName: string
 * } : never} CompatibleClass
 */

/**
 * Component constructor
 *
 * @template {typeof Component | typeof ConfigurableComponent} [ComponentType=typeof Component | typeof ConfigurableComponent]
 * @typedef {ComponentType extends unknown ? CompatibleClass<ComponentType> & ComponentType : never} ComponentConstructor
 */

/**
 * Component config
 *
 * @template {CompatibleClass} ComponentClass
 * @typedef {ConstructorParameters<ComponentClass>[1]} ComponentConfig
 */

/**
 * Component initialisation options
 *
 * @typedef {object} InitOptions
 * @property {Element | Document | null} [scope] - Scope of the document to search within
 */

/**
 * @import { ObjectNested, Schema } from './common/configuration/index.mjs'
 * @import { ConfigurableComponent } from './configurable-component.mjs'
 */
/**
 * @type {typeof Element}
 */
Component.elementType = _self.HTMLElement;
Component.moduleName = 'nhsuk-component';

exports.Component = Component;
//# sourceMappingURL=component.js.map
