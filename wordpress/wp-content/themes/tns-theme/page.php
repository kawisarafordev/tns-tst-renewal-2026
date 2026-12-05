<?php
/**
 * Page template.
 *
 * @package TNS_Theme
 */

get_header();
while ( have_posts() ) {
	the_post();
	get_template_part( 'template-parts/content' );
}
get_footer();
