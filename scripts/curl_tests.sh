#!/bin/bash
# Usage: ./curl_tests.sh
BASE="http://localhost:8080"

echo "Registering user..."
curl -s -X POST -H 'Content-Type: application/json' -d '{"email":"tester@example.com","password":"testpass"}' ${BASE}/auth/register | jq

echo "Logging in..."
TOKEN=$(curl -s -X POST -H 'Content-Type: application/json' -d '{"email":"tester@example.com","password":"testpass"}' ${BASE}/auth/login | jq -r '.token')
echo "TOKEN=$TOKEN"

echo "Creating server..."
curl -s -X POST -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d '{"name":"srv1","host":"127.0.0.1"}' ${BASE}/servers | jq

echo "Listing users..."
curl -s -X GET -H "Authorization: Bearer $TOKEN" ${BASE}/users | jq
