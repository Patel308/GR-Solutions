#!/bin/sh
# Runs the website as the user "node" instead of root, where the server allows it.
#
# The lead files on the server were created by root, so they are handed to
# "node" first. Without that, new leads could not be saved.
#
# On the Hostinger server the container has no rights to change users or file
# owners (cap_drop: ALL). There the site runs as it always did: as root, but
# without any of root's special powers.
set -e

if [ "$(id -u)" = 0 ]; then
  leads="${LEAD_STORE_DIR:-/data/leads}"
  mkdir -p "$leads"
  # First see whether changing users works at all. Only then touch the files.
  if su -s /bin/sh -c true -- node 2>/dev/null && chown -R node:node "$leads" 2>/dev/null; then
    exec su -s /bin/sh -c 'exec "$0" "$@"' -- node "$@"
  fi
  echo "start-site: users cannot be changed in this container, starting the site as before"
fi

exec "$@"
