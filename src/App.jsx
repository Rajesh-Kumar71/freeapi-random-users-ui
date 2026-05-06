import { useEffect, useState } from "react";

const API_URL = "https://api.freeapi.app/api/v1/public/randomusers";

function App() {
  const [users, setUsers] = useState([]);
  const [userStats, setUserStats] = useState({
    totalItems: 0,
    currentPageItems: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);

  async function fetchUsers() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch users. Please try again.");
      }

      const result = await response.json();

      setUsers(result.data.data);
      setUserStats({
        totalItems: result.data.totalItems,
        currentPageItems: result.data.currentPageItems,
      });
    } catch (error) {
      setErrorMessage(error.message);
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleThemeToggle() {
    setIsDarkMode(!isDarkMode);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <main
      className={
        isDarkMode
          ? "min-h-screen bg-slate-950 text-white"
          : "min-h-screen bg-slate-100 text-slate-950"
      }
    >
      <section className="mx-auto max-w-7xl px-5 py-8">
        <header
          className={
            isDarkMode
              ? "mb-8 rounded-3xl border border-cyan-400/20 bg-slate-900 p-6 shadow-2xl shadow-cyan-950/40"
              : "mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
          }
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p
                className={
                  isDarkMode
                    ? "mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300"
                    : "mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-indigo-700"
                }
              >
                FreeAPI Assignment
              </p>

              <h1 className="text-3xl font-bold md:text-5xl">
                Random Users UI
              </h1>

              <p
                className={
                  isDarkMode
                    ? "mt-3 max-w-2xl text-slate-300"
                    : "mt-3 max-w-2xl text-slate-600"
                }
              >
                A clean React interface that fetches random user profiles and
                displays them in structured profile cards.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleThemeToggle}
                className={
                  isDarkMode
                    ? "rounded-full border border-cyan-400/40 bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                    : "rounded-full border border-slate-300 bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
                }
              >
                {isDarkMode ? "Light Mode" : "Dark Mode"}
              </button>

              <button
                onClick={fetchUsers}
                className={
                  isDarkMode
                    ? "rounded-full border border-pink-400/40 bg-pink-500 px-5 py-3 font-semibold text-white transition hover:bg-pink-400"
                    : "rounded-full border border-indigo-200 bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500"
                }
              >
                Refresh Users
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <div
              className={
                isDarkMode
                  ? "rounded-2xl bg-slate-950 p-4"
                  : "rounded-2xl bg-slate-100 p-4"
              }
            >
              <p className="text-sm text-slate-400">Users Shown</p>
              <h2 className="mt-1 text-2xl font-bold">
                {userStats.currentPageItems}
              </h2>
            </div>

            <div
              className={
                isDarkMode
                  ? "rounded-2xl bg-slate-950 p-4"
                  : "rounded-2xl bg-slate-100 p-4"
              }
            >
              <p className="text-sm text-slate-400">Total Users</p>
              <h2 className="mt-1 text-2xl font-bold">
                {userStats.totalItems}
              </h2>
            </div>

            <div
              className={
                isDarkMode
                  ? "rounded-2xl bg-slate-950 p-4"
                  : "rounded-2xl bg-slate-100 p-4"
              }
            >
              <p className="text-sm text-slate-400">API Status</p>
              <h2 className="mt-1 text-2xl font-bold">
                {errorMessage ? "Error" : "Active"}
              </h2>
            </div>
          </div>
        </header>

        {isLoading && (
          <div
            className={
              isDarkMode
                ? "rounded-2xl border border-cyan-400/20 bg-slate-900 p-6 text-center text-cyan-200"
                : "rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-700"
            }
          >
            Loading random users...
          </div>
        )}

        {errorMessage && (
          <div className="rounded-2xl border border-red-400 bg-red-100 p-5 text-center font-medium text-red-700">
            {errorMessage}
          </div>
        )}

        {!isLoading && !errorMessage && (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <article
                key={user.login.uuid}
                className={
                  isDarkMode
                    ? "overflow-hidden rounded-3xl border border-cyan-400/20 bg-slate-900 shadow-xl shadow-cyan-950/30 transition hover:-translate-y-1 hover:border-cyan-300/60"
                    : "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                }
              >
                <div
                  className={
                    isDarkMode
                      ? "h-24 bg-gradient-to-r from-cyan-500 via-blue-600 to-pink-500"
                      : "h-24 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                  }
                ></div>

                <div className="-mt-14 px-6 pb-6">
                  <img
                    src={user.picture.large}
                    alt={`${user.name.first} ${user.name.last}`}
                    className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-lg"
                  />

                  <div className="mt-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-2xl font-bold">
                          {user.name.title} {user.name.first} {user.name.last}
                        </h2>

                        <p
                          className={
                            isDarkMode
                              ? "mt-1 text-sm text-cyan-300"
                              : "mt-1 text-sm text-indigo-700"
                          }
                        >
                          @{user.login.username}
                        </p>
                      </div>

                      <span
                        className={
                          isDarkMode
                            ? "rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold uppercase text-cyan-300"
                            : "rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold uppercase text-indigo-700"
                        }
                      >
                        {user.nat}
                      </span>
                    </div>

                    <div className="mt-5 space-y-3 text-sm">
                      <InfoRow
                        label="Email"
                        value={user.email}
                        isDarkMode={isDarkMode}
                      />

                      <InfoRow
                        label="Phone"
                        value={user.phone}
                        isDarkMode={isDarkMode}
                      />

                      <InfoRow
                        label="Gender"
                        value={capitalizeText(user.gender)}
                        isDarkMode={isDarkMode}
                      />

                      <InfoRow
                        label="Age"
                        value={`${user.dob.age} years`}
                        isDarkMode={isDarkMode}
                      />

                      <InfoRow
                        label="Location"
                        value={`${user.location.city}, ${user.location.country}`}
                        isDarkMode={isDarkMode}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </section>
    </main>
  );
}

function InfoRow({ label, value, isDarkMode }) {
  return (
    <div
      className={
        isDarkMode
          ? "rounded-2xl bg-slate-950 p-3"
          : "rounded-2xl bg-slate-100 p-3"
      }
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p
        className={
          isDarkMode
            ? "mt-1 break-words text-slate-100"
            : "mt-1 break-words text-slate-800"
        }
      >
        {value}
      </p>
    </div>
  );
}

function capitalizeText(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default App;