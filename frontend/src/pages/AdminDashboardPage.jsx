import React, { useState } from "react";
import { useSelector } from "react-redux";
import CourseList from "../components/CourseList";
import UploadCsv from "../components/UploadCsv";
import CreateCourse from "../components/CreateCourse";
import AdminSidebar from "./AdminSidebar";
import { Navigate, Route, Routes } from "react-router-dom";

export default function AdminDashboardPage() {
  const user = useSelector((state) => state.user);
  const [tab, setTab] = useState("courses"); // "courses" | "upload" | "create"

  if (!user || user.role !== "ADMIN") {
    return <p> Access Denied. Admins only.</p>;
  }

  return (
    // <div>
    //   <AdminSidebar />
    //   <main>
    //     <Routes>
    //       <Route path="/" element={<Navigate to="courses" replace />} />
    //       <Route path="courses" element={<CourseList />} />
    //       <Route path="upload" element={<UploadCsv />} />
    //       <Route path="create" element={<CreateCourse />} />
    //     </Routes>
    //   </main>
    // </div>

    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<Navigate to="courses" replace />} />
          <Route path="courses" element={<CourseList />} />
          <Route path="upload" element={<UploadCsv />} />
          <Route path="create" element={<CreateCourse />} />
        </Routes>
      </main>
    </div>

  );
}
