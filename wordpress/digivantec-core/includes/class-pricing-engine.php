<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Digivantec_Pricing_Engine {

	/**
	 * Authorized MXN base tariff table (Section 15).
	 * Strictly server-side; never exposed outside Stage 4 quote estimate response.
	 */
	public static function default_tariffs(): array {
		return array(
			'informative_web'       => array( 'label' => 'Sitio web informativo', 'price' => 15900, 'modality' => 'Por proyecto' ),
			'ecommerce'             => array( 'label' => 'Ecommerce', 'price' => 30800, 'modality' => 'Por proyecto' ),
			'web_maintenance'       => array( 'label' => 'Mantenimiento web', 'price' => 3800, 'modality' => 'Anual' ),
			'sales_funnels'         => array( 'label' => 'Embudos de ventas', 'price' => 18900, 'modality' => 'Implementación' ),
			'digital_marketing'     => array( 'label' => 'Marketing digital', 'price' => 9900, 'modality' => 'Mensual' ),
			'google_ads_setup'      => array( 'label' => 'Configuración Google Ads', 'price' => 8000, 'modality' => 'Configuración inicial' ),
			'google_ads_management' => array( 'label' => 'Gestión Google Ads', 'price' => 6000, 'modality' => 'Mensual, configurable' ),
			'strategic_diagnostic'  => array( 'label' => 'Diagnóstico estratégico', 'price' => 2900, 'modality' => 'Sesión' ),
			'corporate_training'    => array( 'label' => 'Capacitación empresarial', 'price' => 8900, 'modality' => '4 horas, de 1 a 4 personas' ),
			'team_integration'      => array( 'label' => 'Integración de equipos de marketing', 'price' => 15900, 'modality' => 'De 1 a 4 personas' ),
			'events_networking'     => array( 'label' => 'Eventos y networking', 'price' => null, 'modality' => 'Según horas, lugar, alcance y aforo' ),
			'traditional_marketing' => array( 'label' => 'Marketing tradicional y activaciones', 'price' => null, 'modality' => 'Según requerimientos' ),
		);
	}

	public static function calculate_estimate( string $primary_service, array $complementary = array(), array $answers = array() ): array {
		$tariffs  = get_option( 'digivantec_tariffs', self::default_tariffs() );
		$settings = get_option( 'digivantec_settings', array() );

		$lines     = array();
		$all_svcs  = array_unique( array_merge( array( $primary_service ), $complementary ) );

		foreach ( $all_svcs as $index => $svc ) {
			$is_primary = ( 0 === $index );
			switch ( $svc ) {
				case 'web-ecommerce':
					$site_type = isset( $answers['siteType'] ) ? sanitize_text_field( (string) $answers['siteType'] ) : 'informative';
					$key       = ( 'ecommerce' === $site_type ) ? 'ecommerce' : 'informative_web';
					$lines[]   = self::line_from_tariff( $key, $tariffs[ $key ] );
					if ( ! empty( $answers['needsMaintenance'] ) && 'yes' === $answers['needsMaintenance'] ) {
						$lines[] = self::line_from_tariff( 'web_maintenance', $tariffs['web_maintenance'] );
					}
					break;

				case 'sales-funnels':
					$lines[] = self::line_from_tariff( 'sales_funnels', $tariffs['sales_funnels'] );
					break;

				case 'digital-marketing':
					$platforms = isset( $answers['platforms'] ) && is_array( $answers['platforms'] ) ? $answers['platforms'] : array();
					$has_gads  = in_array( 'google_ads', $platforms, true );
					$has_other = count( array_diff( $platforms, array( 'google_ads' ) ) ) > 0;
					$general   = $is_primary ? ( $has_other || empty( $platforms ) ) : true;
					if ( $general ) {
						$lines[] = self::line_from_tariff( 'digital_marketing', $tariffs['digital_marketing'] );
					}
					if ( $has_gads ) {
						$lines[] = self::line_from_tariff( 'google_ads_setup', $tariffs['google_ads_setup'] );
						if ( ! $general ) {
							$lines[] = self::line_from_tariff( 'google_ads_management', $tariffs['google_ads_management'] );
						}
					}
					break;

				case 'strategy-consulting':
					$lines[] = self::line_from_tariff( 'strategic_diagnostic', $tariffs['strategic_diagnostic'] );
					break;

				case 'training-teams':
					$kind         = isset( $answers['trainingType'] ) ? sanitize_text_field( (string) $answers['trainingType'] ) : 'corporate_training';
					$participants = isset( $answers['participants'] ) ? sanitize_text_field( (string) $answers['participants'] ) : '1-4';
					$hours        = isset( $answers['trainingHours'] ) ? sanitize_text_field( (string) $answers['trainingHours'] ) : '4h';
					$force_custom = ( '1-4' !== $participants ) || ( '4h' !== $hours && 'corporate_training' === $kind );

					if ( 'team_integration' === $kind ) {
						$lines[] = self::line_from_tariff( 'team_integration', $tariffs['team_integration'], '1-4' !== $participants );
					} elseif ( 'both' === $kind ) {
						$lines[] = self::line_from_tariff( 'corporate_training', $tariffs['corporate_training'], $force_custom );
						$lines[] = self::line_from_tariff( 'team_integration', $tariffs['team_integration'], '1-4' !== $participants );
					} else {
						$lines[] = self::line_from_tariff( 'corporate_training', $tariffs['corporate_training'], $force_custom );
					}
					break;

				case 'events-networking':
					$lines[] = self::line_from_tariff( 'events_networking', $tariffs['events_networking'], true );
					break;

				case 'traditional-marketing':
					$lines[] = self::line_from_tariff( 'traditional_marketing', $tariffs['traditional_marketing'], true );
					break;
			}
		}

		$numeric = array_filter( $lines, fn( $l ) => null !== $l['amountMxn'] );
		$is_custom_only = empty( $numeric );
		$subtotal = $is_custom_only ? null : array_sum( array_column( $numeric, 'amountMxn' ) );

		$apply_vat = ! empty( $settings['apply_vat'] );
		$vat_rate  = isset( $settings['vat_rate'] ) ? (float) $settings['vat_rate'] : 0.16;
		$vat_amt   = ( null !== $subtotal && $apply_vat ) ? round( $subtotal * $vat_rate ) : null;
		$total     = ( null !== $subtotal ) ? ( $subtotal + ( $vat_amt ?? 0 ) ) : null;

		return array(
			'primaryService'    => $primary_service,
			'isCustomQuoteOnly' => $is_custom_only,
			'lines'             => $lines,
			'baseSubtotalMxn'   => $subtotal,
			'vatApplied'        => $apply_vat,
			'vatAmountMxn'      => $vat_amt,
			'totalWithVatMxn'   => $total,
		);
	}

	private static function line_from_tariff( string $id, array $t, bool $force_custom = false ): array {
		$amount = ( $force_custom || null === $t['price'] ) ? null : (float) $t['price'];
		return array(
			'tariffId'               => $id,
			'label'                  => $t['label'],
			'modality'               => $t['modality'],
			'amountMxn'              => $amount,
			'requiresCustomEvaluation' => null === $amount,
		);
	}
}
