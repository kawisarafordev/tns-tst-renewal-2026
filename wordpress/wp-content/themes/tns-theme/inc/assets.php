<?php
/**
 * Public theme assets.
 *
 * @package TNS_Theme
 */

/**
 * Enqueue versioned public assets.
 */
function tns_theme_enqueue_assets() {
	$version = wp_get_theme()->get( 'Version' );
	wp_enqueue_style( 'tns-theme', get_theme_file_uri( 'assets/css/main.css' ), array(), $version );
	wp_enqueue_script(
		'tns-theme',
		get_theme_file_uri( 'assets/js/main.js' ),
		array(),
		$version,
		array(
			'strategy'  => 'defer',
			'in_footer' => true,
		)
	);
}
add_action( 'wp_enqueue_scripts', 'tns_theme_enqueue_assets' );
