<?php
/**
 * Single post template.
 *
 * @package TNS_Theme
 */

get_header();
while ( have_posts() ) {
	the_post();
	get_template_part( 'template-parts/content' );
	if ( comments_open() || get_comments_number() ) {
		comments_template();
	}
}
get_footer();
