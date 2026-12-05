<?php
/**
 * Missing page template.
 *
 * @package TNS_Theme
 */

get_header();
?>
<h1><?php esc_html_e( 'Page not found', 'tns-theme' ); ?></h1>
<?php get_search_form(); ?>
<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Return home', 'tns-theme' ); ?></a>
<?php get_footer(); ?>
