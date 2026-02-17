# Production Schedule & Revenue Forecasting Framework

## A Bottom-Up Framework for Media Production Campus Operations

---

## Table of Contents

1. [Overview](#1-overview)
2. [Production Taxonomy](#2-production-taxonomy)
3. [Production Lifecycle Phases](#3-production-lifecycle-phases)
4. [Campus Resource Inventory](#4-campus-resource-inventory)
5. [The Scheduling Engine](#5-the-scheduling-engine)
6. [Revenue Model — Three Streams](#6-revenue-model--three-streams)
7. [Cost Structure](#7-cost-structure)
8. [Financial Roll-Up](#8-financial-roll-up)
9. [Scenario Planning & Sensitivity](#9-scenario-planning--sensitivity)
10. [Excel Implementation Guide](#10-excel-implementation-guide)
11. [Appendix: CSV Template Reference](#11-appendix-csv-template-reference)

---

## 1. Overview

### The Problem

A media production campus with 23 sound stages and supporting infrastructure needs to forecast:
- **Which productions** will be on campus, and **when**
- **What resources** each production needs from the campus (as landlord)
- **How much revenue** the campus generates from three streams: stage rentals, grip & electric (G&E) equipment, and ancillary services

### Top-Down vs. Bottom-Up

A **top-down** model starts with an aggregate utilization assumption (e.g., "77% stage utilization") and multiplies by rates to get revenue. This is fast but hides important dynamics:
- It can't tell you *which* stages are occupied in *which* months
- It can't model individual production timelines or turnover gaps
- It can't show how a lost production affects downstream revenue

A **bottom-up** model starts with individual productions, assigns them to specific stages and time periods, and rolls up to campus-level totals. This framework uses the bottom-up approach:

```
Individual Productions
    → Phase Timelines (prep, shoot, hold, strike)
        → Stage Assignments (which stages, which months)
            → Revenue by Stream (stage rent, G&E, ancillary)
                → Monthly / Quarterly / Annual Roll-Up
                    → Multi-Year Projection with Escalation
```

### Campus Overview

| Attribute | Detail |
|-----------|--------|
| Total sound stages | 23 |
| Phase 1 stages | 12 (operational at launch) |
| Phase 2 stages | 11 (come online later) |
| Lease model | Production-by-production (no master leases) |
| Typical stage size | ~16,000-18,000 SF |
| Supporting space | Offices, mills/construction shops, basecamp, parking |
| Revenue streams | (1) Stage/Space Rentals, (2) G&E/SLG, (3) Ancillary Services |

---

## 2. Production Taxonomy

Different production types have fundamentally different resource profiles. Understanding these differences is the foundation of accurate forecasting.

### 2.1 Feature Film

A feature film is a single, self-contained production (typically 90-150 minutes). Features are the most resource-intensive per-production but have finite durations.

| Attribute | Typical Range |
|-----------|---------------|
| Duration on campus | 6-12 months total |
| Prep duration | 2-4 months |
| Shoot duration | 2-5 months (40-80 shoot days) |
| Strike duration | 2-4 weeks |
| Stages needed | 2-6 stages |
| Office space | 15,000-25,000 SF |
| Mill/shop space | 4,000-8,000 SF |
| G&E intensity | High (large lighting packages, rigging) |
| Ancillary spend | High (many departments on campus) |

**Budget tiers matter.** A $150M studio tentpole uses more stages, larger G&E packages, and more ancillary services than a $30M independent feature. The framework uses budget tiers to scale revenue assumptions:

| Budget Tier | Budget Range | Typical Stages | G&E Rev/Shoot Week |
|-------------|-------------|----------------|---------------------|
| Tent-pole | $100M+ | 4-6 | $150,000-$200,000 |
| Large | $50M-$100M | 3-5 | $120,000-$165,000 |
| Medium | $20M-$50M | 2-3 | $80,000-$130,000 |
| Independent | Under $20M | 1-2 | $40,000-$80,000 |

### 2.2 One-Hour Episodic (Scripted Drama/Thriller)

One-hour episodic series are the backbone of studio operations. They occupy stages for long stretches (often 8-11 months per season) and generate sustained, predictable revenue.

| Attribute | Typical Range |
|-----------|---------------|
| Episodes per season | 8-22 (trending toward 8-13 for streaming) |
| Duration on campus | 8-14 months per season |
| Prep duration | 1-3 months |
| Shoot duration | 5-10 months |
| Strike duration | 2-4 weeks |
| Stages needed | 2-4 stages |
| Office space | 10,000-20,000 SF |
| Mill/shop space | 4,000-6,000 SF |
| G&E intensity | High, sustained over many months |
| Ancillary spend | Moderate-high, sustained |

**Returning series** are particularly valuable because they're predictable — you know the show will come back for Season 2, same stages, similar timeline. They reduce scheduling uncertainty.

**Hiatus periods**: Some episodic productions have mid-season breaks (holiday hiatus, writing breaks). During hiatus, stages are typically held at a reduced rate. The stage is unavailable for other productions but generates less revenue.

### 2.3 Half-Hour Episodic (Comedy/Sitcom)

Half-hour shows use fewer stages and have shorter shooting schedules, but they can be very efficient revenue generators per stage because they turn over faster.

| Attribute | Typical Range |
|-----------|---------------|
| Episodes per season | 8-22 |
| Duration on campus | 5-9 months per season |
| Prep duration | 2-4 weeks |
| Shoot duration | 3-6 months |
| Strike duration | 1-2 weeks |
| Stages needed | 1-2 stages |
| Office space | 5,000-10,000 SF |
| Mill/shop space | 2,000-4,000 SF |
| G&E intensity | Moderate (smaller lighting packages, often standing sets) |
| Ancillary spend | Moderate |

### 2.4 Limited/Mini Series

Limited series (6-10 episodes, single season) behave like a hybrid between features and episodic. They have a defined end, like a feature, but episodic production rhythms.

| Attribute | Typical Range |
|-----------|---------------|
| Episodes | 6-10 |
| Duration on campus | 6-10 months |
| Prep duration | 1-2 months |
| Shoot duration | 4-7 months |
| Strike duration | 2-3 weeks |
| Stages needed | 2-4 stages |
| Office space | 10,000-15,000 SF |
| Mill/shop space | 4,000-6,000 SF |
| G&E intensity | Moderate-high |
| Ancillary spend | Moderate-high |

### 2.5 Unscripted / Reality

Unscripted productions are typically the least resource-intensive per production but can be high-volume. They use fewer stages, minimal construction, and lighter G&E.

| Attribute | Typical Range |
|-----------|---------------|
| Episodes per season | 8-20+ |
| Duration on campus | 2-6 months |
| Prep duration | 2-4 weeks |
| Shoot duration | 1-4 months |
| Strike duration | 1 week |
| Stages needed | 1-2 stages |
| Office space | 3,000-6,000 SF |
| Mill/shop space | 0-2,000 SF (often none) |
| G&E intensity | Low-moderate |
| Ancillary spend | Low-moderate |

---

## 3. Production Lifecycle Phases

Every production moves through a predictable sequence of phases. Each phase has different resource requirements and generates different revenue. Understanding these phases is critical because **a stage occupied during prep generates different revenue than a stage occupied during shoot**.

### 3.1 Phase Definitions

```
PRE-PRODUCTION (PREP)
├── Office space occupied (writers, producers, dept heads onboarding)
├── Mill/shop space occupied (set construction begins)
├── Stage may be held (set build starts on stage toward end of prep)
├── G&E: Minimal (equipment orders placed, some early rigging)
├── Ancillary: Moderate (golf carts, office supplies, some catering)
└── Stage rental rate: Full rate if stage occupied; often stage is not
    needed until late prep

PRODUCTION (SHOOT)
├── Stages fully occupied (sets dressed, active shooting)
├── Office space fully occupied (all departments active)
├── Mill/shop active (ongoing set modifications, new builds)
├── G&E: Maximum (full lighting/grip package deployed)
├── Ancillary: Maximum (all services active)
└── Stage rental rate: Full rate

HOLD / HIATUS
├── Stages held but not actively shooting
├── Common in episodic (holiday breaks, writing hiatuses)
├── Office may remain fully or partially occupied
├── Mill: Reduced activity
├── G&E: Equipment stored on stage, minimal labor
├── Ancillary: Reduced
└── Stage rental rate: Typically 50-75% of active rate (negotiable)

STRIKE / WRAP
├── Sets demolished and removed from stages
├── Stage returned to "white box" condition
├── G&E: Equipment de-rigged and returned, strike crew active
├── Office space being vacated
├── Mill: Wrapping up
├── Ancillary: Reduced (dumpsters, heavy equipment for demolition)
└── Stage rental rate: Full rate (stage is still occupied)
    Duration: Typically 2-4 weeks per stage

POST-PRODUCTION
├── NO stage needed (production has left the stage)
├── Office/edit suite still occupied (editors, VFX, sound mix)
├── No G&E from campus (post uses specialized facilities)
├── No ancillary services from campus (minimal)
└── Revenue: Office rental only
```

### 3.2 Phase Duration Matrix

This matrix shows typical durations (in months) by production type. Use these as defaults when adding a new production to the schedule.

| Production Type | Prep | Shoot | Hold/Hiatus | Strike | Post | Total On-Campus |
|----------------|------|-------|-------------|--------|------|-----------------|
| Feature (Large) | 3 | 4 | 0 | 1 | 3* | 8 + 3 post |
| Feature (Medium) | 2 | 3 | 0 | 1 | 3* | 6 + 3 post |
| Feature (Independent) | 1 | 2 | 0 | 0.5 | 2* | 3.5 + 2 post |
| 1-Hr Episodic (22 ep) | 2 | 9 | 1 | 1 | ongoing | 13 |
| 1-Hr Episodic (10 ep) | 2 | 6 | 0 | 1 | ongoing | 9 |
| Half-Hour (13 ep) | 1 | 5 | 0 | 0.5 | ongoing | 6.5 |
| Limited Series (8 ep) | 2 | 5 | 0 | 1 | 2* | 8 + 2 post |
| Unscripted (10 ep) | 1 | 3 | 0 | 0.5 | 1* | 4.5 + 1 post |

*Post-production uses offices only — no stage revenue.*

### 3.3 Resource Intensity by Phase

This table shows what percentage of peak resource consumption applies in each phase:

| Resource | Prep | Shoot | Hold | Strike | Post |
|----------|------|-------|------|--------|------|
| Stage | 50-100%** | 100% | 100% (held) | 100% | 0% |
| Office | 75% | 100% | 50% | 25% | 75% |
| Mill | 100% | 75% | 25% | 0% | 0% |
| G&E Revenue | 10% | 100% | 5% | 25% | 0% |
| Ancillary Revenue | 40% | 100% | 15% | 30% | 5% |

**Stage during prep: Often the stage is not needed for the full prep period. Set construction may happen in the mill first, with the stage needed only in the final 2-4 weeks of prep for set installation.*

---

## 4. Campus Resource Inventory

### 4.1 Sound Stages

The campus has 23 sound stages in two phases:

**Phase 1 — 12 Stages** (operational at launch)

| Stage | Approx. SF | Notes |
|-------|-----------|-------|
| S01 | 18,000 | Large format |
| S02 | 18,000 | Large format |
| S03 | 18,000 | Large format |
| S04 | 18,000 | Large format |
| S05 | 16,000 | Standard |
| S06 | 16,000 | Standard |
| S07 | 16,000 | Standard |
| S08 | 16,000 | Standard |
| S09 | 15,000 | Standard |
| S10 | 15,000 | Standard |
| S11 | 15,000 | Standard |
| S12 | 15,000 | Standard |

**Phase 2 — 11 Stages** (come online at a future date)

| Stage | Approx. SF | Notes |
|-------|-----------|-------|
| S13 | 18,000 | Large format |
| S14 | 18,000 | Large format |
| S15 | 16,000 | Standard |
| S16 | 16,000 | Standard |
| S17 | 16,000 | Standard |
| S18 | 16,000 | Standard |
| S19 | 15,000 | Standard |
| S20 | 15,000 | Standard |
| S21 | 15,000 | Standard |
| S22 | 15,000 | Standard |
| S23 | 15,000 | Standard |

*Actual SF should be updated to match architectural plans. The values above are representative.*

**See:** `templates/01_stage_inventory.csv`

### 4.2 Office Space

Production offices are allocated to productions in blocks. They're needed across more phases than stages (pre-production through post-production).

Office allocations vary by production type:
- Feature film: 15,000-25,000 SF
- One-hour episodic: 10,000-20,000 SF
- Half-hour episodic: 5,000-10,000 SF
- Unscripted: 3,000-6,000 SF

**Rate:** ~$80/SF/year ($6.67/SF/month)

**See:** `templates/02_office_inventory.csv`

### 4.3 Mill / Construction Shops

Mill space is where sets are built before being moved to the sound stage. Needed primarily during prep and shoot phases.

**Rate:** ~$48/SF/year ($4.00/SF/month)

**See:** `templates/03_mill_inventory.csv`

---

## 5. The Scheduling Engine

The scheduling engine is the core of the framework. It assigns productions to specific stages in specific months, creating a visual and computational map of campus occupancy.

### 5.1 The Stage Schedule Grid

The primary scheduling view is a **Gantt-style grid** with:
- **Rows** = Stages (S01 through S23)
- **Columns** = Months (Jan, Feb, Mar, ... Dec for each year)
- **Cell values** = Production ID occupying that stage in that month (or blank if vacant)

Example (simplified):

```
           Jan    Feb    Mar    Apr    May    Jun    Jul    Aug    Sep
S01        P001   P001   P001   P001   P001   P001   P001   P001
S02        P001   P001   P001   P001   P001   P001   P001   P001
S03                             P002   P002   P002   P002   P002   P002
S04
S05        P003   P003   P003   P003   P003   P003   P003
...
```

Each cell can also include the **phase code** to distinguish prep from shoot from strike:

```
           Jan      Feb      Mar      Apr      May      Jun
S01        P001-PR  P001-PR  P001-PR  P001-SH  P001-SH  P001-SH
```

Phase codes:
- `PR` = Pre-production / Prep
- `SH` = Shoot
- `HL` = Hold / Hiatus
- `ST` = Strike / Wrap

### 5.2 Scheduling Rules

When assigning productions to stages, follow these rules:

1. **No double-booking**: A stage can only be assigned to one production in any given month
2. **Contiguous stages preferred**: Productions using multiple stages should be assigned adjacent stages when possible (for operational efficiency)
3. **Turnover gap**: Allow at least 2 weeks (round up to 1 month in monthly granularity) between one production's strike and the next production's prep on the same stage
4. **Phase 2 availability**: Phase 2 stages can only be assigned starting from their online date
5. **Stage sizing**: Match production needs to stage size — a large feature benefits from 18,000 SF stages, while an unscripted show works fine on 15,000 SF

### 5.3 Utilization Calculation

**Stage Utilization** is the key performance metric:

```
                    Total Occupied Stage-Months
Utilization % = ─────────────────────────────────
                   Total Available Stage-Months
```

Where:
- **Occupied Stage-Month** = A stage assigned to any production in a given month (regardless of phase — prep, shoot, hold, or strike all count as occupied)
- **Available Stage-Month** = A stage that exists and is operational in a given month

Example for Phase 1 in Year 1:
- Available = 12 stages × 12 months = 144 stage-months
- If 111 of those stage-months are occupied: Utilization = 111/144 = **77.1%**

For Phase 2 (if online July of Year 1):
- Available = 11 stages × 6 months = 66 stage-months
- Ramp-up utilization will be lower initially (30-50%)

**Target utilization of ~77%** leaves room for turnover gaps, seasonal softness, and unforeseen vacancies. Utilization above 85% is exceptional; below 65% signals underperformance.

### 5.4 Handling Multi-Stage Productions

Features and large episodic series often need multiple stages. In the schedule grid, they appear as the same Production ID across multiple rows:

```
           Apr      May      Jun      Jul
S01        P001-SH  P001-SH  P001-SH  P001-SH    ← Main unit stage
S02        P001-SH  P001-SH  P001-SH  P001-SH    ← Standing sets
S03        P001-SH  P001-SH  P001-SH  P001-SH    ← Swing stage
S04        P001-PR  P001-SH  P001-SH  P001-ST    ← Pre-lit / overflow
```

Note that different stages in the same production may be in different phases. A "swing stage" might be in prep (building next set) while the main stage is shooting.

---

## 6. Revenue Model — Three Streams

### 6.1 Stream 1: Stage & Space Rentals

This is the largest revenue stream. It's driven directly by the stage schedule.

#### Stage Rental Revenue

```
Monthly Stage Revenue = Stage SF × Monthly Rate per SF × Occupancy Factor
```

| Variable | Definition | Typical Value |
|----------|-----------|---------------|
| Stage SF | Square footage of the stage | 15,000-18,000 |
| Monthly Rate/SF | Rental rate | ~$11.67/SF/month ($140/SF/year) |
| Occupancy Factor | 1.0 if occupied, 0 if vacant, 0.5-0.75 if hold/hiatus | Varies |

**Hiatus discount:** When a production is on hold/hiatus, the stage is still reserved (unavailable to others) but typically charged at 50-75% of the active rate. This is negotiated per deal.

**Annual escalation:** Rates typically increase 3% per year.

#### Office Rental Revenue

```
Monthly Office Revenue = Office SF Allocated × Monthly Rate per SF
```

| Variable | Typical Value |
|----------|---------------|
| Monthly Rate/SF | ~$6.67/SF/month ($80/SF/year) |

Office space is occupied for a longer period than stages — it spans pre-production through post-production.

#### Mill Rental Revenue

```
Monthly Mill Revenue = Mill SF Allocated × Monthly Rate per SF
```

| Variable | Typical Value |
|----------|---------------|
| Monthly Rate/SF | ~$4.00/SF/month ($48/SF/year) |

Mill space is occupied during prep and shoot only.

#### Total Space Revenue Calculation

For each production in each month:

```
Space Revenue = (Stage Rev × phase factor) + Office Rev + Mill Rev
```

Then sum across all productions for campus-level monthly revenue.

**See:** `templates/07_stage_schedule.csv` for the schedule, `templates/11_monthly_summary.csv` for the roll-up.

### 6.2 Stream 2: Grip & Electric (G&E / SLG)

G&E revenue comes from renting lighting and grip equipment to productions. This is a high-margin business when equipment is owned, but involves subrental costs when specialty equipment must be rented from third parties.

#### How G&E Revenue Works

Productions need lighting and grip equipment throughout their lifecycle, but the volume varies dramatically by phase:

| Phase | G&E Activity | Revenue as % of Peak |
|-------|-------------|---------------------|
| Prep | Equipment ordered, some early rigging | 10-15% |
| Shoot | Full lighting/grip package deployed | 100% |
| Hold | Equipment stored on stage | 5-10% |
| Strike | Equipment de-rigged, returned | 20-30% |

#### G&E Revenue by Production Type

| Production Type | G&E Revenue per Shoot Week | Notes |
|----------------|---------------------------|-------|
| Feature (Tent-pole) | $150,000-$200,000 | Large packages, specialty equipment |
| Feature (Large) | $120,000-$165,000 | Significant lighting needs |
| Feature (Medium) | $80,000-$130,000 | Standard packages |
| 1-Hr Episodic (Premium) | $130,000-$165,000 | High-end streaming/cable |
| 1-Hr Episodic (Network) | $90,000-$120,000 | Standard network |
| Half-Hour | $50,000-$80,000 | Smaller packages, standing sets |
| Limited Series | $100,000-$145,000 | Similar to 1-hr episodic |
| Unscripted | $25,000-$50,000 | Minimal grip, basic lighting |

#### G&E Revenue Calculation

```
Monthly G&E Revenue = (Shoot Weeks in Month × Rev per Shoot Week × Phase Factor)
                      - Subrental Costs
```

**Shoot weeks per month:** Approximately 4.33 weeks per month. If the production is actively shooting the full month, use 4.33. Partial months should be prorated.

**Phase factor:** Applies the percentage from the table above (100% during shoot, 10% during prep, etc.).

**Subrental costs:** Typically 20-25% of G&E revenue is equipment that must be subrented from third-party vendors. The remainder is owned inventory, which has much higher margins.

#### G&E Margin Structure

```
G&E Gross Revenue                $120,000/week
Less: Equipment Subrentals (22%)  ($26,400/week)   ← third-party equipment costs
Less: G&E Labor                   ($15,000/week)   ← SLG crew on campus
Net G&E Contribution              $78,600/week
Margin:                           65.5%
```

**See:** `templates/08_ge_revenue.csv`

### 6.3 Stream 3: Ancillary Services

Ancillary services are the "everything else" that productions need. These are often overlooked but can represent 10-15% of total revenue.

#### Ancillary Service Catalog

| Service | Unit | Typical Rate | When Used |
|---------|------|-------------|-----------|
| Golf cart rental | Per cart/month | $500-$800 | All phases |
| Expendables (tape, gels, hardware) | Per production/month | $2,000-$8,000 | Prep + Shoot |
| Portable HVAC | Per stage/month | $3,000-$6,000 | Shoot (climate control on stage) |
| Supplemental power/generators | Per stage/month | $2,000-$5,000 | Shoot |
| Utility consumption (power, water) | Per stage/month | $4,000-$8,000 | All phases (peaks during shoot) |
| Food/craft services catering | Per production/month | $5,000-$15,000 | Shoot |
| Heavy equipment (cranes, forklifts) | Per day | $500-$2,000 | Prep + Strike |
| Parking/basecamp | Per production/month | $3,000-$8,000 | All phases |
| Trash/dumpster service | Per production/month | $1,000-$3,000 | All phases |
| Internet/telecom/fiber | Per production/month | $2,000-$5,000 | All phases |

#### Ancillary Revenue Estimation Methods

**Method 1: Bottom-Up (detailed)**
Estimate specific services consumed by each production per month. This is most accurate but labor-intensive.

**Method 2: Percentage of G&E (quick estimate)**
Ancillary revenue typically runs 15-25% of G&E revenue during shoot, lower in other phases.

**Method 3: Per-Production Monthly Estimate**
Use a flat ancillary revenue per production per month by type:

| Production Type | Ancillary Rev/Month (Shoot) | Ancillary Rev/Month (Other Phases) |
|----------------|----------------------------|-----------------------------------|
| Feature (Large) | $35,000-$50,000 | $10,000-$15,000 |
| 1-Hr Episodic | $25,000-$40,000 | $8,000-$12,000 |
| Half-Hour | $15,000-$25,000 | $5,000-$8,000 |
| Unscripted | $10,000-$20,000 | $3,000-$5,000 |

#### Transportation (Transpo) Revenue

Transportation equipment rentals (production vehicles, stakebeds, cargo vans, etc.) are sometimes categorized under ancillary, sometimes tracked separately. In this framework, Transpo is included in ancillary but tracked as its own line.

Transpo revenue is approximately 14-18% of G&E revenue and follows similar phase patterns.

**See:** `templates/09_ancillary_services.csv` and `templates/10_ancillary_revenue.csv`

---

## 7. Cost Structure

Revenue projections are only useful in the context of costs. The campus operates with several cost categories:

### 7.1 Labor

| Role Category | Headcount | Annual Cost (incl. benefits) | Notes |
|---------------|-----------|------------------------------|-------|
| Stage/Office Reps | 4 | ~$524K | Client-facing stage operations |
| SLG/G&E Crew | 16 | ~$1,762K | Equipment deployment, rigging |
| Transportation | 3 | ~$371K | Vehicle fleet management |
| **Total** | **23** | **~$2,657K** | |

Labor is relatively fixed — it doesn't scale linearly with production count. The crew can serve the full campus up to ~80% utilization. Beyond that, supplemental labor may be needed.

### 7.2 Equipment Costs

- **Owned equipment depreciation/replacement:** Budget for replacing aging inventory
- **Equipment subrentals:** ~22% of G&E gross revenue (variable cost)
- **Transportation subrentals:** ~50% of transpo gross revenue (variable cost)

### 7.3 Facility Costs (FMA)

The Facilities Management Agreement covers base campus operations regardless of production activity:
- Site management, maintenance, and engineering
- Janitorial services
- Fire safety
- Site security
- Materials and supplies
- Total FMA: ~$7.1M/year (escalating 3% annually)

### 7.4 Rebate/Other

Equipment rebates from vendors (~$6.8M/year) and other production-related costs.

### 7.5 Cost Summary

| Cost Category | Annual Amount | Fixed/Variable |
|---------------|--------------|----------------|
| Labor | $2.7M | Mostly fixed |
| Equipment subrentals | ~$5.8M | Variable (% of G&E revenue) |
| FMA / Facility costs | $7.1M | Fixed |
| Rebate/Other | $5.1M | Semi-variable |
| **Total** | **~$20.7M** | |

---

## 8. Financial Roll-Up

### 8.1 Monthly Roll-Up

Each month, aggregate across all productions:

```
Monthly Revenue:
  Stage Rental    = SUM of (stage SF × rate × occupancy factor) for all occupied stages
  Office Rental   = SUM of (office SF × rate) for all productions with active offices
  Mill Rental     = SUM of (mill SF × rate) for all productions with active mills
  G&E Revenue     = SUM of (shoot weeks × rate × phase factor) for all productions
  Ancillary Rev   = SUM of ancillary services per production
  ─────────────────────────────────
  Total Revenue   = Stage + Office + Mill + G&E + Ancillary

Monthly Costs:
  Labor           = Fixed monthly allocation (÷12 of annual)
  Subrentals      = Equipment subrentals (% of G&E) + Transpo subrentals
  FMA             = Fixed monthly allocation (÷12 of annual)
  Other           = Rebates, misc.
  ─────────────────────────────────
  Total Costs     = Labor + Subrentals + FMA + Other

Monthly OCF       = Total Revenue - Total Costs
```

### 8.2 Quarterly and Annual Roll-Up

Sum monthly figures. Annual figures should match the existing 15-year projection format.

### 8.3 Annual Escalation

All rates escalate annually. The existing model uses 3% for most line items and 5% for equipment costs:

```
Year N Rate = Year 1 Rate × (1 + escalation%)^(N-1)
```

| Item | Annual Escalation |
|------|-------------------|
| Stage/Office/Mill rental rates | 3% |
| G&E revenue per shoot week | 3% |
| Ancillary rates | 3% |
| Labor costs | 3% |
| Equipment costs | 5% |
| FMA costs | 3% |

### 8.4 Phase 2 Ramp-Up

When Phase 2 comes online, available stage-months increase but utilization will ramp gradually:

```
Year of Phase 2 Launch:
  Available Stage-Months = (12 stages × 12 months) + (11 stages × months remaining)
  Occupied Stage-Months = Phase 1 occupied + Phase 2 ramp occupied

Expect Phase 2 utilization ramp:
  Launch year: 20-35% utilization
  Year 2: 45-60% utilization
  Year 3+: 65-80% utilization (mature)
```

### 8.5 Key Metrics Dashboard

Track these metrics monthly and annually:

| Metric | Formula | Target |
|--------|---------|--------|
| Stage Utilization | Occupied stage-months / Available stage-months | 75-80% |
| Revenue per Available Stage-Month | Total revenue / Available stage-months | Track trend |
| Revenue per Occupied Stage-Month | Total revenue / Occupied stage-months | Track trend |
| G&E Attach Rate | G&E revenue / Stage rental revenue | 45-55% |
| Ancillary Attach Rate | Ancillary revenue / Stage rental revenue | 10-15% |
| Gross OCF Margin | OCF / Total Revenue | 65-75% |

---

## 9. Scenario Planning & Sensitivity

### 9.1 Production Pipeline Scenarios

Create three versions of the production pipeline:

| Scenario | Description | Production Count | Utilization |
|----------|-------------|-----------------|-------------|
| **Base** | Confirmed + high-probability productions | 6-8 | 72-78% |
| **Upside** | Base + possible/prospective productions | 9-12 | 80-88% |
| **Downside** | Only confirmed productions, some delays | 4-6 | 55-65% |

In Excel, use separate tabs for each scenario's `05_production_pipeline.csv` and `07_stage_schedule.csv`. The rest of the framework stays the same — just different inputs.

### 9.2 Sensitivity Variables

Test how changes in key variables affect revenue:

| Variable | Base | -10% | +10% | Revenue Impact |
|----------|------|------|------|---------------|
| Stage utilization | 77% | 69% | 85% | High — directly proportional to stage revenue |
| G&E rev/shoot week | $120K | $108K | $132K | High — flows to largest variable revenue stream |
| Stage rate/SF | $140/yr | $126/yr | $154/yr | High — affects all stage revenue |
| Ancillary attach rate | 12% | 10.8% | 13.2% | Moderate — smaller revenue base |
| Hiatus as % of total months | 5% | 4.5% | 5.5% | Low — affects a small portion of stage-months |

### 9.3 Seasonal Patterns

Production activity follows seasonal patterns driven by pilot season, holiday breaks, and weather:

| Period | Activity Level | Notes |
|--------|---------------|-------|
| Jan-Feb | Moderate | Post-holiday ramp-up, some pilots starting |
| Mar-May | High | Peak production season, pilots, features |
| Jun-Aug | High | Summer shooting, features, episodic |
| Sep-Oct | High | Fall episodic in full production |
| Nov-Dec | Low-Moderate | Holiday hiatuses, some productions wrap |

Account for seasonal variation when projecting monthly revenue. A flat monthly average will overstate Nov-Dec and understate Mar-Oct.

---

## 10. Excel Implementation Guide

### 10.1 Recommended Tab Structure

Build each CSV template as a separate tab in your Excel workbook:

| Tab Name | Source CSV | Purpose |
|----------|-----------|---------|
| **Stage Inventory** | `01_stage_inventory.csv` | Reference data — rarely changes |
| **Office Inventory** | `02_office_inventory.csv` | Reference data |
| **Mill Inventory** | `03_mill_inventory.csv` | Reference data |
| **Production Types** | `04_production_types.csv` | Templates — update as you refine assumptions |
| **Production Pipeline** | `05_production_pipeline.csv` | Active input — update as deals close/change |
| **Production Phases** | `06_production_phases.csv` | Derived from pipeline + type templates |
| **Stage Schedule** | `07_stage_schedule.csv` | Core scheduling view — manual assignment |
| **G&E Revenue** | `08_ge_revenue.csv` | Calculated from schedule + type profiles |
| **Ancillary Services** | `09_ancillary_services.csv` | Rate card — reference data |
| **Ancillary Revenue** | `10_ancillary_revenue.csv` | Calculated from schedule + service rates |
| **Monthly Summary** | `11_monthly_summary.csv` | Roll-up — all formulas, no manual input |
| **Annual Projection** | `12_annual_projection.csv` | Multi-year view with escalation |

### 10.2 Key Excel Formulas

**Utilization (Monthly Summary tab):**
```
= COUNTA(stage_schedule_range_for_month) / COUNTIF(stage_inventory!status, "Active")
```

**Stage Revenue (Monthly Summary tab):**
```
= SUMPRODUCT(
    (stage_schedule <> "") * 1,
    stage_SF_lookup,
    monthly_rate_per_SF
  )
```

**G&E Revenue (G&E tab):**
For a production in a given month:
```
= IF(phase = "SH",
     shoot_weeks * ge_rev_per_week,
     IF(phase = "PR",
        shoot_weeks * ge_rev_per_week * 0.10,
        IF(phase = "ST",
           shoot_weeks * ge_rev_per_week * 0.25,
           shoot_weeks * ge_rev_per_week * 0.05)))
```

**VLOOKUP for Production Type Defaults:**
When adding a new production, pull defaults from the Production Types tab:
```
= VLOOKUP(production_type, production_types_table, column_index, FALSE)
```

**Annual Escalation:**
```
Year_N_Revenue = Year_1_Revenue * (1 + escalation_rate) ^ (N - 1)
```

### 10.3 Conditional Formatting

Use conditional formatting on the Stage Schedule tab to visually distinguish:
- **Blue** = Prep (PR)
- **Green** = Shoot (SH)
- **Yellow** = Hold/Hiatus (HL)
- **Red** = Strike (ST)
- **White/blank** = Vacant

This creates an at-a-glance Gantt chart showing campus activity.

### 10.4 Data Validation

Use Excel data validation on key input cells:
- Production Type: Dropdown list from Production Types tab
- Phase codes: Dropdown limited to PR, SH, HL, ST
- Stage IDs: Dropdown from Stage Inventory tab
- Production IDs: Must match Production Pipeline tab

---

## 11. Appendix: CSV Template Reference

The `templates/` folder contains 12 CSV files that serve as the data structure for the framework. Each CSV can be imported as an Excel tab.

### File Listing

| # | File | Key Columns |
|---|------|-------------|
| 01 | `01_stage_inventory.csv` | stage_id, name, phase, sf, rate_sf_year, rate_sf_month, status |
| 02 | `02_office_inventory.csv` | office_id, name, sf, rate_sf_year, rate_sf_month |
| 03 | `03_mill_inventory.csv` | mill_id, name, sf, rate_sf_year, rate_sf_month |
| 04 | `04_production_types.csv` | type_code, type_name, typical_stages, prep_months, shoot_months, strike_months, ge_rev_per_shoot_week, office_sf, mill_sf |
| 05 | `05_production_pipeline.csv` | production_id, name, type_code, client, episodes, budget_tier, start_month, end_month, stages_assigned, status |
| 06 | `06_production_phases.csv` | production_id, phase, start_month, end_month, stages_needed, office_sf, mill_sf |
| 07 | `07_stage_schedule.csv` | stage_id rows × month columns, cells contain production_id-phase_code |
| 08 | `08_ge_revenue.csv` | production_id, month, phase, shoot_weeks, ge_rev_per_week, ge_gross_revenue, subrental_cost, ge_net_revenue |
| 09 | `09_ancillary_services.csv` | service_name, unit, rate, typical_consumption_by_type |
| 10 | `10_ancillary_revenue.csv` | production_id, month, service, quantity, unit_rate, revenue |
| 11 | `11_monthly_summary.csv` | month, stage_revenue, office_revenue, mill_revenue, ge_revenue, ancillary_revenue, total_revenue, utilization_pct |
| 12 | `12_annual_projection.csv` | year, total revenue by stream, costs, OCF, escalation applied |

### Sample Data

All CSVs are populated with 8 sample productions over a 12-month window (Year 1) demonstrating how the framework works end-to-end. The sample productions are:

| ID | Name | Type | Stages | On-Campus Months |
|----|------|------|--------|-----------------|
| P001 | Midnight Crossing | Feature (Large) | S01-S04 | Jan-Aug |
| P002 | The Nightwatch | 1-Hr Episodic (18 ep) | S05-S07 | Jan-Nov |
| P003 | City Beat | 1-Hr Episodic (13 ep) | S08-S09 | Feb-Oct |
| P004 | Family Rules | Half-Hour (13 ep) | S10 | Jan-Jul |
| P005 | Untold Stories | Unscripted (10 ep) | S11 | Mar-Aug |
| P006 | Steel Horizon | Feature (Medium) | S01-S03 | Sep-Dec+ |
| P007 | Harbor Lights | Limited Series (8 ep) | S12, S13 | Jul-Dec |
| P008 | Game Night | Unscripted (20 ep) | S14 | Jul-Dec |

These sample productions yield ~77% utilization on Phase 1 and demonstrate Phase 2 ramp-up.
