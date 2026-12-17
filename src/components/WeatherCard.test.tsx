import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { WeatherData } from "../types/weather";
import { WeatherCard } from "./WeatherCard";

const weather: WeatherData = {
  location: {
    id: 1,
    name: "São Paulo",
    latitude: -23.55,
    longitude: -46.63,
    country: "Brasil",
    country_code: "BR",
    admin1: "São Paulo",
  },
  current: {
    temperature_2m: 24,
    apparent_temperature: 25,
    weather_code: 1,
    wind_speed_10m: 10,
    relative_humidity_2m: 62,
  },
  daily: {
    time: [
      "2026-12-17",
      "2026-12-18",
      "2026-12-19",
      "2026-12-20",
      "2026-12-21",
      "2026-12-22",
      "2026-12-23",
    ],
    temperature_2m_max: [28, 29, 27, 26, 25, 24, 23],
    temperature_2m_min: [18, 19, 18, 17, 16, 15, 14],
    weather_code: [1, 2, 3, 61, 63, 80, 95],
  },
};

describe("WeatherCard", () => {
  it("CA2.1-CA2.4: apresenta os dados observáveis do clima atual", () => {
    render(<WeatherCard data={weather} />);

    const card = screen.getByLabelText("Clima atual para São Paulo");
    expect(card).toHaveTextContent("24°C");
    expect(card).toHaveTextContent("Sensação: 25°C");
    expect(card).toHaveTextContent("Principalmente limpo");
    expect(card).toHaveTextContent("Vento: 10 km/h");
    expect(card).toHaveTextContent("Umidade: 62%");
  });

  it("CA5.1-CA5.3: apresenta sete dias com temperaturas e condições WMO", () => {
    render(<WeatherCard data={weather} />);

    const forecast = screen.getByRole("region", {
      name: "Previsão de 7 dias para São Paulo",
    });
    const days = within(forecast).getAllByRole("listitem");
    const expectedDescriptions = [
      "Principalmente limpo",
      "Parcialmente nublado",
      "Encoberto",
      "Chuva fraca",
      "Chuva moderada",
      "Pancadas leves",
      "Tempestade",
    ];
    const expectedEmojis = ["🌤️", "⛅", "☁️", "🌧️", "🌧️", "🌦️", "⛈️"];

    expect(days).toHaveLength(7);

    days.forEach((day, index) => {
      expect(within(day).getByRole("time")).toHaveAttribute(
        "datetime",
        weather.daily.time[index],
      );
      expect(day).toHaveTextContent(
        `Máx.: ${weather.daily.temperature_2m_max[index]}°C`,
      );
      expect(day).toHaveTextContent(
        `Mín.: ${weather.daily.temperature_2m_min[index]}°C`,
      );
      expect(
        within(day).getByRole("img", { name: expectedDescriptions[index] }),
      ).toHaveTextContent(expectedEmojis[index]);
      expect(day).toHaveTextContent(expectedDescriptions[index]);
    });
  });
});
