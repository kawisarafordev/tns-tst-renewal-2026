<?php
/**
 * Archive template.
 *
 * @package TNS_Theme
 */

get_header();
the_archive_title( '<h1>', '</h1>' );
get_template_part( 'template-parts/listing' );
get_footer();
