import React from 'react';
import GlassCard from './GlassCard';
import { History, Thermometer, CloudRain, Sun, Clock, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const HistoricalWeather = ({ data }) => {
    if (!data || !data.historical || Object.keys(data.historical).length === 0) return null;

    const dateKeys = Object.keys(data.historical);
    const dateKey = dateKeys[0];
    const dayData = data.historical[dateKey];
    const { location } = data;

    return (
        <div className="historical-weather">
            <GlassCard className="mb-12 !bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20 glass-glow-purple">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10">
                    <div>
                        <div className="flex items-center gap-4 mb-3">
                            <div className="p-2 bg-purple-500/20 rounded-xl">
                                <History className="w-8 h-8 text-purple-400" />
                            </div>
                            <h2 className="text-4xl font-black tracking-tighter">Archive Synchronized</h2>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-white/60 font-bold text-lg">{location.name}</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                            <span className="text-purple-400 font-black tracking-wider">{dateKey}</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="px-6 py-2 bg-purple-500/10 rounded-2xl border border-purple-500/30 text-purple-200 font-black text-[10px] uppercase tracking-[0.3em]">
                            Historical Feed Valid
                        </div>
                    </div>
                </div>

                <div className="grid">
                    {[
                        { label: 'Average Node', val: `${dayData.avgtemp}°C`, icon: Thermometer, color: 'text-orange-400' },
                        { label: 'Solar Density', val: `${dayData.sunhour}h`, icon: Sun, color: 'text-yellow-400' },
                        { label: 'Range Peaks', val: `${dayData.maxtemp}°/${dayData.mintemp}°`, icon: CloudRain, color: 'text-blue-400' }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex flex-col p-8 bg-black/20 rounded-[32px] border border-white/5 hover:border-purple-500/40 transition-all group cursor-default"
                        >
                            <item.icon className={`w-8 h-8 ${item.color} mb-6 group-hover:scale-110 transition-transform`} />
                            <span className="text-white/30 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{item.label}</span>
                            <span className="text-4xl font-black tracking-tighter">{item.val}</span>
                        </motion.div>
                    ))}
                </div>
            </GlassCard>

            <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-purple-400" />
                    <h3 className="font-black uppercase tracking-[0.3em] text-[11px] text-white/40">Temporal Breakdown</h3>
                </div>
                <div className="h-[1px] flex-1 bg-white/5 mx-6"></div>
                <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            </div>

            {dayData.hourly ? (
                <div className="overflow-x-auto pb-10 mask-fade-edges -mx-4 px-4">
                    <div className="flex gap-6 min-w-max">
                        {dayData.hourly.map((hour, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,0.08)' }}
                                className="w-52 p-8 bg-white/5 rounded-[36px] border border-white/5 border-t-white/10 text-center transition-colors"
                            >
                                <div className="text-[10px] font-black text-cyan-400 mb-5 bg-cyan-400/10 py-1.5 px-4 rounded-full inline-block uppercase tracking-[0.15em]">{hour.time.padStart(4, '0').slice(0, 2)}:00</div>
                                <div className="text-5xl font-black mb-5 tracking-tighter">{hour.temperature}°</div>
                                <div className="text-[10px] text-white/40 font-black uppercase tracking-widest px-2">{hour.weather_descriptions[0]}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="p-16 text-center bg-white/5 rounded-[40px] border border-white/5 italic text-white/20 font-bold uppercase tracking-widest text-xs">
                    Granular Hourly Feed Offline
                </div>
            )}
        </div>
    );
};

export default HistoricalWeather;
