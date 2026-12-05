<?php
/**
 * Post listing and pagination.
 *
 * @package TNS_Theme
 */

if ( have_posts() ) {
	while ( have_posts() ) {
		the_post();
		get_template_part( 'template-parts/content' );
	}
	the_posts_pagination();
} else {
	?>
	<p><?php esc_html_e( 'No posts found.', 'tns-theme' ); ?></p>
	<?php
}
