import React, { useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { FaWater } from "react-icons/fa";
import { LuWind } from "react-icons/lu";
import { TiWeatherShower } from "react-icons/ti";
import axios from "axios";
import image from "../assets/png-clipart-weather-forecasting-national-weather-service-weather-radar-weather-atmosphere-cloud-thumbnail.png";

const Weatherbox = ({ setData, City, setCity, Data }) => {
  const API_KEY = "5f56d525d1619d0a2cd2eac4ce55588e";
  const getData = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${City}&units=metric&appid=${API_KEY}`,
      );
      setData(response.data);
      localStorage.setItem('country', JSON.stringify(Data));
    } catch (error) {
      if (error.response) {
        console.log("City not found");
        setData(null);
      } else {
        console.log("Network error");
      }
    }
  };
  useEffect(() => {
    getData();
    console.log("coming only one time");
  }, []);
  console.log(City);
  console.log(Data);

  const showError = () => {
    return <h1 className="font-bold text-red-500">city not found</h1>;
  };

  return (
  <div className="min-h-fit flex items-center justify-center bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-700 text-white px-4">

    {/* CARD */}
    <div className="w-80 backdrop-blur-xl bg-white/10 border border-white/20 rounded-[28px] p-6 shadow-2xl flex flex-col gap-6 items-center transition-all duration-300">

      {/* SEARCH */}
      <form className="flex gap-2 w-full">
        <input
          onChange={(e) => setCity(e.target.value.trim())}
          type="text"
          placeholder="Search city..."
          className="flex-1 px-4 py-2 rounded-full bg-white/20 placeholder:text-white outline-none focus:bg-white/30 transition"
        />
        <button
          onClick={(e) => {
            e.preventDefault();
            getData();
          }}
          className="bg-white text-black p-2 rounded-full hover:scale-110 active:scale-95 transition"
        >
          <FaSearch />
        </button>
      </form>

      {/* WEATHER ICON */}
      <div className="bg-white/20 p-4 rounded-full shadow-lg">
      <TiWeatherShower size={50} />
      </div>

      {/* TEMP + CITY */}
      <div className="text-center">
        {Data?.main ? (
          <>
            <h1 className="text-6xl font-semibold tracking-tight">
              {Math.round(Data.main.temp)}°
            </h1>
            <h2 className="text-lg opacity-90">{Data.name}</h2>
          </>
        ) : (
          showError()
        )}
      </div>

      {/* INFO ROW */}
      <div className="flex justify-between w-full mt-2">

        {/* HUMIDITY */}
        <div className="flex items-center gap-3 bg-white/10 px-3 py-2 rounded-xl">
          <FaWater size={24} />
          <div>
            <h2 className="font-semibold">
              {Data?.main?.humidity ?? "--"}%
            </h2>
            <p className="text-xs opacity-80">Humidity</p>
          </div>
        </div>

        {/* WIND */}
        <div className="flex items-center gap-3 bg-white/10 px-3 py-2 rounded-xl">
          <LuWind size={24} />
          <div>
            <h2 className="font-semibold">
              {Data?.wind?.speed ?? "--"} km/h
            </h2>
            <p className="text-xs opacity-80">Wind</p>
          </div>
        </div>

      </div>

      {/* DESCRIPTION */}
      {Data?.weather && (
        <p className="text-sm opacity-80 capitalize bg-white/10 px-4 py-1 rounded-full">
          {Data.weather[0].description}
        </p>
      )}

    </div>
  </div>
);

};

export default Weatherbox;
