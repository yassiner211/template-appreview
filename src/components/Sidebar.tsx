import { TrendingUp } from 'lucide-react';
import type { App } from '../types/database';

interface SidebarProps {
  trendingApps: App[];
}

export function Sidebar({ trendingApps }: SidebarProps) {
  return (
    <aside className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-[#0f172a] mb-3">About AppState</h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          Your daily pulse on the Android app economy. We review the latest releases with a focus on
          performance, design, and privacy.
        </p>
      </div>

      <div className="bg-gradient-to-br from-[#3b82f6] to-[#2563eb] rounded-3xl p-6 shadow-lg">
        <h3 className="text-lg font-bold text-white mb-3">Stay Updated</h3>
        <p className="text-white/90 text-sm mb-4">
          Get the latest app reviews delivered to your inbox.
        </p>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-2.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
          />
          <button className="px-5 py-2.5 rounded-full bg-white text-[#3b82f6] font-semibold hover:bg-white/90 transition-colors text-sm">
            Subscribe
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-[#3b82f6]" />
          <h3 className="text-lg font-bold text-[#0f172a]">Trending This Month</h3>
        </div>
        <div className="space-y-3">
          {trendingApps.map((app, index) => (
            <div key={app.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#3b82f6]/10 flex items-center justify-center">
                <span className="text-sm font-bold text-[#3b82f6]">{index + 1}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#0f172a] truncate">{app.name}</p>
                <p className="text-xs text-gray-500">{app.category}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-[#0f172a]">
                ★ {app.rating}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
