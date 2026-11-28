# StockSense AI - Retail Decision Intelligence

Browser-only retail decision support. No backend, account, external AI or paid API is required.

## Start

Requires Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Open the local URL Vite prints. Use npm run build and npm run preview to build and preview. Default CSVs come from data/. Replacements are processed locally and persist for the browser session.

## Methodology and assumptions

Forecasts begin after the latest sales observation for each product. Candidates are a linearly weighted moving average over 28 observations, the average of up to eight matching weekdays, and ridge-regularized regression with weekend, holiday, promotion and event flags. The lowest MAE candidate is chosen through chronological one-step validation over up to 21 observations. Regression uses only past observations for each validation step. Products with fewer than 21 observations use daily averages of other products in the category when available. Historical residual standard deviation provides heuristic uncertainty bounds. Anomalies exceed two historical standard deviations.

Scenarios scale forecasts for unexpected surges and apply festival and promotion uplifts on flagged dates. Missing calendar dates assume no event or promotion; weekend is derived from the date. The order target is lead-time demand plus seven days of demand and residual-based safety stock, constrained by shelf life where provided. Stock-out and shortage are simulated over the planning window. Urgency weights shortage and lead-time exposure by selling price. Orders are allocated by urgency without exceeding budget. Before- and after-order shortage and closing inventory use the same daily simulation as the digital twin. A funded order arrives at the start of the adjusted lead-time day; shortages before arrival remain unmet.

ABC groups rank cumulative sales value at 80% and 95%; XYZ uses daily demand coefficient of variation thresholds 0.25 and 0.5. Historical sales may understate actual demand during stock-outs.

The historical replay uses the last 42 sales observations after at least 21 earlier observations. Policies start from the same current-stock proxy, use identical demand and lead times, and ignore actual receipts. The fixed policy orders to twice reorder level; moving average uses a seven-day review target; the intelligent replay uses weekly seasonality, safety stock and shelf-life protection, using only prior observations. It assumes unlimited purchasing budget, the latest selling price and annual holding cost of 20% of unit cost. Stock-out days are product-days; excess means closing inventory above predicted demand for lead time plus 14 days. Aggregate inventory sums product averages, MAE and RMSE pool product-days, and WAPE pools demand. These are simulated outcomes, not realized savings.

## Coverage

- Demand, replenishment, stock-out, excess, alerts and urgency for inventory products.
- Weekend, events, promotions, anomaly detection, chronological validation and residual intervals.
- Lead time, safety stock, coverage, stock-out dates, shelf-life cap and estimated before/after risk.
- Digital twin, budget allocation, purchase order CSV export and natural-language explanations.
- Historical policy replay with forecast, service, stock and financial metrics per product and aggregate.
- ABC-XYZ segmentation, data previews, schema checks, upload errors and missing-cell counts.

Data Hub lists required columns. Inventory products without sales are flagged; category fallback requires a category from sales. All results are estimates with the limitations above.

