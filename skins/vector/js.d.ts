declare module 'skins.vector.js' {
	export namespace pinnableElement {
		const PINNED_HEADER_CLASS: string;
		const UNPINNED_HEADER_CLASS: string;

		/**
		 * Checks if at least one of the elements in the HTML document is pinned based on CSS class
		 * names.
		 *
		 * @return True if at least one pinned element is found, otherwise false.
		 */
		function analyticsPinnedState(): boolean;

		/**
		 * Checks if at least one of the elements in the HTML document is pinned based on CSS class
		 * names.
		 *
		 * @return True if at least one pinned element is found, otherwise false.
		 */
		function hasPinnedElements(): boolean;

		/**
		 * A hook handler for `ve.hideVectorColumns` hook.
		 *
		 * Force-unpins appearance, tools, main menu, and ToC features,
		 * without affecting user preferences.
		 */
		function hideVectorColumnsHandler(): void;

		function init(): void;

		/**
		 * @param header
		 * @return Returns true if the element is pinned and false otherwise.
		 */
		function isPinned( header: HTMLElement ): boolean;

		/**
		 * A hook handler for `ve.restoreVectorColumns` hook.
		 *
		 * Restores appearance, tools, and main menu features' pinned states
		 * according to user preferences.
		 */
		function restoreVectorColumnsHandler(): void;

		/**
		 * Set pinnable header to specified state and move to relevant container.
		 *
		 * @param header PinnableHeader element.
		 * @param pinState True to set pinned state, false for unpinned.
		 * @param saveState Whether or not to save the state in client preferences.
		 */
		function updatePinnableState(
			header: HTMLElement,
			pinState: boolean,
			saveState?: boolean
		): void;
	}
}
