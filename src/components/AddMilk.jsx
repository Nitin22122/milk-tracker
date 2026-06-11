import { useState } from "react";

function AddMilk() {
  const today = new Date().toISOString().split("T")[0];

  const editData = JSON.parse(
    localStorage.getItem("editData")
  );

  const [date, setDate] = useState(
    editData?.date || today
  );

  const [milk, setMilk] = useState(
    editData?.quantity ?? ""
  );

  const saveMilk = () => {
    if (milk === "") return;

    const records =
      JSON.parse(
        localStorage.getItem("milkRecords")
      ) || [];

    const editIndex =
      localStorage.getItem("editIndex");

    const newRecord = {
      date,
      quantity: Number(milk),
      status:
        Number(milk) === 0
          ? "Absent"
          : "Present",
    };

    if (editIndex !== null) {
      records[editIndex] = newRecord;

      localStorage.removeItem("editData");
      localStorage.removeItem("editIndex");
    } else {
      records.push(newRecord);
    }

    localStorage.setItem(
      "milkRecords",
      JSON.stringify(records)
    );

    window.location.reload();
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">
        {editData
          ? "Edit Milk Record"
          : "Add Daily Milk Record"}
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-2 font-medium">
            Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Milk Quantity (L)
          </label>

          <input
            type="number"
            placeholder="Enter milk quantity"
            value={milk}
            onChange={(e) =>
              setMilk(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />
        </div>
      </div>

      <button
        onClick={saveMilk}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
      >
        {editData
          ? "Update Record"
          : "Save Record"}
      </button>
    </div>
  );
}

export default AddMilk;