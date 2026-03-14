import { Star } from 'lucide-react';
import type { App } from '../types/database';

interface AppCardProps {
  app: App;
}

export function AppCard({ app }: AppCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative h-48 overflow-hidden">
          <img
            src={app.image_url}
            alt={app.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm shadow-lg">
            <Star className="w-3.5 h-3.5 fill-[#3b82f6] text-[#3b82f6]" />
            <span className="text-sm font-bold text-[#0f172a]">{app.rating}</span>
          </div>
        </div>
        <div className="p-5">
          <span className="inline-block px-3 py-1 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-xs font-semibold mb-3">
            {app.category}
          </span>
          <h3 className="text-xl font-bold text-[#0f172a] mb-2 group-hover:text-[#3b82f6] transition-colors">
            {app.name}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
            {app.description}
          </p>
        </div>
      </div>
    </div>
  );
}
