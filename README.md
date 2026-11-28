# StockSense AI

### Predict demand. Prevent shortages. Optimize every order.

**TCS Technology Day Hackathon \| Retail Smart Stock & Replenishment Advisor**

## Overview

StockSense AI is a browser-based retail decision-support platform that transforms historical sales, inventory and calendar data into demand forecasts, actionable replenishment recommendations and inventory risk insights. It helps store managers prepare for demand surges, avoid unnecessary inventory and allocate purchasing budgets effectively.

## Problem statement

Retailers must balance product availability against inventory holding costs and wastage. Fixed reorder thresholds may fail to capture changing demand, promotions, festivals and supplier delays. StockSense AI addresses this challenge by connecting demand prediction with inventory decisions and historical evaluation.

## Key capabilities

-   Product-level demand forecasting using historical sales and calendar information.
-   Stock-out and excess inventory assessment, prioritized replenishment and actionable recommendations.
-   Budget-aware purchasing allocation and purchase-order CSV export.
-   **Retail Digital Twin:** interactive scenario controls to explore demand changes and supplier delays.
-   **Historical Impact Lab:** simulated historical replay to evaluate replenishment decisions.
-   CSV upload and support for the supplied synthetic datasets.
-   Browser-side computation without a backend, authentication or paid AI APIs.

## Architecture

``` mermaid
flowchart TD
    A[Sales CSV] --> D[Data ingestion and validation]
    B[Inventory CSV] --> D
    C[Calendar CSV] --> D
    D --> E[Demand forecasting engine]
    D --> F[Inventory decision engine]
    E --> F
    F --> G[Replenishment and budget allocation]
    E --> H[Scenario simulation]
    F --> H
    D --> I[Historical replay]
    E --> I
    F --> I
    G --> J[Interactive dashboard and CSV export]
    H --> J
    I --> J
```

All application intelligence is intended to execute within the browser. The Vite development server serves the frontend assets; it is not an application backend.

## Getting started

Prerequisites: Node.js and npm compatible with the project's package.json.

From the project root, run:

``` bash
npm install
npm run dev
```

Open the URL printed in the terminal (typically http://127.0.0.1:5173/).

To create a production build:

``` bash
npm run build
```

## Datasets

  ----------------------------------------------------------------------------------------------------------
  File                                Purpose
  ----------------------------------- ----------------------------------------------------------------------
  sales.csv                           Historical product sales, quantities, prices and promotions

  inventory.csv                       Stock levels, reorder thresholds and available purchasing attributes

  calendar.csv                        Weekends, holidays, promotions and other demand-related events
  ----------------------------------------------------------------------------------------------------------

The supplied data is synthetic, as permitted by the problem statement. The reported engine check covers 12 products. Replacement CSV files must follow the schema expected by the application.

## Decision methodology

The following describes the conceptual decision framework; exact model selection, risk formulas and parameters should be checked against the final source code.

1.  Integrate sales, inventory and calendar information by product and date.
2.  Estimate future product demand using historical patterns and relevant events.
3.  Assess inventory coverage and shortage or excess-stock exposure.
4.  Determine replenishment needs using expected demand, available inventory and appropriate buffers.
5.  Allocate purchasing funds within the specified budget.
6.  Explore alternative scenarios and evaluate decisions using historical replay.

A standard replenishment target is:

`Order quantity = max(0, forecast coverage demand + safety stock - inventory position)`

Coverage demand should account for the applicable lead time and review period. Inventory position should include confirmed incoming stock and outstanding commitments where such information is available.

## Innovation and business value

  ---------------------------------------------------------------------------------------------------
  Capability                          Business value
  ----------------------------------- ---------------------------------------------------------------
  Retail Digital Twin                 Explore disruptions before committing to purchases

  Budget allocation                   Prioritize replenishment within financial constraints

  Historical replay                   Assess potential benefits using simulated historical outcomes

  Purchase-order export               Convert recommendations into an actionable purchasing list

  Browser-side execution              Reduce infrastructure and integration requirements
  ---------------------------------------------------------------------------------------------------

## Problem-statement coverage

The table maps the eleven requested capabilities to the intended solution. It is a coverage map, not a completed independent acceptance test.

  --------------------------------------------------------------------------------------------------------------------------------
  \#                      Requirement                                  Solution / verification status
  ----------------------- -------------------------------------------- -----------------------------------------------------------
  1                       Predict upcoming product demand              Forecasting engine reported implemented

  2                       Recommend additional stock                   Replenishment engine reported implemented

  3                       Identify stock-out risk                      Inventory risk assessment; verify UI

  4                       Identify excess inventory                    Inventory assessment; verify UI

  5                       Account for events and unusual patterns      Calendar-aware forecasting; verify actual model behavior

  6                       Prioritize urgent replenishment              Replenishment and budget allocation; verify ranking

  7                       Show risks associated with recommendations   Risk assessment; delivery-timing limitation noted below

  8                       Alert staff to potential shortages           Verify alert behavior in final UI

  9                       Explain predictions and recommendations      Verify numerical explanations in final UI

  10                      Compare against historical outcomes          Historical replay reported implemented

  11                      Test all relevant products                   Engine check reported results for all 12 default products
  --------------------------------------------------------------------------------------------------------------------------------

## Validation and limitations

Reported development checks:

-   Production build passed.
-   All three default CSV files were served successfully.
-   Forecasting and historical replay produced results for all 12 products.
-   A test budget was respected by the allocation engine.

These checks were reported by the implementation agent and have not been independently reproduced for this README. Interactive browser verification remains pending.

Historical replay represents simulated outcomes, not actual realized retail savings. Historical sales may underestimate true demand when products are unavailable. Synthetic data does not establish real-world generalization. The reported after-order shortage estimate assumes immediate delivery and may be optimistic; the Digital Twin chart accounts for delivery timing. This discrepancy should be corrected before relying on the risk estimate. No numerical performance improvement is claimed here.

## Live demonstration

1.  Open the dashboard and identify a product requiring attention.
2.  Inspect its demand forecast and replenishment recommendation.
3.  Simulate a demand surge and supplier delay in the Digital Twin.
4.  Reduce the purchasing budget and inspect the allocation.
5.  Review historical replay results across products.
6.  Export the recommended purchase order.

## Future scope

-   Real-world retail data validation and calibrated demand uncertainty.
-   Multi-store inventory transfers and supplier reliability modeling.
-   Batch-level expiry tracking and waste-aware replenishment.
-   Integration with enterprise inventory and purchasing systems.

## Conclusion

StockSense AI connects demand forecasting with practical retail decisions. Its focus is not only predicting what customers may buy, but helping managers determine what to order, when to act and how to use limited purchasing resources effectively.
