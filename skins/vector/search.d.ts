declare module 'skins.vector.search' {
	/**
	 * @param restClient used by Wikidata to configure the search API
	 * @param urlGeneratorInstance used by Wikidata to configure the search API
	 */
	function init( restClient?: object, urlGeneratorInstance?: object ): void;

	export = init;
}
