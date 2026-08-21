import { useAuth } from "../context/AuthContext"

function Profile() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-slate-50">

      <section className="bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <h1 className="text-3xl font-bold">
            My Profile
          </h1>

          <p className="mt-2 text-slate-300">
            View your account information.
          </p>

        </div>
      </section>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">

          <div className="flex items-center gap-5 pb-6 border-b border-slate-200">

            <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {user?.name}
              </h2>

              <p className="text-sm text-slate-500">
                {user?.role}
              </p>
            </div>

          </div>

          <div className="mt-6 space-y-5">

            <div>
              <p className="text-sm text-slate-500">
                Full Name
              </p>

              <p className="mt-1 font-semibold text-slate-900">
                {user?.name || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Email
              </p>

              <p className="mt-1 font-semibold text-slate-900">
                {user?.email || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Account Type
              </p>

              <span className="inline-block mt-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold capitalize">
                {user?.role || "student"}
              </span>
            </div>

          </div>

        </div>

      </main>
    </div>
  )
}

export default Profile