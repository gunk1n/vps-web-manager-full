#!/bin/bash
# Script to manage WireGuard peers on remote servers via SSH.
# Usage:
#   manage_wg.sh add|remove <server_host> <peer_config_file>
# Requirements: SSH access to remote server and `wg` installed there.

set -e

ACTION="$1"
SERVER="$2"
PEER_FILE="$3"
SSH_USER="${SSH_USER:-root}"
SSH_KEY="${SSH_KEY:-/root/.ssh/id_rsa}"

if [ -z "$ACTION" ] || [ -z "$SERVER" ]; then
  echo "Usage: $0 add|remove <server_host> <peer_config_file>"
  exit 2
fi

if [ "$ACTION" = "add" ]; then
  if [ -z "$PEER_FILE" ]; then
    echo "Peer file required for add"
    exit 2
  fi
  # copy peer file and apply using wg set
  scp -i "$SSH_KEY" "$PEER_FILE" "$SSH_USER@$SERVER:/tmp/peer.conf"
  ssh -i "$SSH_KEY" "$SSH_USER@$SERVER" "sudo wg setconf wg0 /tmp/peer.conf || sudo wg addconf wg0 /tmp/peer.conf || true"
  ssh -i "$SSH_KEY" "$SSH_USER@$SERVER" "rm -f /tmp/peer.conf"
elif [ "$ACTION" = "remove" ]; then
  # PEER_FILE should contain PublicKey on first line
  PUBKEY="$(head -n1 "$PEER_FILE")"
  ssh -i "$SSH_KEY" "$SSH_USER@$SERVER" "sudo wg set wg0 peer $PUBKEY remove || true"
else
  echo "Unknown action"
  exit 2
fi
