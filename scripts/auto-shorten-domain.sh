#!/usr/bin/env bash
# Waits for Vercel's team-creation quota to reset, then creates the short
# "portfolio" team, moves the "sudarshan" project into it and redeploys so the
# production URL becomes https://sudarshan-portfolio.vercel.app
set -u
LOG=/tmp/shorten-domain.log
cd /home/user/project

echo "[$(date -u)] waiting for Vercel quota reset..." >> "$LOG"
sleep 86700   # ~24h + margin
echo "[$(date -u)] running slug/team script" >> "$LOG"
node scripts/shorten-domain.mjs >> "$LOG" 2>&1
echo "[$(date -u)] done" >> "$LOG"
