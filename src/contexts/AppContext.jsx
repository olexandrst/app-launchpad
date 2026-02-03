import { createContext, useContext, useState, useCallback } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

const AppContext = createContext(null);

// Mock data for internal policies
const POLICIES_DATABASE = [
  {
    id: 'policy-1',
    title: 'Політика закупівель v2.1',
    sections: [
      { id: 'section-4', title: 'Розділ 4: Штрафні санкції', content: 'Стандартний ліміт пені становить 0.1% за день прострочення. Максимальний розмір пені не може перевищувати 10% від суми договору.' },
      { id: 'section-5', title: 'Розділ 5: Порядок укладання договорів', content: 'Усі договори на суму понад 100 000 грн підлягають обов\'язковому погодженню юридичним відділом.' }
    ]
  },
  {
    id: 'policy-2',
    title: 'Внутрішній комплаєнс кодекс',
    sections: [
      { id: 'compliance-1', title: 'Робота з контрагентами', content: 'Перед укладанням договору необхідно провести перевірку контрагента за базами даних санкцій.' },
      { id: 'compliance-2', title: 'Конфлікт інтересів', content: 'Працівники зобов\'язані повідомляти про потенційний конфлікт інтересів.' }
    ]
  },
  {
    id: 'policy-3',
    title: 'Положення про захист персональних даних',
    sections: [
      { id: 'gdpr-1', title: 'Обробка персональних даних', content: 'Обробка персональних даних здійснюється виключно за наявності згоди суб\'єкта даних.' },
      { id: 'gdpr-2', title: 'Зберігання даних', content: 'Термін зберігання персональних даних не може перевищувати 5 років з моменту останнього використання.' }
    ]
  },
  {
    id: 'policy-4',
    title: 'Регламент договірної роботи',
    sections: [
      { id: 'contract-1', title: 'Типи договорів', content: 'Компанія використовує типові форми договорів для стандартних операцій.' },
      { id: 'contract-2', title: 'Погодження договорів', content: 'Договори погоджуються профільними підрозділами протягом 5 робочих днів.' }
    ]
  }
];

// Mock similar requests
const SIMILAR_REQUESTS_DATABASE = [
  {
    id: 'req-1',
    query: 'Штрафи для постачальників IT послуг',
    date: '12.01.2025',
    status: 'rejected',
    statusText: 'Відхилено (High Risk)',
    risk: 'high'
  },
  {
    id: 'req-2',
    query: 'Пеня понад 0.3% для ТОВ "Вектор"',
    date: '05.01.2025',
    status: 'approved_exception',
    statusText: 'Погоджено як виняток',
    risk: 'medium'
  },
  {
    id: 'req-3',
    query: 'Умови розірвання договору оренди',
    date: '28.12.2024',
    status: 'approved',
    statusText: 'Затверджено',
    risk: 'low'
  },
  {
    id: 'req-4',
    query: 'Терміни відповідальності постачальника',
    date: '20.12.2024',
    status: 'approved',
    statusText: 'Затверджено',
    risk: 'low'
  }
];

// Departments for routing
const DEPARTMENTS = [
  { id: 'legal-contract', name: 'Департамент Договірної Роботи', responsible: 'Старший юрист', code: 'ЮД' },
  { id: 'legal-compliance', name: 'Відділ Комплаєнсу', responsible: 'Комплаєнс офіцер', code: 'КО' },
  { id: 'legal-litigation', name: 'Департамент Судової Роботи', responsible: 'Провідний юрист', code: 'СР' },
  { id: 'legal-ip', name: 'Відділ Інтелектуальної Власності', responsible: 'IP юрист', code: 'ІВ' }
];

// Recent tickets
const RECENT_TICKETS = [
  { id: 402, title: 'NDA Review - Vendor X', status: 'completed' },
  { id: 399, title: 'Tax Compliance Q3', status: 'pending' },
  { id: 395, title: 'Ліцензійна угода - ПЗ', status: 'in_progress' },
  { id: 391, title: 'Договір оренди офісу', status: 'completed' }
];

