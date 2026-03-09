#!/usr/bin/env bash
# Create LOGOZ SPL token: mint with 6 decimals, mint full supply, revoke mint authority.
# Prereqs: solana CLI, spl-token CLI, default keypair with SOL (e.g. ~/.config/solana/id.json).
set -e

DECIMALS=6
SUPPLY_WHOLE=100000000   # 100M
SUPPLY_RAW=$((SUPPLY_WHOLE * 10**DECIMALS))

echo "LOGOZ mint: decimals=$DECIMALS supply=$SUPPLY_WHOLE (raw $SUPPLY_RAW)"

# 1. Create token
echo "Creating mint..."
OUT=$(spl-token create-token --decimals "$DECIMALS" 2>&1)
echo "$OUT"
MINT=$(echo "$OUT" | grep -oE '[1-9A-HJ-NP-Za-km-z]{32,44}' | head -1)
if [ -z "$MINT" ]; then
  echo "Could not parse mint address. Copy it from above and run: MINT_ADDRESS=<addr> ./create-mint.sh"
  exit 1
fi

# 2. Create token account for current keypair
spl-token create-account "$MINT"

# 3. Mint full supply to current keypair
spl-token mint "$MINT" "$SUPPLY_WHOLE" -- .

# 4. Revoke mint authority (permanent)
spl-token authorize "$MINT" mint --disable

echo "Done. Mint: $MINT"
echo "Record MINT_ADDRESS in addresses.json and set Metaplex metadata (name=Logoz, symbol=LOGOZ)."
