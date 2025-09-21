import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { logout, setCourses } from "../store/actions";
import {
  apiSearchCourses,
  getCachedCourses,
  setCachedCourses,
} from "../services/api";
import SearchBar from "../components/SearchBar";
import CourseList from "../components/CourseList";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState("");

  useEffect(() => {
    (async () => {
      const cacheKey = "courses_home";
      const cached = getCachedCourses(cacheKey);
      if (cached) {
        dispatch(setCourses(cached));
        setSource("client-cache");
        return;
      }

      setLoading(true);
      try {
        const res = await apiSearchCourses({ size: 50 });
        dispatch(setCourses(res.results));
        setCachedCourses(cacheKey, res.results);
        setSource(res.source || "elasticsearch");
      } catch (err) {
        console.error("fetch courses failed", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [dispatch]);

  async function handleSearch(q) {
    const cacheKey = `search:${q}`;
    const cached = getCachedCourses(cacheKey);
    if (cached) {
      dispatch(setCourses(cached));
      setSource("client-cache");
      return;
    }

    setLoading(true);
    try {
      const res = await apiSearchCourses({ q, size: 50 });
      dispatch(setCourses(res.results));
      setCachedCourses(cacheKey, res.results);
      setSource(res.source || "elasticsearch");
    } catch (err) {
      console.error(err);
      alert("Search failed: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">MERN Courses Dashboard</h1>
      </header>

      <div className="mb-4">
        <SearchBar onSearch={handleSearch} />
        <small className="text-gray-500">
          Results source: {source} {loading && "(loading...)"}
        </small>
      </div>

      <CourseList />
    </div>

  );

}
