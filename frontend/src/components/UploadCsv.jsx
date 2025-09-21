import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { apiUploadCsv, apiSearchCourses, setCachedCourses } from "../services/api";
import { setCourses } from "../store/actions";
export default function UploadCsv() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const token = useSelector((state) => state.token);
  const dispatch = useDispatch();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file) return alert("Please select a file");

    try {
      const res = await apiUploadCsv(file, token);
      setMessage(`${res.message}, Count: ${res.count}`);


      const courseRes = await apiSearchCourses({ size: 50 });
      dispatch(setCourses(courseRes.results));
      setCachedCourses("courses_home", courseRes.results);

    } catch (err) {
      setMessage(" Upload failed: " + err.message);
    }
  }

  return (
    <div className="bg-white py-6 px-16 rounded-lg shadow-md max-w-md mx-auto space-y-4">
      <h2 className="text-2xl font-bold text-center mb-4">Upload Courses CSV</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-md transition"
        >
          Upload
        </button>
      </form>

      {message && <p className="text-green-500 text-center">{message}</p>}
    </div>

  );
}
