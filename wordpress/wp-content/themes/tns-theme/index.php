<?php
/**
 * Default site template.
 *
 * @package TNS_Theme
 */

get_header();
?>
<h1><?php esc_html_e( 'Posts', 'tns-theme' ); ?></h1>
<?php
get_template_part( 'template-parts/listing' );
get_footer();
