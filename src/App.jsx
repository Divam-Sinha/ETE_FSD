import { Routes, Route, Link } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import Events from "./pages/Events"
import EventDetails from "./pages/EventDetails"
import Login from "./pages/Login"
import Register from "./pages/Register"
import MyRegistrations from "./pages/MyRegistrations"
import Profile from "./pages/Profile"

import AdminDashboard from "./pages/admin/AdminDashboard"
import CreateEvent from "./pages/admin/CreateEvent"
import EditEvent from "./pages/admin/EditEvent"
import ManageEvents from "./pages/admin/ManageEvents"
import EventRegistrations from "./pages/admin/EventRegistrations"

import ProtectedRoute from "./components/ProtectedRoute"

function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="text-center">

        <h1 className="text-6xl font-bold text-slate-900">
          404
        </h1>

        <p className="mt-3 text-slate-600">
          Page not found.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Go Home
        </Link>

      </div>
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Global Navbar */}
      <Navbar />

      <main className="flex-1">

        <Routes>

          {/* ================= PUBLIC ROUTES ================= */}

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/events"
            element={<Events />}
          />

          <Route
            path="/events/:id"
            element={<EventDetails />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />


          {/* ================= STUDENT ROUTES ================= */}

          <Route
            element={<ProtectedRoute />}
          >

            <Route
              path="/registrations"
              element={<MyRegistrations />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

          </Route>


          {/* ================= ADMIN ROUTES ================= */}

          <Route
            element={
              <ProtectedRoute
                allowedRoles={["admin"]}
              />
            }
          >

            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/events"
              element={<ManageEvents />}
            />

            <Route
              path="/admin/events/create"
              element={<CreateEvent />}
            />

            <Route
              path="/admin/events/:id/edit"
              element={<EditEvent />}
            />

            <Route
              path="/admin/events/:id/registrations"
              element={<EventRegistrations />}
            />

          </Route>


          {/* ================= 404 ROUTE ================= */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </main>

      {/* Global Footer */}
      <Footer />

    </div>
  )
}

export default App