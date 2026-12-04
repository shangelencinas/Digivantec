<?php
/**
 * DIGIVANTEC 2027 Theme Setup
 *
 * @package digivantec-2027
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function digivantec_2027_setup() {
	load_theme_textdomain( 'digivantec-2027', get_template_directory() . '/languages' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'post-thumbnails' );
	register_nav_menus(
		array(
			'primary' => __( 'Menú Principal', 'digivantec-2027' ),
			'footer'  => __( 'Menú Pie de Página', 'digivantec-2027' ),
		)
	);
}
add_action( 'after_setup_theme', 'digivantec_2027_setup' );

function digivantec_2027_enqueue_assets() {
	wp_enqueue_style(
		'digivantec-2027-fonts',
		'https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);
	wp_enqueue_style(
		'digivantec-2027-style',
		get_stylesheet_uri(),
		array( 'digivantec-2027-fonts' ),
		wp_get_theme()->get( 'Version' )
	);
}
add_action( 'wp_enqueue_scripts', 'digivantec_2027_enqueue_assets' );

function digivantec_2027_register_pattern_categories() {
	register_block_pattern_category(
		'digivantec',
		array( 'label' => __( 'DIGIVANTEC Corporate', 'digivantec-2027' ) )
	);
}
add_action( 'init', 'digivantec_2027_register_pattern_categories' );
