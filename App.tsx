import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import ResourceCard from './components/ResourceCard';
import ChatAssistant from './components/ChatAssistant';
import { Category, Audience } from './types';
import { INITIAL_RESOURCES } from './constants';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [activeProfile, setActiveProfile] = useState<Audience | 'All' | 'Kids'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = useMemo(() => {
    return INITIAL_RESOURCES.filter(r => {
      // 1. Profile Match Logic
      let matchesProfile = true;
      if (activeProfile === 'Kids') {
        // Now also includes resources explicitly marked for all family members
        matchesProfile = r.category === Category.MILITARY_KIDS || r.audience === Audience.ALL_FAMILY;
      } else if (activeProfile === Audience.VETERAN) {
        matchesProfile = (r.audience === Audience.VETERAN || r.audience === Audience.BOTH || r.audience === Audience.ALL_FAMILY);
      } else if (activeProfile === Audience.SPOUSE) {
        matchesProfile = (r.audience === Audience.SPOUSE || r.audience === Audience.BOTH || r.audience === Audience.ALL_FAMILY);
      } else {
        // 'All' - we show everything
        matchesProfile = true;
      }

      // 2. Category Match
      const matchesCategory = activeCategory === 'All' || r.category === activeCategory;
      
      // 3. Search Match
      const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesProfile && matchesCategory && matchesSearch;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [activeCategory, activeProfile, searchQuery]);

  // Filter categories to exclude Military Kids and Spouse Support from the secondary scroll list
  const categoriesList = Object.values(Category).filter(cat => 
    cat !== Category.MILITARY_KIDS && 
    cat !== Category.SPOUSE_SUPPORT
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <header className="relative bg-slate-900 text-white py-20 md:py-32 overflow-hidden bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight leading-tight uppercase">
            SUPPORTING THOSE WHO <span className="text-red-600">SERVE</span> & THEIR <span className="text-blue-500">FAMILIES</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light italic">
            A verified hub of essential resources for veterans and their families. From career transitions to wellness support, find your next mission here.
          </p>
          
          <div className="max-w-2xl mx-auto relative group">
            <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-lg group-focus-within:text-red-500 transition-colors"></i>
            <input 
              type="text" 
              placeholder="Search military programs, veteran benefits, or spouse career grants..." 
              className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white text-slate-900 shadow-2xl focus:outline-none focus:ring-4 focus:ring-red-600/30 border-none transition-all text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Control Panel: Profiles & Categories - STICKY SECTION */}
      <section className="bg-white border-b border-slate-200 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col gap-8">
            
            {/* Row 1: Profile Switcher */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Audience Profile</span>
              <div className="flex bg-slate-100 p-1.5 rounded-xl self-start overflow-x-auto no-scrollbar max-w-full">
                {[ 'All', Audience.VETERAN, Audience.SPOUSE, 'Kids' ].map((prof) => (
                  <button
                    key={prof}
                    onClick={() => {
                      setActiveProfile(prof as any);
                      // Reset category when switching primary profiles to show all relevant items
                      setActiveCategory('All');
                    }}
                    className={`px-6 py-3 rounded-lg text-xs font-bold transition-all uppercase tracking-wider whitespace-nowrap ${
                      activeProfile === prof 
                      ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                    }`}
                  >
                    {prof === 'All' ? 'Everything' : 
                     prof === Audience.VETERAN ? 'For Veterans' : 
                     prof === Audience.SPOUSE ? 'For Spouses' : 'Military Kids'}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2: Category Scroll */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Resource Category</span>
              <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-1">
                <button 
                  onClick={() => setActiveCategory('All')}
                  className={`px-5 py-2.5 rounded-lg text-[11px] font-black whitespace-nowrap transition-all border ${
                    activeCategory === 'All' 
                    ? 'bg-red-600 text-white border-red-600 shadow-md scale-105 z-10' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  ALL RESOURCES
                </button>
                {categoriesList.map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-2.5 rounded-lg text-[11px] font-black whitespace-nowrap transition-all border ${
                      activeCategory === cat 
                      ? 'bg-red-600 text-white border-red-600 shadow-md scale-105 z-10' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Results Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-2">
        <p className="text-slate-500 text-sm font-medium">
          Showing <span className="text-slate-900 font-bold">{filteredResources.length}</span> programs matching your profile.
        </p>
      </div>

      {/* Main Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-filter text-slate-300 text-3xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No results for this selection</h3>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">We couldn't find any resources that match your current search and filters. Try broadening your criteria or reset filters.</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveCategory('All'); setActiveProfile('All');}}
              className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-600 transition-colors shadow-lg"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="flex items-center gap-3 mb-6 text-white">
                <div className="bg-red-600 p-1.5 rounded-md">
                  <i className="fas fa-shield-halved text-white text-xl"></i>
                </div>
                <span className="font-black text-xl tracking-tighter italic uppercase text-white">MISSION FIRST STRATEGIES</span>
              </div>
              <p className="text-sm leading-relaxed max-w-md text-slate-500">
                A non-governmental platform dedicated to indexing the highest quality career, education, and wellness resources for the U.S. military community. We verify every link to ensure it provides tangible value to veterans and military families.
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-[10px] text-slate-600 uppercase tracking-widest text-center">
            <p>&copy; {new Date().getFullYear()} Mission First Strategies Resource Guide. Not affiliated with the U.S. Department of Defense.</p>
          </div>
        </div>
      </footer>

      <ChatAssistant />
    </div>
  );
};

export default App;