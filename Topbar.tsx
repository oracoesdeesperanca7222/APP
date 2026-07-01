import { LogIn } from 'lucide-react';
import { Screen } from '../types';

interface TopbarProps {
  onNavigate: (screen: Screen) => void;
}

export function Topbar({ onNavigate }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 w-full bg-[#0f1729] text-white">
      <div className="max-w-6xl mx-auto px-8 py-4 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="text-2xl font-bold tracking-tight"
        >
          <span className="text-orange-500">Aprova</span>+
        </button>

        <button
          className="flex items-center gap-2 border-2 border-white/20 hover:border-white/40 text-white px-4 py-2 rounded-lg font-medium transition-all"
        >
          <LogIn size={18} />
          Entrar
        </button>
      </div>
    </header>
  );
}
