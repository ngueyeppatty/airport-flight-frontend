const styles = {
  Active: "bg-green-50 text-green-700 dot-green-500",
  Inactive: "bg-red-50 text-red-600 dot-red-500",
  Available: "bg-green-50 text-green-700 dot-green-500",
  "In Service": "bg-blue-50 text-blue-700 dot-blue-500",
  Maintenance: "bg-orange-50 text-orange-600 dot-orange-500",
  "On Time": "bg-green-50 text-green-700 dot-green-500",
  Delayed: "bg-amber-50 text-amber-700 dot-amber-500",
  Scheduled: "bg-blue-50 text-blue-700 dot-blue-500",
  Boarding: "bg-purple-50 text-purple-700 dot-purple-500",
  Cancelled: "bg-red-50 text-red-600 dot-red-500",
};

const dots = {
  Active: "bg-green-500", Inactive: "bg-red-500", Available: "bg-green-500",
  "In Service": "bg-blue-500", Maintenance: "bg-orange-500", "On Time": "bg-green-500",
  Delayed: "bg-amber-500", Scheduled: "bg-blue-500", Boarding: "bg-purple-500", Cancelled: "bg-red-500",
};

export default function StatusBadge({ status }) {
  const cls = (styles[status] || "bg-slate-100 text-slate-600").split(" ").filter((c) => !c.startsWith("dot-")).join(" ");
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${cls}`}>
      <span className={`h-2 w-2 rounded-full ${dots[status] || "bg-slate-400"}`} />
      {status}
    </span>
  );
}