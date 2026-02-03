import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  History,
  FileText,
  BookOpen,
  Settings,
  LogOut,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const navigation = [
  { name: 'Головна панель', href: '/', icon: LayoutDashboard },
  { name: 'Історія запитів', href: '/history', icon: History },
  { name: 'Мої документи', href: '/documents', icon: FileText },
  { name: 'База знань', href: '/knowledge-base', icon: BookOpen },
];

const statusIcons = {
  completed: CheckCircle,
  in_progress: Clock,
  pending: AlertCircle
};

const statusColors = {
  completed: 'text-green-400',
  in_progress: 'text-yellow-400',
  pending: 'text-orange-400'
};

export default function Layout() {
  const { currentUser, recentTickets, setIsApiKeyModalOpen } = useApp();
  const location = useLocation();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e3a8a] text-white flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-xl font-bold">O</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">LegalAI Core</h1>
              <span className="text-xs text-blue-300">ENT-LEVEL 5</span>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
              OI
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{currentUser.name}</p>
              <p className="text-xs text-blue-300 truncate">{currentUser.department}</p>
            </div>
          </div>
          <div className="mt-3">
            <span className="inline-block px-2 py-1 bg-blue-800 rounded text-xs">
              {currentUser.accessLevel}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className="text-sm font-medium">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Recent Tickets */}
        <div className="p-4 border-t border-blue-800">
          <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider mb-3">
            Recent Tickets
          </h3>
          <div className="space-y-2">
            {recentTickets.slice(0, 3).map((ticket) => {
              const StatusIcon = statusIcons[ticket.status];
              return (
                <div
                  key={ticket.id}
                  className="flex items-center gap-2 text-sm text-blue-200 hover:text-white cursor-pointer"
                >
                  <StatusIcon size={14} className={statusColors[ticket.status]} />
                  <span className="text-xs text-blue-400">#{ticket.id}</span>
                  <span className="truncate text-xs">{ticket.title}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Settings & Logout */}
        <div className="p-4 border-t border-blue-800 space-y-1">
          <button
            onClick={() => setIsApiKeyModalOpen(true)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-blue-200 hover:bg-blue-800 hover:text-white transition-colors w-full"
          >
            <Settings size={20} />
            <span className="text-sm">Налаштування API</span>
          </button>
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-blue-200 hover:bg-blue-800 hover:text-white transition-colors w-full">
            <LogOut size={20} />
            <span className="text-sm">Вийти</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
