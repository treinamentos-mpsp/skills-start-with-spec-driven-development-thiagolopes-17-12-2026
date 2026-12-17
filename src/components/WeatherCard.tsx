import { formatTemperature } from "../lib/temperature";
import { getWmoDescription, getWmoEmoji } from "../lib/wmo";
import type { WeatherData } from "../types/weather";

interface WeatherCardProps {
  data: WeatherData;
}

const forecastDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "short",
});

export function WeatherCard({ data }: WeatherCardProps) {
  const { location, current } = data;
  const description = getWmoDescription(current.weather_code);

  return (
    <div className="w-full max-w-md space-y-4">
      <section
        className="w-full rounded-xl bg-white p-6 shadow-lg"
        aria-label={`Clima atual para ${location.name}`}
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {location.name}
            </h2>
            <p className="text-sm text-gray-500">
              {location.admin1 ? `${location.admin1}, ` : ""}
              {location.country}
            </p>
          </div>
          <span className="text-5xl" role="img" aria-label={description}>
            {getWmoEmoji(current.weather_code)}
          </span>
        </div>

        <div className="mt-4">
          <p className="text-6xl font-light text-gray-800">
            {formatTemperature(current.temperature_2m, "C")}
          </p>
          <p className="mt-1 text-gray-500">
            Sensação: {formatTemperature(current.apparent_temperature, "C")}
          </p>
          <p className="mt-1 text-gray-600">{description}</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600">
          <p>
            <span className="font-medium">Vento:</span>{" "}
            {Math.round(current.wind_speed_10m)} km/h
          </p>
          <p>
            <span className="font-medium">Umidade:</span>{" "}
            {current.relative_humidity_2m}%
          </p>
        </div>
      </section>

      <section
        className="w-full rounded-xl bg-white p-6 shadow-lg"
        aria-label={`Previsão de 7 dias para ${location.name}`}
      >
        <h2 className="text-xl font-semibold text-gray-800">
          Previsão de 7 dias
        </h2>
        <ol className="mt-4 space-y-3">
          {data.daily.time.slice(0, 7).map((date, index) => {
            const weatherCode = data.daily.weather_code[index];
            const dayDescription = getWmoDescription(weatherCode);

            return (
              <li
                key={date}
                className="grid grid-cols-2 gap-x-4 gap-y-1 border-t border-gray-100 pt-3 text-sm text-gray-600"
              >
                <time dateTime={date} className="font-medium text-gray-800">
                  {forecastDateFormatter.format(new Date(`${date}T12:00:00`))}
                </time>
                <p className="text-right">
                  Máx.:{" "}
                  {formatTemperature(data.daily.temperature_2m_max[index], "C")}
                  <span className="ml-2">
                    Mín.:{" "}
                    {formatTemperature(
                      data.daily.temperature_2m_min[index],
                      "C",
                    )}
                  </span>
                </p>
                <p className="col-span-2 flex items-center gap-2">
                  <span role="img" aria-label={dayDescription}>
                    {getWmoEmoji(weatherCode)}
                  </span>
                  {dayDescription}
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
