<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Digivantec_REST_API {

	public static function register() {
		add_action(
			'rest_api_init',
			function () {
				register_rest_route(
					'digivantec/v1',
					'/quote/estimate',
					array(
						'methods'             => 'POST',
						'callback'            => array( __CLASS__, 'handle_estimate' ),
						'permission_callback' => '__return_true',
					)
				);

				register_rest_route(
					'digivantec/v1',
					'/quote/submit',
					array(
						'methods'             => 'POST',
						'callback'            => array( __CLASS__, 'handle_submit' ),
						'permission_callback' => '__return_true',
					)
				);

				register_rest_route(
					'digivantec/v1',
					'/newsletter/subscribe',
					array(
						'methods'             => 'POST',
						'callback'            => array( __CLASS__, 'handle_newsletter' ),
						'permission_callback' => '__return_true',
					)
				);
			}
		);
	}

	public static function handle_estimate( WP_REST_Request $request ) {
		$nonce = $request->get_header( 'X-WP-Nonce' );
		if ( ! $nonce || ! wp_verify_nonce( $nonce, 'wp_rest' ) ) {
			return new WP_Error( 'forbidden', 'Invalid security token', array( 'status' => 403 ) );
		}

		$primary = sanitize_text_field( (string) $request->get_param( 'primaryService' ) );
		$comp    = $request->get_param( 'complementaryServices' );
		$comp    = is_array( $comp ) ? array_map( 'sanitize_text_field', $comp ) : array();
		$answers = $request->get_param( 'answers' );
		$answers = is_array( $answers ) ? $answers : array();

		$estimate = Digivantec_Pricing_Engine::calculate_estimate( $primary, $comp, $answers );
		return rest_ensure_response( array( 'estimate' => $estimate ) );
	}

	public static function handle_submit( WP_REST_Request $request ) {
		global $wpdb;
		$nonce = $request->get_header( 'X-WP-Nonce' );
		if ( ! $nonce || ! wp_verify_nonce( $nonce, 'wp_rest' ) ) {
			return new WP_Error( 'forbidden', 'Invalid security token', array( 'status' => 403 ) );
		}

		$prospect = $request->get_param( 'prospect' );
		if ( ! is_array( $prospect ) || empty( $prospect['privacyConsent'] ) ) {
			return new WP_Error( 'invalid_consent', 'Privacy consent is required', array( 'status' => 400 ) );
		}

		$full_name = sanitize_text_field( (string) ( $prospect['fullName'] ?? '' ) );
		$company   = sanitize_text_field( (string) ( $prospect['company'] ?? '' ) );
		$email     = sanitize_email( (string) ( $prospect['email'] ?? '' ) );
		$phone     = sanitize_text_field( (string) ( $prospect['phone'] ?? '' ) );

		if ( ! $full_name || ! $company || ! is_email( $email ) || ! $phone ) {
			return new WP_Error( 'missing_fields', 'Required fields missing', array( 'status' => 400 ) );
		}

		$primary = sanitize_text_field( (string) $request->get_param( 'primaryService' ) );
		$comp    = is_array( $request->get_param( 'complementaryServices' ) )
			? array_map( 'sanitize_text_field', $request->get_param( 'complementaryServices' ) )
			: array();
		$answers = is_array( $request->get_param( 'answers' ) ) ? $request->get_param( 'answers' ) : array();
		$lang    = ( 'en' === $request->get_param( 'language' ) ) ? 'en' : 'es';

		$estimate = Digivantec_Pricing_Engine::calculate_estimate( $primary, $comp, $answers );

		$table = $wpdb->prefix . 'digivantec_leads';
		$wpdb->insert(
			$table,
			array(
				'language'               => $lang,
				'primary_service'        => $primary,
				'complementary_services' => wp_json_encode( $comp ),
				'answers_json'           => wp_json_encode( $answers ),
				'estimated_mxn'          => $estimate['totalWithVatMxn'],
				'is_custom_quote'        => $estimate['isCustomQuoteOnly'] ? 1 : 0,
				'full_name'              => $full_name,
				'company'                => $company,
				'role_title'             => sanitize_text_field( (string) ( $prospect['role'] ?? '' ) ),
				'email'                  => $email,
				'phone'                  => $phone,
				'city'                   => sanitize_text_field( (string) ( $prospect['city'] ?? '' ) ),
				'country'                => sanitize_text_field( (string) ( $prospect['country'] ?? '' ) ),
				'budget'                 => sanitize_text_field( (string) ( $prospect['budget'] ?? '' ) ),
				'status'                 => 'Cotización solicitada',
				'utm_json'               => wp_json_encode( $request->get_param( 'utm' ) ?: array() ),
				'privacy_consent'        => 1,
			),
			array( '%s', '%s', '%s', '%s', '%f', '%d', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%d' )
		);

		return rest_ensure_response(
			array(
				'ok'       => true,
				'leadId'   => (int) $wpdb->insert_id,
				'estimate' => $estimate,
			)
		);
	}

	public static function handle_newsletter( WP_REST_Request $request ) {
		global $wpdb;
		$nonce = $request->get_header( 'X-WP-Nonce' );
		if ( ! $nonce || ! wp_verify_nonce( $nonce, 'wp_rest' ) ) {
			return new WP_Error( 'forbidden', 'Invalid security token', array( 'status' => 403 ) );
		}

		$name    = sanitize_text_field( (string) $request->get_param( 'name' ) );
		$email   = sanitize_email( (string) $request->get_param( 'email' ) );
		$consent = ! empty( $request->get_param( 'consent' ) );

		if ( ! $name || ! is_email( $email ) || ! $consent ) {
			return new WP_Error( 'invalid_input', 'Name, valid email, and consent required', array( 'status' => 400 ) );
		}

		$table    = $wpdb->prefix . 'digivantec_newsletter';
		$existing = $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $table WHERE email = %s AND active = 1", $email ) );
		if ( $existing ) {
			return rest_ensure_response( array( 'ok' => true, 'alreadySubscribed' => true ) );
		}

		$wpdb->replace(
			$table,
			array(
				'name'     => $name,
				'email'    => $email,
				'company'  => sanitize_text_field( (string) $request->get_param( 'company' ) ),
				'language' => ( 'en' === $request->get_param( 'language' ) ) ? 'en' : 'es',
				'source'   => sanitize_text_field( (string) $request->get_param( 'source' ) ),
				'active'   => 1,
			),
			array( '%s', '%s', '%s', '%s', '%s', '%d' )
		);

		return rest_ensure_response( array( 'ok' => true, 'alreadySubscribed' => false ) );
	}
}