export function AppProvider({ children }) {
  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(!localStorage.getItem('gemini_api_key'));
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentRiskAssessment, setCurrentRiskAssessment] = useState(null);
  const [relevantPolicies, setRelevantPolicies] = useState([]);
  const [similarRequests, setSimilarRequests] = useState([]);
  const [suggestedDepartment, setSuggestedDepartment] = useState(null);
  const [requestHistory, setRequestHistory] = useState([]);
  const [currentUser] = useState({
    name: 'Олексій Іваненко',
    department: 'Департамент Закупівель',
    accessLevel: 'Non-Legal Personnel Access'
  });

  const saveApiKey = useCallback((key) => {
    setApiKey(key);
    localStorage.setItem('gemini_api_key', key);
    setIsApiKeyModalOpen(false);
  }, []);

  const clearApiKey = useCallback(() => {
    setApiKey('');
    localStorage.removeItem('gemini_api_key');
    setIsApiKeyModalOpen(true);
  }, []);

  // Find relevant policies based on query
  const findRelevantPolicies = useCallback((query) => {
    const lowerQuery = query.toLowerCase();
    const relevant = [];

    POLICIES_DATABASE.forEach(policy => {
      policy.sections.forEach(section => {
        if (
          section.title.toLowerCase().includes(lowerQuery) ||
          section.content.toLowerCase().includes(lowerQuery) ||
          policy.title.toLowerCase().includes(lowerQuery) ||
          lowerQuery.includes('пеня') && policy.title.includes('закупівель') ||
          lowerQuery.includes('штраф') && policy.title.includes('закупівель') ||
          lowerQuery.includes('комплаєнс') && policy.title.includes('комплаєнс') ||
          lowerQuery.includes('контрагент') && policy.title.includes('комплаєнс') ||
          lowerQuery.includes('договір') && (policy.title.includes('договірної') || policy.title.includes('закупівель')) ||
          lowerQuery.includes('персональн') && policy.title.includes('персональних')
        ) {
          if (!relevant.find(r => r.policy.id === policy.id && r.section.id === section.id)) {
            relevant.push({ policy, section });
          }
        }
      });
    });

    return relevant.slice(0, 3);
  }, []);

  // Find similar requests
  const findSimilarRequests = useCallback((query) => {
    const lowerQuery = query.toLowerCase();
    return SIMILAR_REQUESTS_DATABASE.filter(req => {
      const reqLower = req.query.toLowerCase();
      return (
        reqLower.includes(lowerQuery.split(' ')[0]) ||
        (lowerQuery.includes('пеня') && reqLower.includes('пеня')) ||
        (lowerQuery.includes('штраф') && reqLower.includes('штраф')) ||
        (lowerQuery.includes('договір') && reqLower.includes('договір')) ||
        (lowerQuery.includes('постачальник') && reqLower.includes('постачальник'))
      );
    }).slice(0, 4);
  }, []);

  // Determine department for routing
  const determineDepartment = useCallback((query) => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('суд') || lowerQuery.includes('позов') || lowerQuery.includes('арбітраж')) {
      return DEPARTMENTS.find(d => d.id === 'legal-litigation');
    }
    if (lowerQuery.includes('комплаєнс') || lowerQuery.includes('санкц') || lowerQuery.includes('перевірка')) {
      return DEPARTMENTS.find(d => d.id === 'legal-compliance');
    }
    if (lowerQuery.includes('патент') || lowerQuery.includes('авторськ') || lowerQuery.includes('торгов')) {
      return DEPARTMENTS.find(d => d.id === 'legal-ip');
    }
    return DEPARTMENTS.find(d => d.id === 'legal-contract');
  }, []);

  // Assess risk based on query and response
  const assessRisk = useCallback((query, response) => {
    const lowerQuery = query.toLowerCase();
    const lowerResponse = response.toLowerCase();

    // High risk indicators
    if (
      (lowerQuery.includes('пеня') && (lowerQuery.includes('0.5') || lowerQuery.includes('0.4') || lowerQuery.includes('0.3'))) ||
      lowerResponse.includes('високий ризик') ||
      lowerResponse.includes('не рекомендовано') ||
      lowerResponse.includes('перевищує допустимий')
    ) {
      return {
        level: 'high',
        score: 85,
        description: 'Запропоновані умови перевищують допустимий поріг. Це створює фінансовий ризик.',
        recommendation: 'Не рекомендовано'
      };
    }

    // Medium risk indicators
    if (
      lowerQuery.includes('виняток') ||
      lowerResponse.includes('потребує погодження') ||
      lowerResponse.includes('додаткова перевірка')
    ) {
      return {
        level: 'medium',
        score: 55,
        description: 'Запит потребує додаткового розгляду та погодження.',
        recommendation: 'Потребує розгляду'
      };
    }

    // Low risk
    return {
      level: 'low',
      score: 20,
      description: 'Запит відповідає внутрішнім політикам.',
      recommendation: 'Рекомендовано'
    };
  }, []);

  const sendMessage = useCallback(async (content) => {
    if (!apiKey) {
      setIsApiKeyModalOpen(true);
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Find relevant context
    const policies = findRelevantPolicies(content);
    setRelevantPolicies(policies);

    const similar = findSimilarRequests(content);
    setSimilarRequests(similar);

    const department = determineDepartment(content);
    setSuggestedDepartment(department);

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      // Build context from policies
      const policyContext = policies.map(p =>
        `${p.policy.title} - ${p.section.title}: ${p.section.content}`
      ).join('\n');

      const systemPrompt = `Ти - юридичний ШІ-асистент для внутрішніх клієнтів компанії. Відповідай українською мовою.

Твоя роль:
- Надавати консультації з питань, з якими зазвичай звертаються до юридичної служби
- Оцінювати ризики та комплаєнс питання
- Посилатися на внутрішні положення компанії

Релевантні внутрішні положення:
${policyContext || 'Немає специфічних положень для цього запиту.'}

Правила відповіді:
1. Завжди посилайся на конкретні положення, якщо вони релевантні
2. Оцінюй ризики (низький/середній/високий)
3. Надавай чіткі рекомендації
4. Якщо питання виходить за межі твоєї компетенції, рекомендуй звернутися до профільного юриста
5. Будь професійним та стислим

Відповідай структуровано, використовуючи markdown форматування.`;

      const result = await model.generateContent([
        { text: systemPrompt },
        { text: `Запит користувача: ${content}` }
      ]);

      const response = result.response.text();

      // Assess risk
      const risk = assessRisk(content, response);
      setCurrentRiskAssessment(risk);

      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        risk
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Add to history
      setRequestHistory(prev => [{
        id: Date.now(),
        query: content,
        response: response.substring(0, 100) + '...',
        date: new Date().toLocaleDateString('uk-UA'),
        risk: risk.level,
        department: department?.name
      }, ...prev].slice(0, 50));

    } catch (error) {
      console.error('Gemini API error:', error);

      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: `Помилка при обробці запиту: ${error.message}. Перевірте правильність API ключа.`,
        timestamp: new Date(),
        isError: true
      };

      setMessages(prev => [...prev, errorMessage]);
      setCurrentRiskAssessment(null);
    } finally {
      setIsLoading(false);
    }
  }, [apiKey, findRelevantPolicies, findSimilarRequests, determineDepartment, assessRisk]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setCurrentRiskAssessment(null);
    setRelevantPolicies([]);
    setSimilarRequests([]);
    setSuggestedDepartment(null);
  }, []);

  const value = {
    // State
    apiKey,
    isApiKeyModalOpen,
    messages,
    isLoading,
    currentRiskAssessment,
    relevantPolicies,
    similarRequests,
    suggestedDepartment,
    requestHistory,
    currentUser,

    // Data
    policies: POLICIES_DATABASE,
    departments: DEPARTMENTS,
    recentTickets: RECENT_TICKETS,

    // Actions
    saveApiKey,
    clearApiKey,
    setIsApiKeyModalOpen,
    sendMessage,
    clearChat
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
