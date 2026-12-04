<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Digivantec_Post_Types {

	public static function register() {
		register_post_type(
			'digi_service',
			array(
				'labels'       => array(
					'name'          => __( 'Servicios', 'digivantec-core' ),
					'singular_name' => __( 'Servicio', 'digivantec-core' ),
				),
				'public'       => true,
				'has_archive'  => false,
				'rewrite'      => array( 'slug' => 'servicios' ),
				'show_in_rest' => true,
				'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
				'menu_icon'    => 'dashicons-chart-line',
			)
		);

		register_post_type(
			'digi_project',
			array(
				'labels'       => array(
					'name'          => __( 'Proyectos', 'digivantec-core' ),
					'singular_name' => __( 'Proyecto', 'digivantec-core' ),
				),
				'public'       => true,
				'has_archive'  => true,
				'rewrite'      => array( 'slug' => 'proyectos' ),
				'show_in_rest' => true,
				'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
				'menu_icon'    => 'dashicons-portfolio',
			)
		);

		register_post_type(
			'digi_event',
			array(
				'labels'       => array(
					'name'          => __( 'Eventos', 'digivantec-core' ),
					'singular_name' => __( 'Evento', 'digivantec-core' ),
				),
				'public'       => true,
				'has_archive'  => true,
				'rewrite'      => array( 'slug' => 'eventos' ),
				'show_in_rest' => true,
				'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
				'menu_icon'    => 'dashicons-calendar-alt',
			)
		);

		register_post_type(
			'digi_banner',
			array(
				'labels'       => array(
					'name'          => __( 'Banners Hero', 'digivantec-core' ),
					'singular_name' => __( 'Banner Hero', 'digivantec-core' ),
				),
				'public'       => false,
				'show_ui'      => true,
				'show_in_rest' => true,
				'supports'     => array( 'title', 'editor', 'thumbnail', 'custom-fields' ),
				'menu_icon'    => 'dashicons-images-alt2',
			)
		);

		register_post_type(
			'digi_popup',
			array(
				'labels'       => array(
					'name'          => __( 'Popups Mango', 'digivantec-core' ),
					'singular_name' => __( 'Popup Mango', 'digivantec-core' ),
				),
				'public'       => false,
				'show_ui'      => true,
				'show_in_rest' => true,
				'supports'     => array( 'title', 'editor', 'custom-fields' ),
				'menu_icon'    => 'dashicons-format-chat',
			)
		);
	}
}
