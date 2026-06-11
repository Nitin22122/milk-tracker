function Dashboard() {
  const records =
    JSON.parse(localStorage.getItem("milkRecords")) || [];

  const totalMilk = records.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const avgMilk =
    records.length > 0
      ? (totalMilk / records.length).toFixed(2)
      : 0;

  const absentDays = records.filter(
    (item) => item.status === "Absent"
  ).length;

  const highestMilk =
    records.length > 0
      ? Math.max(...records.map((r) => r.quantity))
      : 0;

  return (
    <div className="grid md:grid-cols-4 gap-4">
      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="text-gray-500 text-sm">
          Total Milk
        </h3>
        <p className="text-3xl font-bold">
          {totalMilk} L
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="text-gray-500 text-sm">
          Days Recorded
        </h3>
        <p className="text-3xl font-bold">
          {records.length}
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="text-gray-500 text-sm">
          Average
        </h3>
        <p className="text-3xl font-bold">
          {avgMilk} L
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="text-gray-500 text-sm">
          Absent Days
        </h3>
        <p className="text-3xl font-bold text-red-500">
          {absentDays}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;