import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

          <div className="max-w-3xl">

            <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-semibold">
              Campus Event Management
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Discover. Register.
              <span className="text-blue-400">
                {" "}Participate.
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-8">
              Discover technical workshops, academic
              seminars, hackathons and other exciting
              campus events in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <Link
                to="/events"
                className="text-center px-6 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700"
              >
                Explore Events
              </Link>

              <Link
                to="/register"
                className="text-center px-6 py-3 border border-slate-600 rounded-lg font-semibold hover:bg-slate-800"
              >
                Create Account
              </Link>

            </div>

          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <h2 className="text-3xl font-bold text-slate-900 text-center">
          Everything You Need
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          {[
            [
              "🔎",
              "Discover Events",
              "Search, filter and sort campus events easily.",
            ],
            [
              "📝",
              "Easy Registration",
              "Register for available events and manage your registrations.",
            ],
            [
              "📊",
              "Track Status",
              "Stay updated with event lifecycle and registration status.",
            ],
          ].map(([icon, title, text]) => (
            <div
              key={title}
              className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm"
            >
              <div className="text-3xl">
                {icon}
              </div>

              <h3 className="mt-5 text-xl font-bold">
                {title}
              </h3>

              <p className="mt-2 text-slate-600">
                {text}
              </p>
            </div>
          ))}

        </div>

      </section>

    </div>
  )
}

export default Home