import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function AdminSidebar() {
    const location = useLocation();
    const currentTab = location.pathname.split("/").pop(); // last part of URL

    return (
        // <aside className="admin-sidebar">
        //   <h2>Admin Panel</h2>
        //   <ul>
        //     <li className={currentTab === "courses" ? "active" : ""}>
        //       <Link to="/admin/courses">Courses</Link>
        //     </li>
        //     <li className={currentTab === "upload" ? "active" : ""}>
        //       <Link to="/admin/upload">Upload CSV</Link>
        //     </li>
        //     <li className={currentTab === "create" ? "active" : ""}>
        //       <Link to="/admin/create">Create Course</Link>
        //     </li>
        //   </ul>
        // </aside>

        <aside className="bg-gray-100 p-4 w-64 min-h-screen border-r">
            <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
            <ul className="space-y-2">
                <li className={currentTab === "courses" ? "font-bold" : ""}>
                    <Link
                        to="/admin/courses"
                        className={`block px-3 py-2 rounded hover:bg-gray-200 ${currentTab === "courses" ? "bg-gray-200" : ""}`}
                    >
                        Courses
                    </Link>
                </li>
                <li className={currentTab === "upload" ? "font-bold" : ""}>
                    <Link
                        to="/admin/upload"
                        className={`block px-3 py-2 rounded hover:bg-gray-200 ${currentTab === "upload" ? "bg-gray-200" : ""}`}
                    >
                        Upload CSV
                    </Link>
                </li>
                <li className={currentTab === "create" ? "font-bold" : ""}>
                    <Link
                        to="/admin/create"
                        className={`block px-3 py-2 rounded hover:bg-gray-200 ${currentTab === "create" ? "bg-gray-200" : ""}`}
                    >
                        Create Course
                    </Link>
                </li>
            </ul>
        </aside>

    );
}
