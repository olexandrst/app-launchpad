import { useState } from 'react';
import {
  FileText,
  Upload,
  Search,
  Filter,
  Folder,
  File,
  Download,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  Plus
} from 'lucide-react';

// Mock documents data
const mockDocuments = [
  {
    id: 1,
    name: 'Договір поставки №2024-001',
    type: 'contract',
    status: 'approved',
    date: '15.01.2026',
    size: '245 KB',
    department: 'Закупівлі'
  },
  {
    id: 2,
    name: 'NDA - Vendor X',
    type: 'nda',
    status: 'pending',
    date: '28.01.2026',
    size: '128 KB',
    department: 'Партнерства'
  },
  {
    id: 3,
    name: 'Додаткова угода №3 до договору оренди',
    type: 'amendment',
    status: 'approved',
    date: '05.02.2026',
    size: '89 KB',
    department: 'Адміністрація'
  },
  {
    id: 4,
    name: 'Акт виконаних робіт Q4-2025',
    type: 'act',
    status: 'approved',
    date: '10.01.2026',
    size: '156 KB',
    department: 'Фінанси'
  },
  {
    id: 5,
    name: 'Ліцензійна угода - ПЗ CRM',
    type: 'license',
    status: 'review',
    date: '01.02.2026',
    size: '312 KB',
    department: 'IT'
  }
];

const documentTypes = {
  contract: { label: 'Договір', color: 'bg-blue-100 text-blue-700' },
  nda: { label: 'NDA', color: 'bg-purple-100 text-purple-700' },
  amendment: { label: 'Додаткова угода', color: 'bg-green-100 text-green-700' },
  act: { label: 'Акт', color: 'bg-orange-100 text-orange-700' },
  license: { label: 'Ліцензія', color: 'bg-pink-100 text-pink-700' }
};

const statusConfig = {
  approved: { icon: CheckCircle, color: 'text-green-600', label: 'Затверджено' },
  pending: { icon: Clock, color: 'text-yellow-600', label: 'Очікує' },
  review: { icon: AlertCircle, color: 'text-blue-600', label: 'На перевірці' }
};

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const filteredDocs = mockDocuments.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || doc.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <FileText className="text-blue-600" size={24} />
              Мої документи
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Документи, надіслані на юридичну перевірку
            </p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            <Upload size={18} />
            Завантажити документ
          </button>
        </div>
      </header>

      {/* Quick Stats */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Folder className="text-blue-600" size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{mockDocuments.length}</p>
                <p className="text-sm text-gray-500">Всього документів</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-green-600" size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {mockDocuments.filter(d => d.status === 'approved').length}
                </p>
                <p className="text-sm text-gray-500">Затверджено</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="text-yellow-600" size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {mockDocuments.filter(d => d.status === 'pending').length}
                </p>
                <p className="text-sm text-gray-500">Очікують</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="text-blue-600" size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {mockDocuments.filter(d => d.status === 'review').length}
                </p>
                <p className="text-sm text-gray-500">На перевірці</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Пошук документів..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-400" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="all">Всі типи</option>
              <option value="contract">Договори</option>
              <option value="nda">NDA</option>
              <option value="amendment">Додаткові угоди</option>
              <option value="act">Акти</option>
              <option value="license">Ліцензії</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents List */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Документ
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Тип
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Дата
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Підрозділ
                </th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Дії
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredDocs.map((doc) => {
                const type = documentTypes[doc.type];
                const status = statusConfig[doc.status];
                const StatusIcon = status.icon;

                return (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <File size={20} className="text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900">{doc.name}</p>
                          <p className="text-xs text-gray-500">{doc.size}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${type.color}`}>
                        {type.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center gap-1 ${status.color}`}>
                        <StatusIcon size={14} />
                        <span className="text-sm">{status.label}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {doc.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {doc.department}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                          <Eye size={18} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                          <Download size={18} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredDocs.length === 0 && (
          <div className="text-center py-12">
            <FileText size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">Документи не знайдено</p>
          </div>
        )}
      </div>

      {/* Upload Drop Zone */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
          <Plus size={24} className="mx-auto text-gray-400 mb-2" />
          <p className="text-sm text-gray-600">
            Перетягніть файли сюди або <span className="text-blue-600 font-medium">натисніть для вибору</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX до 10 MB</p>
        </div>
      </div>
    </div>
  );
}
