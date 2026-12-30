#!/bin/sh
set -eu

REPO_INSTALL_URL="https://argvus.orbitbits.com/repo-install.sh"

# With "curl | sh" the standard input is this script, so pacman must read the
# answers to its questions from the terminal.
if ! (: < /dev/tty) 2>/dev/null; then
    echo "ERROR: A terminal is required to confirm the installation." >&2
    exit 1
fi

echo "==> Installing ARGVUS..."

curl -fsSL "$REPO_INSTALL_URL" | sh

if [ "$(id -u)" -eq 0 ]; then
    SUDO=""
else
    SUDO="sudo"
fi

echo "==> Installing ARGVUS packages..."
echo "    This also upgrades all the packages of your system."
echo "    pacman asks for confirmation before it changes anything."

$SUDO pacman -Syu argvus < /dev/tty

echo "==> ARGVUS installation completed."
echo "    Log out and select the ARGVUS session to start using it."
