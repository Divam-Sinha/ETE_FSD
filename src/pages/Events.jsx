return (
  <div className="min-h-screen bg-slate-50">

    {/* Page Header */}
    <section className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
          Campus Opportunities
        </p>

        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">
          Explore Events
        </h1>

        <p className="mt-4 max-w-2xl text-slate-300 text-lg">
          Discover workshops, seminars, hackathons and
          academic events happening across campus.
        </p>

      </div>
    </section>

    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Search & Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-10">

        <div className="flex flex-col lg:flex-row gap-4">

          <div className="flex-1 relative">

            <input
              type="text"
              placeholder="Search events by title, description or venue..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full px-4 py-3.5 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            />

          </div>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="px-4 py-3.5 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:bg-white focus:border-blue-500"
          >
            <option value="all">
              All Categories
            </option>
            <option value="technical">
              Technical
            </option>
            <option value="academic">
              Academic
            </option>
            <option value="cultural">
              Cultural
            </option>
            <option value="sports">
              Sports
            </option>
            <option value="other">
              Other
            </option>
          </select>

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value)
            }
            className="px-4 py-3.5 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:bg-white focus:border-blue-500"
          >
            <option value="date">
              Sort by Date
            </option>
            <option value="title">
              Sort by Title
            </option>
          </select>

        </div>

      </div>

      {/* Results Header */}
      {!loading && !error && (
        <div className="flex items-center justify-between mb-6">

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Upcoming Events
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredEvents.length} event
              {filteredEvents.length !== 1
                ? "s"
                : ""}{" "}
              found
            </p>
          </div>

        </div>
      )}

      {loading && <Loading />}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-5">
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        filteredEvents.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-14 text-center shadow-sm">

            <div className="text-4xl">
              🔎
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No events found
            </h2>

            <p className="mt-2 text-slate-500">
              Try changing your search or category filter.
            </p>

          </div>
        )}

      {!loading &&
        filteredEvents.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredEvents.map((event) => (
              <EventCard
                key={event._id}
                event={event}
              />
            ))}

          </div>
        )}

    </main>
  </div>
)