---
name: tokenswitch-client-setup
description: Install and configure tokenswitch-client on a Linux host, then use it through Router console sign-in, Router Share URLs, or the regional Model Hub endpoint.
---

# TokenSwitch Client Setup

Use this skill when a user wants to share idle AI subscription or API capacity from a Linux machine, use that capacity themselves, or prepare an online Client for TokenSwitch markets.

## Non-negotiable facts

- tokenswitch-client runs on Linux only (amd64 or arm64). Desktop builds are discontinued.
- It is a single Rust binary with an embedded management Web UI.
- The standard install command contains only the Router URL and owner email. Never ask the user for a Web UI password to build this command.
- New installations normally sign in through the Router console. A separate local password is optional advanced configuration.
- Port 15721 is the local management/control surface, not a public inference reverse proxy.
- Inference uses a Router Share URL or the region's unified Model Hub endpoint at `api.<region-domain>`.
- Upstream provider credentials are configured in the Client and never leave that machine.
- Platform balance is closed-loop: spend, transfer by email, or issue vouchers. External withdrawal is not supported.

## Install procedure

1. Confirm Linux amd64/arm64 (`uname -m` → `x86_64` or `aarch64`), outbound HTTPS access, and root installation privileges.
2. Ask which region to join. Prefer the region list at https://tokenswitch.org/en/network/ and the lowest-latency healthy official region.
3. Ask for the owner email of the user's Router account. Ideally have the user sign in to that Router with the same email first.
4. Generate exactly this shape:

```bash
curl -fsS https://<region-host>/install-client.sh | bash -s -- https://<region-host> '<email>'
```

5. Run it on the host. Do not append a password positional argument.
6. After installation, open the regional Router dashboard, go to Clients, and open the Client console. Add provider accounts there.
7. Create or bind a Share. For private use, call its Router Share URL; for multi-share routing, configure the region's Model Hub route and call `https://api.<region-domain>` with the Router user API token.

## Advanced options only

- `--client-subdomain NAME` chooses a specific client subdomain when available.
- `--disable-web-terminal` disables the browser terminal.
- `--password-stdin` is only for advanced users who downloaded and inspected the installer first. Never place a password in shell history or in the one-line command.

## Market rules to explain

- Share Market rents seats on shares. Seats have owner-defined monthly rent, concurrency and token or USD-equivalent usage limits. Trials can include both time and budget.
- Client Market leases an online Client capability/workspace, not a VPS, root shell or whole physical machine. The seller keeps OS/root control of the host even while locked out of the leased Client capability.
- Buyers prepay from Router balance. Only confirmed service becomes earnings; earnings settle after a 7-day hold minus the region service fee.

## Links

- Overview: https://tokenswitch.org/
- Live network: https://tokenswitch.org/en/network/
- Install guide: https://tokenswitch.org/en/download/
- Model Hub: https://tokenswitch.org/en/model-hub/
- Trust center: https://tokenswitch.org/en/security/
- Market rules: https://tokenswitch.org/pricing.md
