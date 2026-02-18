import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';
import { Cloud, Droplets, Wind, Sun, Thermometer, Navigation } from 'lucide-react';

const CurrentWeather = ({ data }) => {
    if (!data || !data.current) return null;

    const { current, location } = data;

    return (
        <div className="current-weather">
            <GlassCard className="mb-10 !bg-gradient-to-br from-white/10 to-cyan-500/5 border-cyan-500/20">
                <div className="flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="text-center md:text-left">
                        <div className="px-4 py-1 bg-cyan-500/20 rounded-full border border-cyan-500/30 text-cyan-300 font-bold text-xs uppercase tracking-widest inline-block mb-4">
                            Telemetry Active
                        </div>
                        <h2 className="text-5xl font-black mb-2 tracking-tight">{location.name}</h2>
                        <p className="text-white/60 text-xl font-medium mb-1">{location.region}, {location.country}</p>
                        <p className="text-white/30 text-sm font-bold uppercase tracking-widest">{location.localtime}</p>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-2">
                        <div className="flex items-center gap-8">
                            <div className="relative">
                                <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-20 scale-150"></div>
                                <img
                                    src={current.weather_icons[0]}
                                    alt={current.weather_descriptions[0]}
                                    className="w-32 h-32 relative drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                                />
                            </div>
                            <div className="text-8xl font-black tracking-tighter drop-shadow-2xl">
                                {current.temperature}<span className="text-cyan-400 text-5xl">°</span>
                            </div>
                        </div>
                        <div className="text-2xl font-bold text-white/80 bg-white/5 py-1 px-4 rounded-2xl border border-white/10">
                            {current.weather_descriptions[0]}
                        </div>
                    </div>
                </div>
            </GlassCard>

            <div className="grid">
                <div className="flex flex-col p-8 bg-white/5 backdrop-blur-xl rounded-[32px] border border-white/10 hover:border-cyan-500/40 transition-all group">
                    <div className="p-4 bg-red-500/10 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                        <Thermometer className="w-8 h-8 text-red-400" />
                    </div>
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Feels Like</span>
                    <span className="text-4xl font-black">{current.feelslike}° <span className="text-lg opacity-30">C</span></span>
                </div>

                <div className="flex flex-col p-8 bg-white/5 backdrop-blur-xl rounded-[32px] border border-white/10 hover:border-cyan-500/40 transition-all group">
                    <div className="p-4 bg-blue-500/10 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                        <Wind className="w-8 h-8 text-blue-400" />
                    </div>
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Wind Speed</span>
                    <span className="text-4xl font-black">{current.wind_speed} <span className="text-lg opacity-30">KM/H</span></span>
                    <div className="mt-2 flex items-center gap-2 text-white/50 font-bold text-xs uppercase tracking-tighter">
                        <Navigation className="w-3 h-3 rotate-45" />
                        Direction: {current.wind_dir}
                    </div>
                </div>

                <div className="flex flex-col p-8 bg-white/5 backdrop-blur-xl rounded-[32px] border border-white/10 hover:border-cyan-500/40 transition-all group">
                    <div className="p-4 bg-cyan-500/10 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                        <Droplets className="w-8 h-8 text-cyan-400" />
                    </div>
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Saturation</span>
                    <span className="text-4xl font-black">{current.humidity} <span className="text-lg opacity-30">%</span></span>
                </div>

                <div className="flex flex-col p-8 bg-white/5 backdrop-blur-xl rounded-[32px] border border-white/10 hover:border-cyan-500/40 transition-all group">
                    <div className="p-4 bg-yellow-500/10 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                        <Sun className="w-8 h-8 text-yellow-400" />
                    </div>
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">UV Index</span>
                    <span className="text-4xl font-black">{current.uv_index} <span className="text-lg opacity-30">UV</span></span>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
