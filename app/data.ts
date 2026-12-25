import {
  CalendarDays,
  BedDouble,
  Pill,
  IndianRupee,
  Users,
  Microscope,
  HeartPulse,
  Headset,
  ShieldCheck,
  ListOrdered,
} from "lucide-react";
export const modules = [
  [
    "Appointments",
    CalendarDays,
    "Schedule visits and manage follow-ups.",
    "Visit reference",
    "Doctor",
    "Scheduled|Checked in|Completed|Cancelled",
    "Visit time",
  ],
  [
    "Beds & wards",
    BedDouble,
    "Track occupancy and bed availability.",
    "Bed number",
    "Ward",
    "Available|Occupied|Cleaning|Maintenance",
  ],
  [
    "Pharmacy",
    Pill,
    "Monitor medicine stock and expiry dates.",
    "Medicine",
    "Batch",
    "In stock|Low stock|Depleted",
    "Expiry",
    "Units",
  ],
  [
    "Billing & finance",
    IndianRupee,
    "Manage invoices, payments and expenses.",
    "Invoice ID",
    "Department",
    "Outstanding|Paid|Expense",
    "Date",
    "Amount (₹)",
  ],
  [
    "OPD queue",
    ListOrdered,
    "Organize tokens and patient flow.",
    "Token",
    "Department",
    "Waiting|In consultation|Completed",
  ],
  [
    "Laboratory",
    Microscope,
    "Track test requests and sample progress.",
    "Sample ID",
    "Test",
    "Requested|Collected|Processing|Reviewed",
  ],
  [
    "Equipment",
    HeartPulse,
    "Plan servicing and record breakdowns.",
    "Asset ID",
    "Location",
    "Operational|Service due|Under repair",
    "Service date",
  ],
  [
    "Staff & shifts",
    Users,
    "Coordinate rosters and availability.",
    "Staff ID",
    "Department",
    "Scheduled|On duty|Off duty",
    "Shift start",
  ],
  [
    "Insurance",
    ShieldCheck,
    "Follow claims from filing to settlement.",
    "Claim ID",
    "Insurer",
    "Pending|Submitted|Approved|Declined",
    "Date",
    "Amount (₹)",
  ],
  [
    "IT helpdesk",
    Headset,
    "Assign issues and track resolutions.",
    "Issue",
    "Assigned to",
    "Open|In progress|Resolved",
  ],
] as const;
export type Row = {
  id: string;
  m: number;
  name: string;
  detail: string;
  state: string;
  date: string;
  amount: number;
  updated: number;
};
export function samples() {
  const examples = [
    ["Visit", "Dr Rao", "Dr Devi"],
    ["Bed", "General", "ICU"],
    ["Paracetamol", "B403", "B402"],
    ["INV", "Cardiology", "General"],
    ["OP", "General", "ENT"],
    ["LAB", "CBC", "TSH"],
    ["ECG", "Ward A", "Ward B"],
    ["Staff", "OPD", "ENT"],
    ["Claim", "Provider A", "Provider B"],
    ["Printer offline", "IT desk", "Support"],
  ];
  return modules.flatMap((mod, m) =>
    Array.from({ length: 6 }, (_, i) => {
      const date = new Date();
      date.setHours(10 + i, 0, 0, 0);
      return {
        id: m + "-" + i,
        m,
        name: examples[m][0] + "-" + (101 + i),
        detail: examples[m][1 + (i % 2)],
        state: mod[5].split("|")[i % 3],
        date: mod[6]
          ? new Date(+date - date.getTimezoneOffset() * 60000)
              .toISOString()
              .slice(0, m === 0 || m === 7 ? 16 : 10)
          : "",
        amount: mod[7] ? (m === 2 ? [120, 9, 0][i % 3] : 1250 * (i + 1)) : 0,
        updated: Date.now() - 60000 * i,
      };
    }),
  );
}
