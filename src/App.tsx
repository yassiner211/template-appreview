import { useEffect, useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { AppCard } from './components/AppCard';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { supabase } from './lib/supabase';
import type { App } from './types/database';

function App() {
  const [featuredApp, setFeaturedApp] = useState<App | null>(null);
  const [latestApps, setLatestApps] = useState<App[]>([]);
  const [trendingApps, setTrendingApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchApps() {
      try {
        const [featuredResult, latestResult, trendingResult] = await Promise.all([
          supabase.from('apps').select('*').eq('is_featured', true).maybeSingle(),
          supabase.from('apps').select('*').order('created_at', { ascending: false }).limit(6),
          supabase.from('apps').select('*').eq('is_trending', true).limit(5),
        ]);

        if (featuredResult.data) setFeaturedApp(featuredResult.data);
        if (latestResult.data) setLatestApps(latestResult.data);
        if (trendingResult.data) setTrendingApps(trendingResult.data);
      } catch (error) {
        console.error('Error fetching apps:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchApps();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-[#0f172a] text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-12">
          <Hero app={featuredApp} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-[#0f172a]">Latest Updates</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {latestApps.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Sidebar trendingApps={trendingApps} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
