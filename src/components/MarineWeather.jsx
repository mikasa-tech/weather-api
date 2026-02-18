import React from 'react';
import GlassCard from './GlassCard';
import { Waves, Wind, Thermometer, Clock, Anchor, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

const MarineWeather = ({ data }) => {
    const marineData = data?.marine || data?.current;
    if (!marineData) return null;

    const { location } = data;

    return (
        <div className="marine-weather">
            <GlassCard className="mb-12 !bg-gradient-to-br from-cyan-500/10 to-transparent border-cyan-500/20 glass-glow-cyan">
                <div className="flex items-center gap-6 mb-8">
                    <div className="p-4 bg-cyan-500/20 rounded-[24px] shadow-lg">
                        <Waves className="w-10 h-10 text-cyan-400" />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black tracking-tighter">Maritime Feed</h2>
                        <div className="flex items-center gap-3 text-white/50 text-base font-bold">
                            <Compass className="w-4 h-4" />
                            <span>Sector: {location?.name || 'Coastal'}</span>
                        </div>
                    </div>
                </div>
            </GlassCard>

            <div className="grid">
                {[
                    { label: 'Surface Pressure', val: `${marineData.pressure} MB`, icon: Anchor, color: 'text-cyan-400' },
                    { label: 'Wind Velocity', val: `${marineData.wind_speed} KM/H`, icon: Wind, color: 'text-blue-400' },
                    { label: 'Swell Temp', val: `${marineData.temperature}°C`, icon: Thermometer, color: 'text-red-400' },
                    { label: 'Telemetry Sync', val: marineData.observation_time, icon: Clock, color: 'text-yellow-400' }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className="flex flex-col p-10 bg-white/5 backdrop-blur-3xl rounded-[40px] border border-white/5 hover:border-cyan-500/30 transition-all group"
                    >
                        <div className="p-4 bg-white/5 rounded-2xl w-fit mb-8 group-hover:rotate-6 transition-transform">
                            <item.icon className={`w-8 h-8 ${item.color}`} />
                        </div>
                        <span className="text-white/30 text-[10px] font-black uppercase tracking-[0.25em] mb-2">{item.label}</span>
                        <span className="text-3xl font-black tracking-tight">{item.val}</span>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 p-8 bg-blue-500/5 rounded-[32px] border border-blue-500/10 text-center">
                <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.3em] italic">
                    Neural fallback enabled for non-coastal sectors
                </p>
            </div>
        </div>
    );
};

export default MarineWeather;
