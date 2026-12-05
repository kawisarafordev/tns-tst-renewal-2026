<?php
/**
 * Theme setup.
 *
 * @package TNS_Theme
 */

/**
 * Register theme features and navigation.
 */
function tns_theme_setup() {
	load_theme_textdomain( 'tns-theme', get_template_directory() . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'editor-styles' );
	add_editor_style( 'assets/css/main.css' );
	register_nav_menus( array( 'primary' => __( 'Primary navigation', 'tns-theme' ) ) );
}
add_action( 'after_setup_theme', 'tns_theme_setup' );
