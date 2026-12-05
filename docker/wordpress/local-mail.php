<?php
/**
 * Local mail transport for the Docker development environment.
 *
 * @package TNS_Local
 */

if ( 'local' !== wp_get_environment_type() ) {
	return;
}

add_filter(
	'wp_mail_from',
	static function () {
		return 'wordpress@example.test';
	}
);

add_action(
	'phpmailer_init',
	static function ( $mailer ) {
		$mailer->isSMTP();
		$mailer->Host        = 'mailpit';
		$mailer->Port        = 1025;
		$mailer->SMTPAuth    = false;
		$mailer->SMTPAutoTLS = false;
	}
);
