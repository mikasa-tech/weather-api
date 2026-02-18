import React, { useState } from 'react';
import { Search, MapPin, Calendar } from 'lucide-react';

const SearchBar = ({ onSearch, activeTab, defaultDate }) => {
    const [location, setLocation] = useState('');
    const [date, setDate] = useState(defaultDate || new Date(Date.now() - 86400000).toISOString().split('T')[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (location.trim()) {
            onSearch(location, date);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-12">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="relative flex-[2]">
                    <MapPin className="absolute left-6 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search Global Locations..."
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="pl-16 pr-8 h-16 text-lg"
                    />
                </div>

                {activeTab === 'historical' && (
                    <div className="relative flex-1">
                        <Calendar className="absolute left-6 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="pl-16 pr-8 h-16 text-lg"
                        />
                    </div>
                )}

                <button type="submit" className="flex items-center justify-center gap-3 h-16 px-10 whitespace-nowrap bg-gradient-to-br from-cyan-400 to-purple-600 hover:from-cyan-300 hover:to-purple-500">
                    <Search className="w-6 h-6" />
                    <span className="font-bold uppercase tracking-wider">Analyze</span>
                </button>
            </div>
        </form>
    );
};

export default SearchBar;
