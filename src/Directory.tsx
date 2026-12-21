import DataTable from "./DataTable";
const first = [
  "Asha",
  "Liam",
  "Maya",
  "Noah",
  "Aarav",
  "Isha",
  "Eli",
  "Sana",
  "Theo",
  "Nina",
];
const last = [
  "Chen",
  "Rao",
  "Shah",
  "Lee",
  "Khan",
  "Scott",
  "Nair",
  "Singh",
  "Roy",
  "Park",
  "Jones",
];
const rows = Array.from({ length: 640 }, (_, i) => ({
  id: i + 1,
  name: first[i % 10] + " " + last[Math.floor(i / 10) % 11],
  department: [
    "Design",
    "Operations",
    "Product",
    "Sales",
    "Engineering",
    "Support",
    "Marketing",
  ][i % 7],
  city: ["Mumbai", "Delhi", "Kochi", "Pune", "Chennai", "Bengaluru"][i % 6],
  projects: ((17 * i) % 31) + 1,
}));
export default function Directory() {
  return (
    <DataTable
      rows={rows}
      rowKey={(r) => r.id}
      columns={[
        { title: "ID", value: (r) => r.id },
        { title: "Name", value: (r) => r.name },
        { title: "Department", value: (r) => r.department, filter: true },
        { title: "City", value: (r) => r.city },
        { title: "Projects", value: (r) => r.projects },
      ]}
    />
  );
}
