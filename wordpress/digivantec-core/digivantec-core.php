<?php
/**
 * Plugin Name: DIGIVANTEC Core
 * Plugin URI: https://digivantec.com/
 * Description: Motor comercial de DIGIVANTEC: cotizador personalizado con cálculo del lado del servidor, tarifas autorizadas, CRM de prospectos, selector de necesidades con Mango, popups inteligentes, newsletter DIGI INSIGHTS e integración con DIGIVANTEC LAB.
 * Version: 1.0.0
 * Author: DIGIVANTEC
 * Author URI: https://digivantec.com/
 * Text Domain: digivantec-core
 * Domain Path: /languages
 * Requires at least: 6.4
 * Requires PHP: 8.1
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'DIGIVANTEC_CORE_VERSION', '1.0.0' );
define( 'DIGIVANTEC_CORE_PATH', plugin_dir_path( __FILE__ ) );
define( 'DIGIVANTEC_CORE_URL', plugin_dir_url( __FILE__ ) );

require_once DIGIVANTEC_CORE_PATH . 'includes/class-pricing-engine.php';
require_once DIGIVANTEC_CORE_PATH . 'includes/class-post-types.php';
require_once DIGIVANTEC_CORE_PATH . 'includes/class-rest-api.php';
require_once DIGIVANTEC_CORE_PATH . 'includes/class-admin-panel.php';

function digivantec_core_activate() {
	global $wpdb;
	$charset_collate = $wpdb->get_charset_collate();
	$leads_table     = $wpdb->prefix . 'digivantec_leads';
	$subs_table      = $wpdb->prefix . 'digivantec_newsletter';

	$sql_leads = "CREATE TABLE $leads_table (
		id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
		created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
		language varchar(5) NOT NULL DEFAULT 'es',
		primary_service varchar(80) NOT NULL,
		complementary_services text NULL,
		answers_json longtext NULL,
		estimated_mxn decimal(12,2) NULL,
		is_custom_quote tinyint(1) NOT NULL DEFAULT 0,
		full_name varchar(160) NOT NULL,
		company varchar(160) NOT NULL,
		role_title varchar(120) NULL,
		email varchar(180) NOT NULL,
		phone varchar(60) NOT NULL,
		city varchar(100) NULL,
		country varchar(100) NULL,
		budget varchar(100) NULL,
		status varchar(60) NOT NULL DEFAULT 'Cotización solicitada',
		utm_json text NULL,
		privacy_consent tinyint(1) NOT NULL DEFAULT 0,
		PRIMARY KEY  (id),
		KEY email (email),
		KEY status (status)
	) $charset_collate;";

	$sql_subs = "CREATE TABLE $subs_table (
		id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
		subscribed_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
		name varchar(160) NOT NULL,
		email varchar(180) NOT NULL,
		company varchar(160) NULL,
		topics text NULL,
		language varchar(5) NOT NULL DEFAULT 'es',
		source varchar(80) NOT NULL DEFAULT 'site_form',
		active tinyint(1) NOT NULL DEFAULT 1,
		PRIMARY KEY  (id),
		UNIQUE KEY email (email)
	) $charset_collate;";

	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( $sql_leads );
	dbDelta( $sql_subs );

	if ( false === get_option( 'digivantec_tariffs' ) ) {
		update_option( 'digivantec_tariffs', Digivantec_Pricing_Engine::default_tariffs() );
	}
	if ( false === get_option( 'digivantec_settings' ) ) {
		update_option(
			'digivantec_settings',
			array(
				'apply_vat'       => 0,
				'vat_rate'        => 0.16,
				'lab_enabled'     => 0,
				'lab_url'         => 'https://lab.digivantec.com/',
				'whatsapp_number' => '',
				'contact_email'   => '',
				'webhook_url'     => '',
				'popups_enabled'  => 1,
			)
		);
	}
}
register_activation_hook( __FILE__, 'digivantec_core_activate' );

function digivantec_core_init() {
	load_plugin_textdomain( 'digivantec-core', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
	Digivantec_Post_Types::register();
	Digivantec_REST_API::register();
	if ( is_admin() ) {
		Digivantec_Admin_Panel::register();
	}
}
add_action( 'init', 'digivantec_core_init' );

function digivantec_core_enqueue_scripts() {
	wp_enqueue_style(
		'digivantec-core-css',
		DIGIVANTEC_CORE_URL . 'assets/css/digivantec-core.css',
		array(),
		DIGIVANTEC_CORE_VERSION
	);
	wp_enqueue_script(
		'digivantec-quote-engine',
		DIGIVANTEC_CORE_URL . 'assets/js/quote-engine.js',
		array(),
		DIGIVANTEC_CORE_VERSION,
		true
	);
	wp_localize_script(
		'digivantec-quote-engine',
		'digivantecConfig',
		array(
			'restUrl' => esc_url_raw( rest_url( 'digivantec/v1/' ) ),
			'nonce'   => wp_create_nonce( 'wp_rest' ),
			'lang'    => substr( get_locale(), 0, 2 ) === 'en' ? 'en' : 'es',
		)
	);
}
add_action( 'wp_enqueue_scripts', 'digivantec_core_enqueue_scripts' );

function digivantec_shortcode_quote_engine( $atts = array() ) {
	$atts = shortcode_atts( array( 'service' => 'web-ecommerce' ), $atts, 'digivantec_quote_engine' );
	return '<div class="digivantec-quote-root" data-service="' . esc_attr( $atts['service'] ) . '"></div>';
}
add_shortcode( 'digivantec_quote_engine', 'digivantec_shortcode_quote_engine' );

function digivantec_shortcode_newsletter() {
	ob_start();
	?>
	<div class="digivantec-newsletter-box">
		<h3><?php echo esc_html__( 'DIGI INSIGHTS — Marketing, ventas y estrategia sin tanto rollo.', 'digivantec-core' ); ?></h3>
		<form class="digivantec-newsletter-form" method="post">
			<input type="text" name="name" required placeholder="<?php echo esc_attr__( 'Nombre *', 'digivantec-core' ); ?>" />
			<input type="email" name="email" required placeholder="<?php echo esc_attr__( 'Correo electrónico *', 'digivantec-core' ); ?>" />
			<label><input type="checkbox" name="consent" value="1" required /> <?php echo esc_html__( 'Acepto recibir DIGI INSIGHTS y el Aviso de Privacidad.', 'digivantec-core' ); ?></label>
			<button type="submit"><?php echo esc_html__( 'Quiero recibir DIGI INSIGHTS', 'digivantec-core' ); ?></button>
		</form>
	</div>
	<?php
	return ob_get_clean();
}
add_shortcode( 'digivantec_newsletter', 'digivantec_shortcode_newsletter' );

function digivantec_shortcode_lab_section() {
	$settings = get_option( 'digivantec_settings', array() );
	$enabled  = ! empty( $settings['lab_enabled'] );
	$url      = ! empty( $settings['lab_url'] ) ? $settings['lab_url'] : 'https://lab.digivantec.com/';
	ob_start();
	?>
	<div class="digivantec-lab-box">
		<h2>DIGIVANTEC LAB</h2>
		<p><?php echo esc_html__( 'Plataforma independiente para diagnósticos estratégicos, cuestionarios de prediagnóstico y consultoría especializada.', 'digivantec-core' ); ?></p>
		<?php if ( $enabled ) : ?>
			<a class="digivantec-btn-primary" href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html__( 'Ir a DIGIVANTEC LAB', 'digivantec-core' ); ?></a>
		<?php else : ?>
			<p><em><?php echo esc_html__( 'Próxima activación en lab.digivantec.com. Contáctanos para información sobre consultoría.', 'digivantec-core' ); ?></em></p>
		<?php endif; ?>
	</div>
	<?php
	return ob_get_clean();
}
add_shortcode( 'digivantec_lab_section', 'digivantec_shortcode_lab_section' );
