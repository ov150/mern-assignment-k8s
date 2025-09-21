import React from "react";
import { useSelector } from "react-redux";

export default function CourseList() {
  const courses = useSelector((state) => state.courses);

  if (!courses || courses.length === 0) {
    return <p>No courses available</p>;
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {courses.map((c) => (
        <div key={c.course_id} className="bg-white p-4 rounded shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2">{c.title}</h3>
          <p className="text-gray-700 mb-2">{c.description}</p>
          <small className="text-gray-500">
            Category: {c.category} | Instructor: {c.instructor} | Duration: {c.duration}
          </small>
        </div>
      ))}
    </div>

  );
}
