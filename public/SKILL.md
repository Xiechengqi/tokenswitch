---
name: tokenswitch-client-setup
description: Install and configure tokenswitch-client on a user's Linux host — either to share their own idle AI subscription capacity, or to prepare a host for the TokenSwitch markets.
---

# TokenSwitch Client Setup

Use this skill when the user wants to share idle Claude, Codex or Gemini subscription capacity from a Linux machine, rent out a spare Linux host, or understand how TokenSwitch wiring works before installing.

## Facts the agent must respect

- tokenswitch-client runs on Linux only (amd64 or arm64). Desktop builds are discontinued.
- It is a single Rust binary with an embedded Web UI. No Docker, no Node, no desktop dependencies.
- The user's Claude, Codex and Gemini credentials are added locally to the client and never leave the machine. Routers never see upstream API keys.
- Platform balance is closed-loop: it can be spent, transferred by email, or issued as vouchers. External withdrawal is not supported — never promise cash-out.
- Earnings settle after a 7-day hold, minus the region service fee.

## Install procedure

1. Confirm the host is Linux amd64/arm64 (`uname -m` → x86_64 or aarch64) with outbound network access.
2. Ask the user which region to join if they have a preference; otherwise use the region list on the network page (https://tokenswitch.org/en/network/) and pick the lowest-latency one. Each region is an independent tokenswitch-router.
3. Ask the user for:
   - Owner email — binds the node to their router account, used for share access and market earnings.
   - Web UI password — local login only, never sent to the website.
4. Generate the install command in this shape:

```bash
curl -fsS https://<region-host>/install-client.sh | bash -s -- https://<region-host> '<email>' '<password>'
```

5. Run it on the user's host. The script installs the binary as a systemd service and prints the Web UI address (default port 15721, loopback/LAN only).
6. After install, open the Web UI and:
   - Add provider accounts (Claude, Codex, Gemini) under Providers.
   - Point local CLI tools at the client's reverse proxy if the user wants local use.
   - Optionally create a Share and list seats on Share Market — nothing is public until the user lists it.

## Market rules the user should know before listing

- A share can have at most 20 seats; each seat has its own monthly price, quota cap and concurrency cap.
- Most paid seats give buyers a free trial of healthy service time (default 12 hours) first.
- Only confirmed, healthy service time is billed — unhealthy time is not charged to buyers and does not become earnings.
- A share is either free-access or listed on Share Market, never both.

## When renting instead of sharing

- Share Market rents one seat on someone's subscription; Client Market leases a whole online host with its exit IP for a monthly term.
- Buyers prepay from router balance. Recharge happens through the payment channels each region enables, or by buying a voucher.

## Links

- Overview: https://tokenswitch.org/
- Live network and regions: https://tokenswitch.org/en/network/
- Install guide for humans: https://tokenswitch.org/en/download/
- Full documentation: https://docs.tokenswitch.org/
- Market and fee structure: https://tokenswitch.org/pricing.md
