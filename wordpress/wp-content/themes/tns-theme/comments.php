<?php
/**
 * Post comments.
 *
 * @package TNS_Theme
 */

if ( post_password_required() ) {
	return;
}
if ( have_comments() ) {
	?>
	<h2><?php esc_html_e( 'Comments', 'tns-theme' ); ?></h2>
	<ol><?php wp_list_comments(); ?></ol>
	<?php
	the_comments_pagination();
}
comment_form();
