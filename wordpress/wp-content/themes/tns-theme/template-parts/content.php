<?php
/**
 * Article or page preview.
 *
 * @package TNS_Theme
 */

?>
<article <?php post_class(); ?>>
	<?php if ( is_singular() ) : ?>
		<h1><?php the_title(); ?></h1>
		<?php the_post_thumbnail(); ?>
		<?php the_content(); ?>
		<?php wp_link_pages(); ?>
	<?php else : ?>
		<h2><a href="<?php echo esc_url( get_permalink() ); ?>"><?php the_title(); ?></a></h2>
		<?php the_post_thumbnail( 'medium' ); ?>
		<?php the_excerpt(); ?>
	<?php endif; ?>
</article>
