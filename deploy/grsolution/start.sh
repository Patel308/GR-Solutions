#!/bin/sh
# Runs the website as the user "node" instead of root.
#
# The lead files on the server were created by root, so they are handed to
# "node" first. Without that, new leads could not be saved.
set -e

if [ "$(id -u)" = 0 ]; then
  leads="${LEAD_STORE_DIR:-/data/leads}"
  mkdir -p "$leads"
  chown -R node:node "$leads"
  exec su -s /bin/sh -c 'exec "$0" "$@"' -- node "$@"
fi

exec "$@"
