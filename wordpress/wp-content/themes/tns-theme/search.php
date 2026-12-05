<?php
/**
 * Search results.
 *
 * @package TNS_Theme
 */

get_header();
?>
<h1>
	<?php
	/* translators: %s: search query. */
	printf( esc_html__( 'Search results for %s', 'tns-theme' ), esc_html( get_search_query( false ) ) );
	?>
</h1>
<?php
get_search_form();
get_template_part( 'template-parts/listing' );
get_footer();
