#!/bin/bash
# Apply traffic limit in kbps to specified interface using 'tc'
# Usage: tc_limit.sh <ifname> <rate_kbit>
IFACE="$1"
RATE="$2"

if [ -z "$IFACE" ] || [ -z "$RATE" ]; then
  echo "Usage: $0 <ifname> <rate_kbit>"
  exit 2
fi

# Clear existing qdisc
tc qdisc del dev "$IFACE" root 2>/dev/null || true

# Apply htb root and class
tc qdisc add dev "$IFACE" root handle 1: htb default 10
tc class add dev "$IFACE" parent 1: classid 1:1 htb rate "${RATE}kbit" ceil "${RATE}kbit"

echo "Applied ${RATE}kbit limit to $IFACE"
