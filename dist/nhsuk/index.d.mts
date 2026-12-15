/**
 * Initialise all components
 *
 * Use the `data-module` attributes to find and initialise all of the
 * components provided as part of NHS.UK frontend.
 *
 * @overload
 * @param {Config} [config] - Config for all components (with optional scope)
 * @returns {void}
 */
export function initAll(config?: Config | undefined): void;
/**
 * @overload
 * @param {Element | Document | null} [$scope] - Scope of the document to search within
 * @returns {void}
 */
export function initAll($scope?: Element | Document | null | undefined): void;
/**
 * Create all instances of a specific component on the page
 *
 * Uses the `data-module` attribute to find all elements matching the specified
 * component on the page, creating instances of the component object for each
 * of them.
 *
 * Any component errors will be caught and logged to the console.
 *
 * @template {CompatibleClass} ComponentClass
 * @overload
 * @param {ComponentClass} Component - Component class to initialise
 * @param {ComponentConfig<ComponentClass>} [config] - Config supplied to component
 * @param {CreateAllOptions<ComponentClass>} [options] - Options including scope of the document to search within and callback function if error throw by component on init
 * @returns {InstanceType<ComponentClass>[]} Array of initialised components
 */
export function createAll<ComponentClass extends CompatibleClass>(Component: ComponentClass, config?: ComponentConfig<ComponentClass> | undefined, options?: CreateAllOptions<ComponentClass> | undefined): InstanceType<ComponentClass>[];
/**
 * @template {CompatibleClass} ComponentClass
 * @overload
 * @param {ComponentClass} Component - Component class to initialise
 * @param {ComponentConfig<ComponentClass>} [config] - Config supplied to component
 * @param {OnErrorCallback<ComponentClass>} [onError] - Initialisation error callback
 * @returns {InstanceType<ComponentClass>[]} Array of initialised components
 */
export function createAll<ComponentClass extends CompatibleClass>(Component: ComponentClass, config?: ComponentConfig<ComponentClass> | undefined, onError?: OnErrorCallback<ComponentClass> | undefined): InstanceType<ComponentClass>[];
/**
 * @template {CompatibleClass} ComponentClass
 * @overload
 * @param {ComponentClass} Component - Component class to initialise
 * @param {ComponentConfig<ComponentClass>} [config] - Config supplied to component
 * @param {Element | Document | null} [$scope] - Scope of the document to search within
 * @returns {InstanceType<ComponentClass>[]} Array of initialised components
 */
export function createAll<ComponentClass extends CompatibleClass>(Component: ComponentClass, config?: ComponentConfig<ComponentClass> | undefined, $scope?: Element | Document | null | undefined): InstanceType<ComponentClass>[];
export * from "./i18n.mjs";
export * from "./common/index.mjs";
export * from "./common/configuration/index.mjs";
export * from "./components/index.mjs";
export * from "./errors/index.mjs";
/**
 * NHS.UK frontend config for all components via `initAll()`
 */
export type Config = {
    /**
     * - Scope of the document to search within
     */
    scope?: Element | Document | null | undefined;
    /**
     * - Initialisation error callback
     */
    onError?: OnErrorCallback<unknown> | undefined;
    /**
     * - Button config
     */
    button?: ComponentConfig<typeof Button>;
    /**
     * - Character count config
     */
    characterCount?: ComponentConfig<typeof CharacterCount>;
    /**
     * - Checkboxes config
     */
    checkboxes?: ComponentConfig<typeof Checkboxes>;
    /**
     * - Code config
     */
    code?: ComponentConfig<typeof Code>;
    /**
     * - Error Summary config
     */
    errorSummary?: ComponentConfig<typeof ErrorSummary>;
    /**
     * - File upload config
     */
    fileUpload?: ComponentConfig<typeof FileUpload>;
    /**
     * - Header config
     */
    header?: ComponentConfig<typeof Header>;
    /**
     * - Notification Banner config
     */
    notificationBanner?: ComponentConfig<typeof NotificationBanner>;
    /**
     * - Password Input config
     */
    passwordInput?: ComponentConfig<typeof PasswordInput>;
    /**
     * - Radios config
     */
    radios?: ComponentConfig<typeof Radios>;
    /**
     * - Scroll config
     */
    scroll?: ComponentConfig<typeof Scroll>;
    /**
     * - Skip Link config
     */
    skipLink?: ComponentConfig<typeof SkipLink>;
    /**
     * - Table config
     */
    table?: ComponentConfig<typeof Table>;
    /**
     * - Tabs config
     */
    tabs?: ComponentConfig<typeof Tabs>;
};
/**
 * Component config keys, e.g. `button` and `characterCount`
 */
export type ConfigKey = keyof Omit<Config, "scope" | "onError">;
/**
 * Initialisation error context
 */
export type InitErrorContext = {
    /**
     * - Element used for component module initialisation
     */
    element?: undefined;
    /**
     * - Class of component
     */
    component?: undefined;
    /**
     * - Config supplied to components
     */
    config?: Config | undefined;
};
/**
 * Create all error context
 *
 * Contains the element, component class and configuration
 */
export type ErrorContext<ComponentClass extends CompatibleClass = CompatibleClass> = {
    /**
     * - Element used for component module initialisation
     */
    element?: Element | undefined;
    /**
     * - Class of component
     */
    component?: ComponentClass | undefined;
    /**
     * - Config supplied to component
     */
    config?: ComponentConfig<ComponentClass> | undefined;
};
/**
 * Initialisation or create all error callback
 */
export type OnErrorCallback<ComponentClass = unknown> = (error: unknown, context: [ComponentClass] extends [CompatibleClass] ? ErrorContext<ComponentClass> : InitErrorContext | ErrorContext) => any;
/**
 * Create all options
 */
export type CreateAllOptions<ComponentClass = unknown> = {
    /**
     * - Scope of the document to search within
     */
    scope?: Element | Document | null | undefined;
    /**
     * - Initialisation error callback
     */
    onError?: OnErrorCallback<ComponentClass> | undefined;
};
import type { CompatibleClass } from './component.mjs';
import type { ComponentConfig } from './component.mjs';
import { Button } from './components/index.mjs';
import { CharacterCount } from './components/index.mjs';
import { Checkboxes } from './components/index.mjs';
import { Code } from './components/index.mjs';
import { ErrorSummary } from './components/index.mjs';
import { FileUpload } from './components/index.mjs';
import { Header } from './components/index.mjs';
import { NotificationBanner } from './components/index.mjs';
import { PasswordInput } from './components/index.mjs';
import { Radios } from './components/index.mjs';
import { Scroll } from './components/index.mjs';
import { SkipLink } from './components/index.mjs';
import { Table } from './components/index.mjs';
import { Tabs } from './components/index.mjs';
//# sourceMappingURL=index.d.mts.map