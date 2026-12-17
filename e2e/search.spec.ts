import { type Page, expect, test } from "@playwright/test";

const location = {
  id: 1,
  name: "São Paulo",
  latitude: -23.55,
  longitude: -46.63,
  country: "Brasil",
  country_code: "BR",
  admin1: "São Paulo",
};

const forecast = {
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
    temperature_2m_max: [28, 29, 30, 31, 32, 33, 34],
    temperature_2m_min: [18, 17, 16, 15, 14, 13, 12],
    weather_code: [0, 1, 2, 3, 45, 51, 95],
  },
};

test.beforeEach(async ({ page }) => {
  await page.route("**/v1/search?**", (route) =>
    route.fulfill({ json: { results: [location] } }),
  );
  await page.route("**/v1/forecast?**", (route) =>
    route.fulfill({ json: forecast }),
  );
  await page.goto("/");
});

async function searchAndSelectCity(page: Page) {
  await page
    .getByRole("searchbox", { name: "Nome da cidade" })
    .fill("São Paulo");
  await page.getByRole("button", { name: "Buscar" }).click();
  await page
    .getByRole("button", { name: "Selecionar São Paulo, Brasil" })
    .click();
}

test("baseline: busca uma cidade e apresenta o clima atual", async ({
  page,
}) => {
  await searchAndSelectCity(page);

  const card = page.getByLabel("Clima atual para São Paulo");
  await expect(card).toBeVisible();
  await expect(card).toContainText("24°C");
  await expect(card).toContainText("Principalmente limpo");
  await expect(card).toContainText("Vento: 10 km/h");
  await expect(card).toContainText("Umidade: 62%");
});

test("CA5.1-CA5.3: apresenta a previsão após buscar e selecionar a cidade", async ({
  page,
}) => {
  await searchAndSelectCity(page);

  const forecastRegion = page.getByLabel("Previsão de 7 dias para São Paulo");
  const days = forecastRegion.locator("li");
  const expectedDescriptions = [
    "Céu limpo",
    "Principalmente limpo",
    "Parcialmente nublado",
    "Encoberto",
    "Névoa",
    "Chuvisco leve",
    "Tempestade",
  ];
  const expectedEmojis = ["☀️", "🌤️", "⛅", "☁️", "🌫️", "🌦️", "⛈️"];

  await expect(forecastRegion).toBeVisible();
  await expect(days).toHaveCount(7);

  for (const [index, day] of (await days.all()).entries()) {
    await expect(day.locator("time")).toHaveAttribute(
      "datetime",
      forecast.daily.time[index],
    );
    await expect(day).toContainText(
      `Máx.: ${forecast.daily.temperature_2m_max[index]}°C`,
    );
    await expect(day).toContainText(
      `Mín.: ${forecast.daily.temperature_2m_min[index]}°C`,
    );
    await expect(day).toContainText(expectedDescriptions[index]);
    await expect(
      day.getByRole("img", { name: expectedDescriptions[index] }),
    ).toContainText(expectedEmojis[index]);
  }
});

test("CA1.4: apresenta erro quando a busca de cidades falha", async ({
  page,
}) => {
  await page.unroute("**/v1/search?**");
  await page.route("**/v1/search?**", (route) =>
    route.fulfill({ status: 500 }),
  );

  await page
    .getByRole("searchbox", { name: "Nome da cidade" })
    .fill("São Paulo");
  await page.getByRole("button", { name: "Buscar" }).click();

  await expect(page.getByRole("alert")).toHaveText(
    "Erro ao buscar localização: 500",
  );
});

test("CA2.5: apresenta loading enquanto consulta o clima", async ({ page }) => {
  await page.unroute("**/v1/forecast?**");
  let releaseForecast: () => void = () => {};
  const forecastRelease = new Promise<void>((resolve) => {
    releaseForecast = resolve;
  });
  await page.route("**/v1/forecast?**", async (route) => {
    await forecastRelease;
    await route.fulfill({ json: forecast });
  });

  const selection = searchAndSelectCity(page);
  await expect(page.getByText("Carregando clima...")).toBeVisible();
  releaseForecast();
  await selection;
  await expect(page.getByLabel("Clima atual para São Paulo")).toBeVisible();
});

test("CA2.6: apresenta erro quando a consulta do clima falha", async ({
  page,
}) => {
  await page.unroute("**/v1/forecast?**");
  await page.route("**/v1/forecast?**", (route) =>
    route.fulfill({ status: 503 }),
  );

  await searchAndSelectCity(page);

  await expect(page.getByRole("alert")).toHaveText("Erro ao buscar clima: 503");
});
