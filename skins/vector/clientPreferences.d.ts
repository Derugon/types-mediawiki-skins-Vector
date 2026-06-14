declare module 'skins.vector.clientPreferences' {
	type ClientPreferenceType = 'radio' | 'switch';

	export interface ClientPreference {
		/**
		 * Whether to show a notice indicating this feature is in beta.
		 */
		betaMessage?: string;
		/**
		 * Callback executed after a client preference has been modified.
		 */
		callback?: () => void;
		/**
		 * Whether the link label should only be shown to logged in users.
		 */
		linkLabelLoggedInOnly?: boolean;
		/**
		 * Message key for link label.
		 */
		linkLabelMessage?: string;
		/**
		 * Tooltip for link label.
		 */
		linkLabelTooltip?: string;
		/**
		 * URL for link label.
		 */
		linkLabelUrl?: string;
		/**
		 * Message key for URL parameter (which itself takes a URL to the current page)
		 */
		linkLabelUrlParameter?: string;
		/**
		 * Options that are valid for this client preference
		 */
		options: string[];
		/**
		 * Preference key for registered users.
		 */
		preferenceKey: string;
		/**
		 * Defaults to radio. Supported: radio, switch
		 */
		type?: ClientPreferenceType;
	}

	export interface UserPreferencesApi {
		saveOptions: typeof mw.Api.prototype.saveOptions;
	}

	type X = typeof document.querySelector;

	/**
	 * @param clickSelector What to click.
	 * @param renderSelector Where to render.
	 * @param config
	 * @param userPreferences
	 */
	export function bind(
		clickSelector: string,
		renderSelector: string,
		config: Record<string, ClientPreference>,
		userPreferences?: UserPreferencesApi
	): void;

	/**
	 * Fills the client side preference dropdown with controls.
	 *
	 * @param selector Selector of element to fill with client preferences.
	 * @param config
	 * @param userPreferences
	 * @return
	 */
	export function render<K extends keyof HTMLElementTagNameMap>(
		selector: K,
		config: Record<string, ClientPreference>,
		userPreferences?: UserPreferencesApi
	): Promise<HTMLElementTagNameMap[K]>;
	export function render(
		selector: string,
		config: Record<string, ClientPreference>,
		userPreferences?: UserPreferencesApi
	): Promise<HTMLElement>;

	/**
	 * @param featureName
	 * @param value
	 * @param config
	 * @param userPreferences
	 */
	export function toggleDocClassAndSave(
		featureName: string,
		value: string,
		config: Record<string, ClientPreference>,
		userPreferences?: UserPreferencesApi
	): void;
}
