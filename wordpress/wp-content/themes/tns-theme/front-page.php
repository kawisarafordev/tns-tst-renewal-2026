<?php
/**
 * Front page.
 *
 * @package TNS_Theme
 */

get_header();
if ( is_page() && have_posts() ) {
	the_post();
	get_template_part( 'template-parts/content' );
} else {
	?>
	<h1><?php esc_html_e( 'TNS website prototype', 'tns-theme' ); ?></h1>
	<p lang="th">ตัวอย่างเว็บไซต์สำหรับใช้พัฒนาโครงการ TNS</p>
	<?php
	get_template_part( 'template-parts/listing' );
}
get_footer();
