# Express Entry rounds of invitations, 2015 to today

Every round of invitations in Canada's Express Entry system as a plain CSV file: date, type of round, number of invitations and lowest score invited. Kept up to date by [CRS Gap](https://crsgap.com), a free, unofficial Express Entry calculator.

**Unofficial.** This is a copy, reformatted as CSV. It is not an official dataset, and it is not immigration advice. If anything here differs from canada.ca, canada.ca is right.

## Files

| File | What it holds |
| --- | --- |
| `express-entry-rounds.csv` | One row per round |
| `express-entry-by-year.csv` | Rounds and invitations added up by year |
| `update.js` | Rebuilds both files from canada.ca (Node 18 or newer, no packages) |

### Columns in `express-entry-rounds.csv`

| Column | Meaning |
| --- | --- |
| `round` | IRCC's round number. Round 91 appears twice: IRCC gave the same number to two rounds on 30 May 2018 |
| `date` | Date of the round (YYYY-MM-DD) |
| `round_type` | Round name as IRCC writes it. The wording changes from year to year |
| `invitations` | Invitations to apply issued in that round |
| `lowest_crs` | Lowest Comprehensive Ranking System score invited |
| `tie_breaking_rule` | Profiles with the lowest score were invited only if submitted before this time |
| `source_url` | IRCC's page for that round |

## Invitations by year

| Year | Rounds | Invitations |
| --- | --- | --- |
| 2015 | 23 | 31,063 |
| 2016 | 27 | 33,782 |
| 2017 | 30 | 86,023 |
| 2018 | 28 | 89,800 |
| 2019 | 26 | 85,300 |
| 2020 | 37 | 107,350 |
| 2021 | 42 | 114,224 |
| 2022 | 24 | 46,539 |
| 2023 | 42 | 110,266 |
| 2024 | 52 | 98,903 |
| 2025 | 58 | 113,998 |
| 2026 | 73 | 168,227 |

2026 counts rounds up to 17 December 2026. Our totals are sums of IRCC's per-round figures; IRCC's year-end reports can differ slightly.

## How to read it
- An invitation is not a permanent residence approval. Some people decline, miss the deadline or are refused.
- One person can be invited more than once, so invitations are not a count of different people.
- Provincial nominee cut-offs look high because a nomination adds 600 points.

## Source and reuse
Source: *Rounds of invitations: Express Entry*, Immigration, Refugees and Citizenship Canada (IRCC). This is a copy of the version available at https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds.html (data file: https://www.canada.ca/content/dam/ircc/documents/json/ee_rounds_123_en.json).

Reproduced for non-commercial purposes under the [canada.ca terms and conditions](https://www.canada.ca/en/transparency/terms.html). If you reuse these figures, keep that credit to IRCC. Not affiliated with or endorsed by the Government of Canada.

Analysis of the same data, with tables by type of round and by month: [Express Entry 2026 in numbers](https://crsgap.com/express-entry-statistics/) at CRS Gap.
