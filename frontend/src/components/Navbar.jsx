import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/actions";

export default function Navbar() {
  const token = useSelector((state) => state.token);
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch(logout());
    navigate("/login");
  }

  return (
    <nav className="bg-blue-600 text-white flex justify-between items-center px-6 py-3 shadow-md">
      <div className="flex space-x-4">
        <NavLink to="/dashboard" className="hover:bg-blue-500 px-3 py-2 rounded">
          Dashboard
        </NavLink>

        {token && user?.role === "ADMIN" && (
          <NavLink to="/admin" className="hover:bg-blue-500 px-3 py-2 rounded">
            Admin Panel
          </NavLink>
        )}
      </div>

      <div className="flex space-x-4">
        {!token ? (
          <>
            <NavLink to="/login" className="hover:bg-blue-500 px-3 py-2 rounded">
              Login
            </NavLink>
            <NavLink to="/register" className="hover:bg-blue-500 px-3 py-2 rounded">
              Register
            </NavLink>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded"
          >
            Logout
          </button>
        )}
      </div>
    </nav>

  );
}
