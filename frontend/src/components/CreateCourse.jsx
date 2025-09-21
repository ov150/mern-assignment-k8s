import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { apiCreateCourse, apiSearchCourses, setCachedCourses } from "../services/api";
import { setCourses } from "../store/actions";

export default function CreateCourse() {
  const [course, setCourse] = useState({
    course_id: "",
    title: "",
    description: "",
    category: "",
    instructor: "",
    duration: "",
  });
  const [message, setMessage] = useState("");
  const token = useSelector((state) => state.token);
  const dispatch = useDispatch();

  function handleChange(e) {
    setCourse({ ...course, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await apiCreateCourse(course, token);
      setMessage(`Course created: ${res.title}`);
      setCourse({
        course_id: "",
        title: "",
        description: "",
        category: "",
        instructor: "",
        duration: "",
      });

      const courseRes = await apiSearchCourses({ size: 50 });
      dispatch(setCourses(courseRes.results));
      setCachedCourses("courses_home", courseRes.results);

    } catch (err) {
      setMessage("Failed: " + err.message);
    }
  }

  return (

    <form onSubmit={handleSubmit} className="container bg-white p-8 rounded-lg shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-center mb-4">Create Course</h2>

      <input
        name="course_id"
        placeholder="Course ID"
        value={course.course_id}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <input
        name="title"
        placeholder="Title"
        value={course.title}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={course.description}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <input
        name="category"
        placeholder="Category"
        value={course.category}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <input
        name="instructor"
        placeholder="Instructor"
        value={course.instructor}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <input
        name="duration"
        placeholder="Duration"
        value={course.duration}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <button
        type="submit"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-md transition"
      >
        Save
      </button>

      {message && <p className="text-green-500 text-center">{message}</p>}
    </form>

  );
}
