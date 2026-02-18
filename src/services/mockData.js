export const mockWeatherData = {
    location: {
        name: "New York",
        country: "USA",
        region: "New York",
        localtime: "2026-02-18 20:00"
    },
    current: {
        temperature: 22,
        weather_icons: ["https://cdn.worldweatheronline.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png"],
        weather_descriptions: ["Sunny/Clear"],
        wind_speed: 15,
        wind_dir: "NW",
        humidity: 45,
        feelslike: 21,
        uv_index: 5,
        pressure: 1012,
        observation_time: "08:00 PM"
    },
    historical: {
        "2026-02-17": {
            avgtemp: 18,
            maxtemp: 24,
            mintemp: 12,
            sunhour: 10,
            hourly: [
                { time: "00", temperature: 14, weather_descriptions: ["Clear"] },
                { time: "06", temperature: 12, weather_descriptions: ["Cloudy"] },
                { time: "12", temperature: 22, weather_descriptions: ["Sunny"] },
                { time: "18", temperature: 19, weather_descriptions: ["Partly Cloudy"] }
            ]
        }
    },
    marine: {
        temperature: 19,
        pressure: 1015,
        wind_speed: 25,
        observation_time: "07:30 PM"
    }
};

export const getDemoData = (tab, query, date) => {
    const data = { ...mockWeatherData };
    data.location.name = query || "Demo Location";
    if (tab === 'historical' && date) {
        const dateKey = Object.keys(data.historical)[0];
        const dayData = data.historical[dateKey];
        delete data.historical[dateKey];
        data.historical[date] = dayData;
    }
    return data;
};
