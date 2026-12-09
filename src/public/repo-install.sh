#!/bin/sh
# Adds the OrbitBits pacman repository, which publishes the ARGVUS packages,
# and trusts its signing key after checking the key's fingerprint.
set -eu

REPO_URL="https://packages.orbitbits.com/arch"
KEY_URL="https://packages.orbitbits.com/keys/orbitbits.gpg"
REPO_CONF_URL="$REPO_URL/orbitbits.conf"
# OrbitBits Release Signing Key. Keep in sync with the website (LandingPage.astro).
KEY_FINGERPRINT="DE28149E82A46E5182C42E716FC4906130203368"

KEY_FILE="$(mktemp "${TMPDIR:-/tmp}/orbitbits-key.XXXXXX")"
REPO_CONF="/etc/pacman.d/orbitbits.conf"
PACMAN_CONF="/etc/pacman.conf"

cleanup() {
    rm -f "$KEY_FILE"
}
trap cleanup EXIT INT TERM

echo "==> Installing the OrbitBits repository (ARGVUS packages)..."

if [ "$(id -u)" -eq 0 ]; then
    SUDO=""
else
    SUDO="sudo"
fi

echo "==> Downloading signing key..."
curl -fsSLo "$KEY_FILE" "$KEY_URL"

echo "==> Checking the key fingerprint..."
DOWNLOADED_FINGERPRINT="$(
    gpg --show-keys --with-colons "$KEY_FILE" 2>/dev/null \
        | awk -F: '$1 == "fpr" { print $10; exit }'
)"

if [ "$DOWNLOADED_FINGERPRINT" != "$KEY_FINGERPRINT" ]; then
    echo "ERROR: The downloaded key does not match the OrbitBits fingerprint." >&2
    echo "       Expected: $KEY_FINGERPRINT" >&2
    echo "       Got:      ${DOWNLOADED_FINGERPRINT:-none}" >&2
    exit 1
fi

echo "==> Importing signing key..."
$SUDO pacman-key --add "$KEY_FILE"

echo "==> Locally signing the OrbitBits key..."
$SUDO pacman-key --lsign-key "$KEY_FINGERPRINT"

echo "==> Installing repository configuration..."
curl -fsSL "$REPO_CONF_URL" \
    | $SUDO tee "$REPO_CONF" >/dev/null

if ! grep -Fxq "Include = $REPO_CONF" "$PACMAN_CONF"; then
    echo "Include = $REPO_CONF" \
        | $SUDO tee -a "$PACMAN_CONF" >/dev/null
fi

echo "==> Repository configured successfully."
echo "    Enabled: orbitbits ($REPO_URL)."
