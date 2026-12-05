ARG WORDPRESS_IMAGE=wordpress:7.1.5-php8.3-apache
ARG WP_CLI_IMAGE=wordpress:cli-php8.3
ARG COMPOSER_IMAGE=composer:2.11.3
FROM ${WP_CLI_IMAGE} AS cli
FROM ${COMPOSER_IMAGE} AS composer
FROM ${WORDPRESS_IMAGE}
COPY --from=cli /usr/local/bin/wp /usr/local/bin/wp
COPY --from=composer /usr/bin/composer /usr/local/bin/composer
RUN a2enmod rewrite
