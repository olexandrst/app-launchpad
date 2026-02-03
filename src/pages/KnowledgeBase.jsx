import { useState } from 'react';
import {
  BookOpen,
  Search,
  ChevronRight,
  ChevronDown,
  FileText,
  AlertTriangle,
  Shield,
  Scale,
  Building,
  Users,
  Globe,
  Lock,
  Bookmark,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

// Extended policies database
const policiesCategories = [
  {
    id: 'procurement',
    name: 'Закупівлі та Договори',
    icon: FileText,
    color: 'bg-blue-100 text-blue-600',
    policies: [
      {
        id: 'policy-1',
        title: 'Політика закупівель v2.1',
        version: '2.1',
        lastUpdated: '01.01.2026',
        sections: [
          { id: 's1', title: 'Загальні положення', content: 'Ця політика встановлює порядок здійснення закупівель товарів, робіт та послуг для потреб компанії.' },
          { id: 's2', title: 'Порогові суми', content: 'Закупівлі до 50 000 грн - спрощена процедура. Від 50 000 до 200 000 грн - конкурентний відбір. Понад 200 000 грн - тендер.' },
          { id: 's3', title: 'Погодження договорів', content: 'Усі договори на суму понад 100 000 грн підлягають обов\'язковому погодженню юридичним відділом протягом 5 робочих днів.' },
          { id: 's4', title: 'Штрафні санкції', content: 'Стандартний ліміт пені становить 0.1% за день прострочення. Максимальний розмір пені не може перевищувати 10% від суми договору.' }
        ]
      },
      {
        id: 'policy-2',
        title: 'Регламент договірної роботи',
        version: '1.5',
        lastUpdated: '15.12.2025',
        sections: [
          { id: 's1', title: 'Типи договорів', content: 'Компанія використовує типові форми договорів для стандартних операцій: поставки, послуг, оренди, NDA.' },
          { id: 's2', title: 'Етапи погодження', content: 'Ініціатор → Керівник підрозділу → Фінанси → Юридичний відділ → Підписання.' },
          { id: 's3', title: 'Строки погодження', content: 'Стандартний термін погодження - 5 робочих днів. Терміновий режим - 2 робочих дні за погодженням директора.' }
        ]
      }
    ]
  },
  {
    id: 'compliance',
    name: 'Комплаєнс',
    icon: Shield,
    color: 'bg-purple-100 text-purple-600',
    policies: [
      {
        id: 'policy-3',
        title: 'Внутрішній комплаєнс кодекс',
        version: '3.0',
        lastUpdated: '01.11.2025',
        sections: [
          { id: 's1', title: 'Робота з контрагентами', content: 'Перед укладанням договору необхідно провести перевірку контрагента за базами даних санкцій та реєстром боржників.' },
          { id: 's2', title: 'Конфлікт інтересів', content: 'Працівники зобов\'язані повідомляти про потенційний конфлікт інтересів протягом 3 робочих днів з моменту його виникнення.' },
          { id: 's3', title: 'Подарунки та гостинність', content: 'Дозволено приймати подарунки вартістю до 500 грн. Подарунки вищої вартості підлягають реєстрації.' }
        ]
      },
      {
        id: 'policy-4',
        title: 'Антикорупційна політика',
        version: '2.0',
        lastUpdated: '01.10.2025',
        sections: [
          { id: 's1', title: 'Заборонені дії', content: 'Категорично забороняється давати або отримувати хабарі, здійснювати незаконні платежі посадовим особам.' },
          { id: 's2', title: 'Повідомлення про порушення', content: 'Працівники можуть анонімно повідомити про порушення через гарячу лінію або електронну форму на порталі.' }
        ]
      }
    ]
  },
  {
    id: 'data-protection',
    name: 'Захист даних',
    icon: Lock,
    color: 'bg-green-100 text-green-600',
    policies: [
      {
        id: 'policy-5',
        title: 'Положення про захист персональних даних',
        version: '4.1',
        lastUpdated: '01.12.2025',
        sections: [
          { id: 's1', title: 'Обробка персональних даних', content: 'Обробка персональних даних здійснюється виключно за наявності згоди суб\'єкта даних або іншої законної підстави.' },
          { id: 's2', title: 'Зберігання даних', content: 'Термін зберігання персональних даних не може перевищувати 5 років з моменту останнього використання.' },
          { id: 's3', title: 'Права суб\'єктів даних', content: 'Суб\'єкти даних мають право на доступ, виправлення, видалення своїх персональних даних.' }
        ]
      }
    ]
  },
  {
    id: 'hr',
    name: 'Кадрові питання',
    icon: Users,
    color: 'bg-orange-100 text-orange-600',
    policies: [
      {
        id: 'policy-6',
        title: 'Правила внутрішнього трудового розпорядку',
        version: '2.3',
        lastUpdated: '01.09.2025',
        sections: [
          { id: 's1', title: 'Робочий час', content: 'Стандартний робочий день: 09:00-18:00 з перервою на обід 13:00-14:00. Гнучкий графік можливий за погодженням.' },
          { id: 's2', title: 'Відпустки', content: 'Щорічна відпустка складає 24 календарних дні. Додаткова відпустка за ненормований робочий день - до 7 днів.' }
        ]
      }
    ]
  },
  {
    id: 'ip',
    name: 'Інтелектуальна власність',
    icon: Globe,
    color: 'bg-pink-100 text-pink-600',
    policies: [
      {
        id: 'policy-7',
        title: 'Політика у сфері інтелектуальної власності',
        version: '1.2',
        lastUpdated: '15.11.2025',
        sections: [
          { id: 's1', title: 'Службові твори', content: 'Всі результати інтелектуальної діяльності, створені працівниками в рамках трудових обов\'язків, є власністю компанії.' },
          { id: 's2', title: 'Реєстрація прав', content: 'Компанія реєструє торговельні марки та патенти для захисту своїх розробок.' }
        ]
      }
    ]
  }
];

export default function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState(['procurement']);
  const [expandedPolicies, setExpandedPolicies] = useState(['policy-1']);
  const [selectedSection, setSelectedSection] = useState(null);

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const togglePolicy = (policyId) => {
    setExpandedPolicies(prev =>
      prev.includes(policyId)
        ? prev.filter(id => id !== policyId)
        : [...prev, policyId]
    );
  };

  // Filter policies based on search
  const filterPolicies = (policies) => {
    if (!searchQuery) return policies;
    return policies.filter(policy =>
      policy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.sections.some(s =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <BookOpen className="text-blue-600" size={24} />
              База знань
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Внутрішні положення та політики компанії
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">
              {policiesCategories.reduce((acc, cat) => acc + cat.policies.length, 0)} документів
            </span>
          </div>
        </div>
      </header>

      {/* Search */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="relative max-w-2xl">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Пошук у базі знань..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Categories & Policies Tree */}
        <div className="w-96 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-4 space-y-2">
            {policiesCategories.map((category) => {
              const CategoryIcon = category.icon;
              const isExpanded = expandedCategories.includes(category.id);
              const filteredPolicies = filterPolicies(category.policies);

              if (searchQuery && filteredPolicies.length === 0) return null;

              return (
                <div key={category.id} className="rounded-lg overflow-hidden">
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${category.color}`}>
                      <CategoryIcon size={16} />
                    </div>
                    <span className="flex-1 text-left font-medium text-gray-900">
                      {category.name}
                    </span>
                    <span className="text-xs text-gray-400 mr-2">
                      {filteredPolicies.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown size={18} className="text-gray-400" />
                    ) : (
                      <ChevronRight size={18} className="text-gray-400" />
                    )}
                  </button>

                  {/* Policies */}
                  {isExpanded && (
                    <div className="ml-11 border-l border-gray-200">
                      {filteredPolicies.map((policy) => {
                        const isPolicyExpanded = expandedPolicies.includes(policy.id);

                        return (
                          <div key={policy.id}>
                            <button
                              onClick={() => togglePolicy(policy.id)}
                              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 transition-colors text-left"
                            >
                              {isPolicyExpanded ? (
                                <ChevronDown size={14} className="text-gray-400 flex-shrink-0" />
                              ) : (
                                <ChevronRight size={14} className="text-gray-400 flex-shrink-0" />
                              )}
                              <FileText size={14} className="text-gray-400 flex-shrink-0" />
                              <span className="flex-1 text-sm text-gray-700 truncate">
                                {policy.title}
                              </span>
                            </button>

                            {/* Sections */}
                            {isPolicyExpanded && (
                              <div className="ml-7 border-l border-gray-100">
                                {policy.sections.map((section) => (
                                  <button
                                    key={section.id}
                                    onClick={() => setSelectedSection({ policy, section })}
                                    className={`w-full px-3 py-1.5 text-left text-xs hover:bg-blue-50 transition-colors truncate ${
                                      selectedSection?.section.id === section.id
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'text-gray-600'
                                    }`}
                                  >
                                    {section.title}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Content Viewer */}
        <div className="flex-1 overflow-y-auto p-6">
          {selectedSection ? (
            <div className="max-w-3xl">
              {/* Policy Header */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      {selectedSection.policy.title}
                    </h2>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span>Версія: {selectedSection.policy.version}</span>
                      <span>Оновлено: {selectedSection.policy.lastUpdated}</span>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                    <Bookmark size={20} />
                  </button>
                </div>
              </div>

              {/* Section Content */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText size={20} className="text-blue-600" />
                  {selectedSection.section.title}
                </h3>
                <div className="prose prose-sm max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    {selectedSection.section.content}
                  </p>
                </div>

                {/* Related Info */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Пов'язані розділи:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSection.policy.sections
                      .filter(s => s.id !== selectedSection.section.id)
                      .map(s => (
                        <button
                          key={s.id}
                          onClick={() => setSelectedSection({ ...selectedSection, section: s })}
                          className="px-3 py-1 bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 rounded-full text-sm transition-colors"
                        >
                          {s.title}
                        </button>
                      ))}
                  </div>
                </div>
              </div>

              {/* AI Assistant Tip */}
              <div className="mt-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">Потрібна допомога з інтерпретацією?</p>
                    <p className="text-xs text-blue-700 mt-1">
                      Поверніться до головної панелі та запитайте ШІ-асистента про застосування цього положення до вашої конкретної ситуації.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <BookOpen size={64} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">Оберіть розділ для перегляду</p>
                <p className="text-gray-400 text-sm mt-1">
                  Натисніть на категорію та оберіть потрібний документ
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
