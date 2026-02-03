import { useState } from 'react';
import {
  History as HistoryIcon,
  Search,
  Filter,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  ChevronRight,
  Building2,
  Eye
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const riskBadges = {
  low: { bg: 'bg-green-100', text: 'text-green-700', label: 'Низький' },
  medium: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Середній' },
  high: { bg: 'bg-red-100', text: 'text-red-700', label: 'Високий' }
};

// Mock historical data
const mockHistory = [
  {
    id: 1,
    query: 'Встановлення пені 0.5% за день прострочення',
    response: 'Згідно з "Політикою закупівель №4.2", стандартний ліміт пені становить 0.1%. Ваша пропозиція перевищує допустимий поріг ризику...',
    date: '03.02.2026',
    time: '14:32',
    risk: 'high',
    department: 'Департамент Договірної Роботи',
    status: 'escalated'
  },
  {
    id: 2,
    query: 'Перевірка контрагента ТОВ "Альфа Груп"',
    response: 'Перевірка за базами санкцій не виявила обмежень. Контрагент може бути допущений до укладання договору...',
    date: '02.02.2026',
    time: '10:15',
    risk: 'low',
    department: 'Відділ Комплаєнсу',
    status: 'resolved'
  },
  {
    id: 3,
    query: 'Умови розірвання договору оренди',
    response: 'Відповідно до типового договору оренди, сторона має право розірвати договір з попередженням за 30 днів...',
    date: '01.02.2026',
    time: '16:45',
    risk: 'low',
    department: 'Департамент Договірної Роботи',
    status: 'resolved'
  },
  {
    id: 4,
    query: 'Погодження NDA з іноземним партнером',
    response: 'NDA з іноземними контрагентами потребує додаткової перевірки на відповідність міжнародним санкціям...',
    date: '31.01.2026',
    time: '09:20',
    risk: 'medium',
    department: 'Відділ Комплаєнсу',
    status: 'pending'
  },
  {
    id: 5,
    query: 'Захист авторських прав на ПЗ',
    response: 'Для захисту авторських прав на програмне забезпечення рекомендуємо зареєструвати твір у відповідних органах...',
    date: '30.01.2026',
    time: '11:30',
    risk: 'low',
    department: 'Відділ Інтелектуальної Власності',
    status: 'resolved'
  }
];

const statusConfig = {
  resolved: { icon: CheckCircle, color: 'text-green-600', label: 'Вирішено' },
  pending: { icon: Clock, color: 'text-yellow-600', label: 'В обробці' },
  escalated: { icon: AlertTriangle, color: 'text-red-600', label: 'Ескальовано' }
};

export default function History() {
  const { requestHistory } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('all');

  // Combine mock data with actual history
  const allHistory = [...requestHistory, ...mockHistory];

  const filteredHistory = allHistory.filter(item => {
    const matchesSearch = item.query.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRisk = selectedRisk === 'all' || item.risk === selectedRisk;
    return matchesSearch && matchesRisk;
  });

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <HistoryIcon className="text-blue-600" size={24} />
              Історія запитів
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Перегляд попередніх запитів та відповідей ШІ-асистента
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar size={16} />
            <span>Останні 30 днів</span>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Пошук у історії запитів..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-400" />
            <select
              value={selectedRisk}
              onChange={(e) => setSelectedRisk(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="all">Всі рівні ризику</option>
              <option value="low">Низький ризик</option>
              <option value="medium">Середній ризик</option>
              <option value="high">Високий ризик</option>
            </select>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-4">
          {filteredHistory.length === 0 ? (
            <div className="text-center py-12">
              <HistoryIcon size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Історія запитів порожня</p>
              <p className="text-sm text-gray-400">Почніть діалог з ШІ-асистентом на головній панелі</p>
            </div>
          ) : (
            filteredHistory.map((item) => {
              const risk = riskBadges[item.risk] || riskBadges.low;
              const status = statusConfig[item.status] || statusConfig.resolved;
              const StatusIcon = status.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">"{item.query}"</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{item.response}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${risk.bg} ${risk.text}`}>
                        {risk.label}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {item.date} {item.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Building2 size={14} />
                        {item.department}
                      </span>
                      <span className={`flex items-center gap-1 ${status.color}`}>
                        <StatusIcon size={14} />
                        {status.label}
                      </span>
                    </div>
                    <button className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium">
                      <Eye size={16} />
                      Деталі
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Stats Footer */}
      <div className="bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            Показано {filteredHistory.length} з {allHistory.length} запитів
          </span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-gray-600">{allHistory.filter(h => h.risk === 'low').length} низький</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-yellow-500 rounded-full" />
              <span className="text-gray-600">{allHistory.filter(h => h.risk === 'medium').length} середній</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-red-500 rounded-full" />
              <span className="text-gray-600">{allHistory.filter(h => h.risk === 'high').length} високий</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
