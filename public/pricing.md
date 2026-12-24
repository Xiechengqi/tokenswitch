# Pricing — TokenSwitch

TokenSwitch is not a SaaS subscription. The client and router software are free and open source. Money moves inside regional router markets in USD through a closed-loop platform balance.

## Software

| Item | Price |
|---|---|
| tokenswitch-client (Linux amd64/arm64) | Free, open source |
| tokenswitch-router | Free, open source |
| Official site and public network data | Free |

## Token Market

Where enabled, open `/token-market/` on the regional Router. Compare offers for the same model by source. A web trial uses the selected offer and charges the wallet. API calls use a dedicated `tm_live_…` key on `token.<router-domain>` for standard-tier HTTP Responses text requests.

| Item | Current rule |
|---|---|
| Price | The Router sets a multiple of official rates per source and model. A multiplier of 0.1 charges 10% of those rates. Displayed discounted rates already include it. |
| Usage | Separate ordinary input, cache reads, cache writes and output. The context tier depends on total input including cache. The 100M-token comparison is an estimate. |
| Funds | Each order needs $0.10 available and temporarily reserves it. Final charges may be lower or higher. Collection stops at the available funds, with no negative wallet balance. |
| API controls | Limit sources, models, price multiplier, expiry and spending. All includes future models and reviewed sources. A more expensive allowed source may be used when cheaper capacity is unavailable. In-flight requests can overshoot a key budget. |
| Stopping | An accepted explicit stop after usable output can cost up to $0.10 under current terms. Disconnects are evaluated separately. Check the original order before retrying. |
| Earnings | Seller proceeds are based on what the buyer paid, less the site fee. A refund reverses the purchase. Unrestricted proceeds mature after 7 days. |

[Usage, disputes and settlement](https://docs.tokenswitch.org/token-market/billing/) · [API guide](https://docs.tokenswitch.org/token-market/api/)

## Share Market

| Item | Current rule |
|---|---|
| What is rented | One seat of access to a Share backed by provider capacity |
| Price | Monthly seat rent set by the owner; new paid rentals prepay the first calendar month |
| Limits | Per-seat concurrency plus either a token limit or a USD-equivalent value limit, never both |
| Limit periods | Cumulative, daily, calendar week, rolling 7 days, calendar month, or rolling 30 days when configured |
| Trial | Owner/router-configured healthy-service trial; defaults may include both time (commonly 12h) and a budget (commonly 1M tokens or $1 equivalent depending on limit type) |
| Compatibility | Provider and Share policies may restrict models; verified agent-client compatibility is shown in Share and checkout views |
| Seats | Up to 20 seats per Share |

Rent is monthly access pricing, not postpaid per-token resale. Only service confirmed under the Router's market rules becomes seller earnings.

## Client Market

| Item | Current rule |
|---|---|
| What is leased | An online Client capability and isolated workspace, with measured exit IP/region and availability signals |
| What is not leased | A VPS, root shell, physical machine ownership, or a root-level trust boundary |
| Price | Monthly lease set by the seller; prepaid according to the market checkout rules |
| Availability | Router measures service in hourly UTC fragments using active probes and installed capacity evidence |
| Seller boundary | Seller cannot use the leased Client capability during the lease, but still controls the host OS and root account |
| Recall | Seller may recall with advance notice; immediate termination is reserved for violations and follows the market refund/responsibility rules |

## Balance, fees and settlement

| Rule | Detail |
|---|---|
| Funding | The same regional wallet covers metered calls and prepaid rentals. Balances are separate across Routers. |
| Settlement | Confirmed earnings are credited automatically after a 7-day hold, minus the region service fee |
| Region service fee | Set per region; 10% is the common default |
| Recharge | Through channels enabled by the region, such as DujiaoPay or Binance Pay; regional asset, fee and maintenance rules apply |
| Typical top-up range | $1–$1000 where enabled |
| Transfers | Balance can be transferred to another verified user on the same Router by email, subject to regional limits and security checks |
| Vouchers | Balance can be issued as voucher cards and traded on the voucher market |
| External withdrawal | Not supported. Balance is closed-loop |

Last reviewed: 2026-12-24. Canonical pages: https://tokenswitch.org/en/markets/ and https://tokenswitch.org/en/earn/
