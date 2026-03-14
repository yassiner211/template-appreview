import { Search } from 'lucide-react';

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-12">
            <div className="text-2xl font-bold text-[#0f172a] tracking-tight">
              AppState
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-[#0f172a] hover:text-[#3b82f6] transition-colors font-medium">
                AI Tools
              </a>
              <a href="#" className="text-[#0f172a] hover:text-[#3b82f6] transition-colors font-medium">
                Productivity
              </a>
              <a href="#" className="text-[#0f172a] hover:text-[#3b82f6] transition-colors font-medium">
                Gaming
              </a>
              <a href="#" className="text-[#0f172a] hover:text-[#3b82f6] transition-colors font-medium">
                Guides
              </a>
            </div>
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Search className="w-5 h-5 text-[#0f172a]" />
          </button>
        </div>
      </div>
    </nav>
  );
}
