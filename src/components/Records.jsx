function Records() {
  const records =
    JSON.parse(localStorage.getItem("milkRecords")) || [];

  const deleteRecord = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmDelete) return;

    const updatedRecords = [...records];
    updatedRecords.splice(index, 1);

    localStorage.setItem(
      "milkRecords",
      JSON.stringify(updatedRecords)
    );

    window.location.reload();
  };

  const editRecord = (index) => {
    localStorage.setItem("editIndex", index);

    localStorage.setItem(
      "editData",
      JSON.stringify(records[index])
    );

    window.location.reload();
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">
        Records
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-200">
              <th className="p-3 text-left">
                Date
              </th>

              <th className="p-3 text-left">
                Milk
              </th>

              <th className="p-3 text-left">
                Status
              </th>

              <th className="p-3 text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {records.map((item, index) => (
              <tr
                key={index}
                className="border-b hover:bg-slate-50"
              >
                <td className="p-3">
                  {item.date}
                </td>

                <td className="p-3 font-medium">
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

                <td className="p-3">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() =>
                        editRecord(index)
                      }
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteRecord(index)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {records.length === 0 && (
          <p className="text-center text-gray-500 mt-4">
            No records found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Records;