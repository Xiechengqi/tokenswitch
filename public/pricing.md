# Pricing — TokenSwitch

TokenSwitch is not a SaaS subscription. The client and router software are free and open source. Money moves inside regional router markets in USD through a closed-loop platform balance.

## Software

| Item | Price |
|---|---|
| tokenswitch-client (Linux amd64/arm64) | Free, open source |
| tokenswitch-router | Free, open source |
| Official site and public network data | Free |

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
| Prepayment | Buyers prepay from Router balance |
| Settlement | Confirmed earnings are credited automatically after a 7-day hold, minus the region service fee |
| Region service fee | Set per region; 10% is the common default |
| Recharge | Through channels enabled by the region, such as DujiaoPay or Binance Pay; regional asset, fee and maintenance rules apply |
| Typical top-up range | $1–$1000 where enabled |
| Transfers | Balance can be transferred to another verified user on the same Router by email, subject to regional limits and security checks |
| Vouchers | Balance can be issued as voucher cards and traded on the voucher market |
| External withdrawal | Not supported. Balance is closed-loop |

Last reviewed: 2026-12-14. Canonical pages: https://tokenswitch.org/en/markets/ and https://tokenswitch.org/en/earn/
