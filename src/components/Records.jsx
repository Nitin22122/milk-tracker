function Records() {
  const records =
    JSON.parse(localStorage.getItem("milkRecords")) || [];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">
        Records
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-200">
            <th className="p-3 text-left">Date</th>
            <th className="p-3 text-left">Milk</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {records.map((item, index) => (
            <tr
              key={index}
              className="border-b"
            >
              <td className="p-3">
                {item.date}
              </td>

              <td className="p-3">
                {item.quantity} L
              </td>

              <td className="p-3">
                {item.status === "Absent" ? (
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full">
                    Absent
                  </span>
                ) : (
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full">
                    Present
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Records;