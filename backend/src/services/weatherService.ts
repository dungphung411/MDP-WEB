import axios from 'axios';

export interface WeatherData {
  location: string;
  current: {
    temp: number;
    humidity: number;
    windSpeed: number;
    weatherCode: number;
    description: string;
    icon: string;
  };
  hourly: {
    time: string;
    temp: number;
    weatherCode: number;
    icon: string;
  }[];
  daily: {
    day: string;
    weatherCode: number;
    icon: string;
    high: number;
    low: number;
    today?: boolean;
  }[];
}

const CITY_COORDINATES: Record<string, { lat: number; lon: number; name: string }> = {
  hanoi: { lat: 21.0285, lon: 105.8542, name: 'Hà Nội, VN' },
  hcmc: { lat: 10.8231, lon: 106.6297, name: 'TP. Hồ Chí Minh, VN' },
  danang: { lat: 16.0544, lon: 108.2022, name: 'Đà Nẵng, VN' },
  haiphong: { lat: 20.8449, lon: 106.6881, name: 'Hải Phòng, VN' },
  nhatrang: { lat: 12.2388, lon: 109.1967, name: 'Nha Trang, VN' },
};

const WMO_MAPPING: Record<number, { desc: string; icon: string }> = {
  0: { desc: 'Clear sky', icon: '☀️' },
  1: { desc: 'Mainly clear', icon: '🌤️' },
  2: { desc: 'Partly cloudy', icon: '⛅' },
  3: { desc: 'Overcast', icon: '☁️' },
  45: { desc: 'Fog', icon: '🌫️' },
  48: { desc: 'Depositing rime fog', icon: '🌫️' },
  51: { desc: 'Light drizzle', icon: '🌦️' },
  53: { desc: 'Moderate drizzle', icon: '🌦️' },
  55: { desc: 'Dense drizzle', icon: '🌦️' },
  61: { desc: 'Slight rain', icon: '🌧️' },
  63: { desc: 'Moderate rain', icon: '🌧️' },
  65: { desc: 'Heavy rain', icon: '🌧️' },
  71: { desc: 'Slight snow fall', icon: '🌨️' },
  73: { desc: 'Moderate snow fall', icon: '🌨️' },
  75: { desc: 'Heavy snow fall', icon: '🌨️' },
  95: { desc: 'Thunderstorm', icon: '⛈️' },
};

function getWmoInfo(code: number) {
  return WMO_MAPPING[code] || { desc: 'Weather', icon: '⛅' };
}

export async function fetchHanoiWeather(cityKey: string = 'hanoi'): Promise<WeatherData> {
  const city = CITY_COORDINATES[cityKey] || CITY_COORDINATES.hanoi;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FBangkok`;

  const response = await axios.get(url);
  const data = response.data;

  const currentWmo = getWmoInfo(data.current.weather_code);

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const daily = data.daily.time.slice(0, 5).map((time: string, index: number) => {
    const date = new Date(time);
    const dayName = index === 0 ? 'Today' : days[date.getDay()];
    const wmo = getWmoInfo(data.daily.weather_code[index]);
    return {
      day: dayName,
      weatherCode: data.daily.weather_code[index],
      icon: wmo.icon,
      high: Math.round(data.daily.temperature_2m_max[index]),
      low: Math.round(data.daily.temperature_2m_min[index]),
      today: index === 0,
    };
  });

  const hourly = data.hourly.time.slice(0, 24).map((time: string, index: number) => {
    const date = new Date(time);
    const wmo = getWmoInfo(data.hourly.weather_code[index]);
    let timeStr = date.getHours() + (date.getHours() >= 12 ? ' PM' : ' AM');
    if (date.getHours() === 0) timeStr = '12 AM';
    if (date.getHours() === 12) timeStr = '12 PM';
    if (index === 0) timeStr = 'Now';

    return {
      time: timeStr,
      temp: Math.round(data.hourly.temperature_2m[index]),
      weatherCode: data.hourly.weather_code[index],
      icon: wmo.icon,
    };
  });

  return {
    location: city.name,
    current: {
      temp: Math.round(data.current.temperature_2m),
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
      description: currentWmo.desc,
      icon: currentWmo.icon,
    },
    hourly,
    daily,
  };
}
