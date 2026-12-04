<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Digivantec_Admin_Panel {

	public static function register() {
		add_action( 'admin_menu', array( __CLASS__, 'add_menus' ) );
		add_action( 'admin_post_digivantec_export_csv', array( __CLASS__, 'export_csv' ) );
	}

	public static function add_menus() {
		add_menu_page(
			'DIGIVANTEC',
			'DIGIVANTEC',
			'manage_options',
			'digivantec-admin',
			array( __CLASS__, 'render_settings_page' ),
			'dashicons-analytics',
			26
		);

		add_submenu_page(
			'digivantec-admin',
			__( 'Solicitudes CRM', 'digivantec-core' ),
			__( 'Solicitudes CRM', 'digivantec-core' ),
			'manage_options',
			'digivantec-leads',
			array( __CLASS__, 'render_leads_page' )
		);
	}

	public static function render_settings_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'Acceso denegado.', 'digivantec-core' ) );
		}

		if ( isset( $_POST['digivantec_save_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['digivantec_save_nonce'] ) ), 'digivantec_save_settings' ) ) {
			$settings = array(
				'apply_vat'       => ! empty( $_POST['apply_vat'] ) ? 1 : 0,
				'vat_rate'        => isset( $_POST['vat_rate'] ) ? (float) $_POST['vat_rate'] : 0.16,
				'lab_enabled'     => ! empty( $_POST['lab_enabled'] ) ? 1 : 0,
				'lab_url'         => esc_url_raw( wp_unslash( $_POST['lab_url'] ?? 'https://lab.digivantec.com/' ) ),
				'whatsapp_number' => sanitize_text_field( wp_unslash( $_POST['whatsapp_number'] ?? '' ) ),
				'contact_email'   => sanitize_email( wp_unslash( $_POST['contact_email'] ?? '' ) ),
				'webhook_url'     => esc_url_raw( wp_unslash( $_POST['webhook_url'] ?? '' ) ),
				'popups_enabled'  => ! empty( $_POST['popups_enabled'] ) ? 1 : 0,
			);
			update_option( 'digivantec_settings', $settings );

			if ( isset( $_POST['tariffs'] ) && is_array( $_POST['tariffs'] ) ) {
				$current = get_option( 'digivantec_tariffs', Digivantec_Pricing_Engine::default_tariffs() );
				foreach ( $current as $k => $row ) {
					if ( isset( $_POST['tariffs'][ $k ]['price'] ) ) {
						$raw = trim( sanitize_text_field( wp_unslash( $_POST['tariffs'][ $k ]['price'] ) ) );
						$current[ $k ]['price'] = ( '' === $raw ) ? null : (float) $raw;
					}
				}
				update_option( 'digivantec_tariffs', $current );
			}
			echo '<div class="notice notice-success"><p>' . esc_html__( 'Configuración guardada.', 'digivantec-core' ) . '</p></div>';
		}

		$settings = get_option( 'digivantec_settings', array() );
		$tariffs  = get_option( 'digivantec_tariffs', Digivantec_Pricing_Engine::default_tariffs() );
		?>
		<div class="wrap">
			<h1>DIGIVANTEC — Configuración y Tarifas Internas</h1>
			<form method="post">
				<?php wp_nonce_field( 'digivantec_save_settings', 'digivantec_save_nonce' ); ?>
				<h2>Parámetros generales e integración DIGIVANTEC LAB</h2>
				<table class="form-table">
					<tr>
						<th>Aplicar IVA en estimaciones</th>
						<td><input type="checkbox" name="apply_vat" value="1" <?php checked( ! empty( $settings['apply_vat'] ) ); ?> /></td>
					</tr>
					<tr>
						<th>Tasa IVA</th>
						<td><input type="number" step="0.01" name="vat_rate" value="<?php echo esc_attr( $settings['vat_rate'] ?? 0.16 ); ?>" /></td>
					</tr>
					<tr>
						<th>Activar enlaces lab.digivantec.com</th>
						<td><input type="checkbox" name="lab_enabled" value="1" <?php checked( ! empty( $settings['lab_enabled'] ) ); ?> /></td>
					</tr>
					<tr>
						<th>URL DIGIVANTEC LAB</th>
						<td><input type="url" class="regular-text" name="lab_url" value="<?php echo esc_attr( $settings['lab_url'] ?? 'https://lab.digivantec.com/' ); ?>" /></td>
					</tr>
					<tr>
						<th>Número WhatsApp</th>
						<td><input type="text" class="regular-text" name="whatsapp_number" value="<?php echo esc_attr( $settings['whatsapp_number'] ?? '' ); ?>" /></td>
					</tr>
					<tr>
						<th>Correo de contacto</th>
						<td><input type="email" class="regular-text" name="contact_email" value="<?php echo esc_attr( $settings['contact_email'] ?? '' ); ?>" /></td>
					</tr>
					<tr>
						<th>Webhook CRM (HTTPS)</th>
						<td><input type="url" class="regular-text" name="webhook_url" value="<?php echo esc_attr( $settings['webhook_url'] ?? '' ); ?>" /></td>
					</tr>
				</table>

				<h2>Tarifas base internas MXN (Solo visibles dentro del cotizador)</h2>
				<table class="widefat striped" style="max-width:720px;">
					<thead><tr><th>Concepto</th><th>Modalidad</th><th>Precio base MXN (vacío = A cotizar)</th></tr></thead>
					<tbody>
						<?php foreach ( $tariffs as $key => $t ) : ?>
							<tr>
								<td><?php echo esc_html( $t['label'] ); ?></td>
								<td><?php echo esc_html( $t['modality'] ); ?></td>
								<td><input type="number" step="1" name="tariffs[<?php echo esc_attr( $key ); ?>][price]" value="<?php echo esc_attr( null === $t['price'] ? '' : (string) $t['price'] ); ?>" /></td>
							</tr>
						<?php endforeach; ?>
					</tbody>
				</table>
				<?php submit_button( 'Guardar configuración y tarifas' ); ?>
			</form>
		</div>
		<?php
	}

	public static function render_leads_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'Acceso denegado.', 'digivantec-core' ) );
		}
		global $wpdb;
		$table = $wpdb->prefix . 'digivantec_leads';
		$leads = $wpdb->get_results( "SELECT * FROM $table ORDER BY created_at DESC LIMIT 100" );
		$export_url = wp_nonce_url( admin_url( 'admin-post.php?action=digivantec_export_csv' ), 'digivantec_export_csv' );
		?>
		<div class="wrap">
			<h1>Solicitudes comerciales DIGIVANTEC</h1>
			<p><a href="<?php echo esc_url( $export_url ); ?>" class="button button-primary">Exportar CSV</a></p>
			<table class="widefat striped">
				<thead><tr><th>ID</th><th>Fecha</th><th>Nombre</th><th>Empresa</th><th>Servicio</th><th>Estimación MXN</th><th>Estado</th></tr></thead>
				<tbody>
					<?php foreach ( $leads as $lead ) : ?>
						<tr>
							<td><?php echo (int) $lead->id; ?></td>
							<td><?php echo esc_html( $lead->created_at ); ?></td>
							<td><?php echo esc_html( $lead->full_name ); ?></td>
							<td><?php echo esc_html( $lead->company ); ?></td>
							<td><?php echo esc_html( $lead->primary_service ); ?></td>
							<td><?php echo $lead->is_custom_quote ? 'A cotizar' : esc_html( number_format( (float) $lead->estimated_mxn, 2 ) ); ?></td>
							<td><?php echo esc_html( $lead->status ); ?></td>
						</tr>
					<?php endforeach; ?>
				</tbody>
			</table>
		</div>
		<?php
	}

	public static function export_csv() {
		if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'digivantec_export_csv' ) ) {
			wp_die( esc_html__( 'Acceso denegado.', 'digivantec-core' ) );
		}
		global $wpdb;
		$table = $wpdb->prefix . 'digivantec_leads';
		$leads = $wpdb->get_results( "SELECT * FROM $table ORDER BY created_at DESC", ARRAY_A );

		header( 'Content-Type: text/csv; charset=utf-8' );
		header( 'Content-Disposition: attachment; filename=digivantec-leads.csv' );
		$out = fopen( 'php://output', 'w' );
		fputcsv( $out, array( 'ID', 'Fecha', 'Idioma', 'Servicio', 'Estimacion MXN', 'Nombre', 'Empresa', 'Email', 'Telefono', 'Estado' ) );
		foreach ( $leads as $row ) {
			$safe = array_map(
				function ( $v ) {
					$s = (string) $v;
					return preg_match( '/^[=+\-@\t\r]/', $s ) ? "'" . $s : $s;
				},
				array(
					$row['id'],
					$row['created_at'],
					$row['language'],
					$row['primary_service'],
					$row['is_custom_quote'] ? 'A cotizar' : $row['estimated_mxn'],
					$row['full_name'],
					$row['company'],
					$row['email'],
					$row['phone'],
					$row['status'],
				)
			);
			fputcsv( $out, $safe );
		}
		fclose( $out );
		exit;
	}
}
