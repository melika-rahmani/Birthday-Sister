function SplashScreen({ isExiting }) {
  const year = 2026;
  const month = 11; // Decembe
  const birthday = 1;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => i + 1
    ),
  ];

  return (
    <div
      className={`splash-bg fixed inset-0 z-50 flex flex-col
      items-center justify-center bg-gradient-to-b from-[#fbbb98] to-[#d1264f] text-white
      ${isExiting ? "splash-exit" : ""}`}
    >
      <p className="text-6xl mb-6 font-caveat text-center">
        A special day is coming...
      </p>

      <div className="calendar-enter w-72 rounded-2xl bg-white p-6 text-[#d1264f] shadow-2xl">

        <h2 className="mb-5 text-center text-xl font-bold">
          December {year}
        </h2>

        <div className="grid grid-cols-7 gap-2 text-center text-sm">

          {["S", "M", "T", "W", "T", "F", "S"].map(
            (day, i) => (
              <span key={i} className="font-bold">
                {day}
              </span>
            )
          )}

          {days.map((day, i) => (
            <div key={i} className="relative flex justify-center">
              {day && (
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full
                  ${
                    day === birthday
                      ? "birthday-highlight bg-[#d1264f] font-bold text-white"
                      : ""
                  }`}
                >
                  {day}
                </span>
              )}

              {day === birthday && (
                <span className="birthday-heart absolute -right-1 -top-3">
                  💗
                </span>
              )}
            </div>
          ))}

        </div>
      </div>

      <p className="mt-6 text-sm text-purple-200">
        December 1 — A day to remember 💗
      </p>
    </div>
  );
}

export default SplashScreen;
