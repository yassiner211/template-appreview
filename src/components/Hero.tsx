import { Star } from 'lucide-react';
import type { App } from '../types/database';

interface HeroProps {
  app: App | null;
}

export function Hero({ app }: HeroProps) {
  if (!app) return null;

  return (
    <div className="relative w-full h-[500px] rounded-3xl overflow-hidden group cursor-pointer">
      <img
        src={app.image_url}
        alt={app.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 md:p-8 border border-white/20 shadow-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#3b82f6] text-white text-sm font-medium">
              {app.category}
            </span>
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 text-white">
              <Star className="w-4 h-4 fill-white" />
              <span className="text-sm font-bold">{app.rating}</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-3">
            {app.name}
          </h2>
          <p className="text-white/90 text-lg max-w-2xl line-clamp-2">
            {app.description}
          </p>
        </div>
      </div>
      <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm text-sm font-semibold text-[#0f172a]">
        App of the Week
      </div>
    </div>
  );
}
