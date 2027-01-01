export const VERSION = "__VERSION__";
export const tag = "home-maintenance-card";
export const fields = [
  ["language", "language", "language"],
  ["animations", "animations", "boolean"],
  ["items", "equipment_list", "object"],
  ["reference", "part_reference"],
  ["cost", "cost_per_service", "number", 0],
  ["budget", "annual_budget", "number", 0],
  ["journal", "log_id"],

  ["last", "last_service_date", "input_datetime"],
  [
    "interval",
    "interval_days_or_units",
    "number",
    0.1,
  ],
  ["usage", "optional_cumulative_meter", "any"],
  ["baseline", "last_meter_reading", "input_number"],
];
export const defaults = { interval: 90 };
