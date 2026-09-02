#!/bin/sh
# Substitute $PORT into the nginx config template, then start nginx.
# Render sets $PORT dynamically; locally it defaults to 80.

set -e

# nginx official image ships envsubst via the templates mechanism,
# but we do it manually here for full control.
export PORT="${PORT:-80}"

echo "Starting nginx on port $PORT"

envsubst '${PORT}' < /etc/nginx/templates/default.conf.template \
    > /etc/nginx/conf.d/default.conf

exec nginx -g "daemon off;"
