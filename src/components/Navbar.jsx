import { Link, NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()

  const navClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-blue-50 text-blue-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-16 flex items-center justify-between gap-6">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-sm">
              C
            </div>

            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900">
                Campus<span className="text-blue-600">Events</span>
              </p>

              <p className="hidden sm:block text-[10px] uppercase tracking-wider text-slate-400 -mt-1">
                Event Management
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">

            <NavLink
              to="/"
              className={navClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/events"
              className={navClass}
            >
              Events
            </NavLink>

            {isAuthenticated && (
              <NavLink
                to="/registrations"
                className={navClass}
              >
                My Registrations
              </NavLink>
            )}

            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                className={navClass}
              >
                Admin
              </NavLink>
            )}

          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-2">

            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold">
                    {user?.name
                      ?.charAt(0)
                      ?.toUpperCase() || "U"}
                  </div>

                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-semibold text-slate-800">
                      {user?.name}
                    </p>

                    <p className="text-[11px] text-slate-400 capitalize">
                      {user?.role}
                    </p>
                  </div>
                </Link>

                <button
                  onClick={logout}
                  className="px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:block px-3 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold shadow-sm hover:bg-blue-700 hover:shadow"
                >
                  Get Started
                </Link>
              </>
            )}

          </div>

        </div>

      </div>

    </header>
  )
}

export default Navbar