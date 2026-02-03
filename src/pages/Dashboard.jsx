import { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  User,
  AlertTriangle,
  FileText,
  Clock,
  Building2,
  ChevronRight,
  RefreshCw,
  Zap,
  Shield,
  Users
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

// Risk Meter Component
function RiskMeter({ assessment }) {
  if (!assessment) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Shield size={16} />
          ОЦІНКА РИЗИКІВ
        </h3>
        <div className="text-center py-8 text-gray-400">
          <Shield size={48} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">Надішліть запит для оцінки ризиків</p>
        </div>
      </div>
    );
  }

  const riskColors = {
    low: { bg: 'bg-green-500', text: 'text-green-600', label: 'LOW' },
    medium: { bg: 'bg-yellow-500', text: 'text-yellow-600', label: 'MED' },
    high: { bg: 'bg-red-500', text: 'text-red-600', label: 'HIGH' }
  };

  const riskLabels = {
    low: 'НИЗЬКИЙ РИЗИК',
    medium: 'СЕРЕДНІЙ РИЗИК',
    high: 'ВИСОКИЙ РИЗИК ВИЯВЛЕНО'
  };

  const color = riskColors[assessment.level];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
        <Shield size={16} />
        ОЦІНКА РИЗИКІВ
      </h3>

      {/* Risk Scale */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>LOW</span>
          <span>MED</span>
          <span>HIGH</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${color.bg} transition-all duration-500`}
            style={{ width: `${assessment.score}%` }}
          />
        </div>
      </div>

      {/* Risk Label */}
      <div className={`text-center py-3 ${assessment.level === 'high' ? 'risk-pulse' : ''}`}>
        <p className={`text-lg font-bold ${color.text}`}>
          {riskLabels[assessment.level]}
        </p>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mt-2 text-center">
        {assessment.description}
      </p>
    </div>
  );
}

// Sources Panel Component
function SourcesPanel({ policies }) {
  if (!policies || policies.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          <FileText size={16} />
          ДЖЕРЕЛА (БАЗА ПОЛОЖЕНЬ)
        </h3>
        <div className="text-center py-6 text-gray-400">
          <FileText size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">Релевантні джерела з\'являться тут</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
        <FileText size={16} />
        ДЖЕРЕЛА (БАЗА ПОЛОЖЕНЬ)
      </h3>
      <div className="space-y-3">
        {policies.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <FileText size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <p className="font-medium text-sm text-gray-900 truncate">
                {item.policy.title}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {item.section.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Similar Requests Panel Component
function SimilarRequestsPanel({ requests }) {
  const statusColors = {
    rejected: 'text-red-600 bg-red-50',
    approved_exception: 'text-yellow-600 bg-yellow-50',
    approved: 'text-green-600 bg-green-50'
  };

  if (!requests || requests.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Clock size={16} />
          СХОЖІ ЗАПИТИ
        </h3>
        <div className="text-center py-6 text-gray-400">
          <Clock size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">Схожі запити з\'являться тут</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
        <Clock size={16} />
        СХОЖІ ЗАПИТИ
      </h3>
      <div className="space-y-3">
        {requests.map((req) => (
          <div
            key={req.id}
            className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <p className="text-sm font-medium text-gray-900 mb-1">"{req.query}"</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">{req.date}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[req.status]}`}>
                {req.statusText}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Smart Dispatch Panel Component
function SmartDispatchPanel({ department }) {
  if (!department) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Zap size={16} />
          SMART DISPATCH ROUTING
        </h3>
        <div className="text-center py-6 text-gray-400">
          <Building2 size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">Маршрутизація буде визначена після запиту</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
        <Zap size={16} />
        SMART DISPATCH ROUTING
      </h3>
      <p className="text-xs text-gray-600 mb-4">
        Оскільки питання стосується договірних умов, у разі ескалації тікет буде автоматично направлено до:
      </p>
      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
          {department.code}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm text-gray-900">{department.name}</p>
          <p className="text-xs text-gray-500">Відповідальний: {department.responsible}</p>
        </div>
        <ChevronRight size={20} className="text-gray-400" />
      </div>
      <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-medium py-2.5 px-4 rounded-lg transition-all flex items-center justify-center gap-2">
        <Users size={18} />
        Створити тікет для юриста
      </button>
    </div>
  );
}

// Chat Message Component
function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 message-appear ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser ? 'bg-blue-100' : 'bg-gradient-to-br from-blue-600 to-purple-600'
        }`}
      >
        {isUser ? (
          <User size={16} className="text-blue-600" />
        ) : (
          <Bot size={16} className="text-white" />
        )}
      </div>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-md'
            : 'bg-white border border-gray-200 text-gray-800 rounded-tl-md shadow-sm'
        }`}
      >
        {message.isError ? (
          <div className="flex items-center gap-2 text-red-600">
            <AlertTriangle size={16} />
            <span className="text-sm">{message.content}</span>
          </div>
        ) : (
          <div className="text-sm whitespace-pre-wrap">{message.content}</div>
        )}
        <div
          className={`text-xs mt-2 flex items-center gap-2 ${
            isUser ? 'text-blue-200' : 'text-gray-400'
          }`}
        >
          <span>
            {message.timestamp.toLocaleTimeString('uk-UA', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
          <span>•</span>
          <span>{isUser ? 'USER' : 'AI MODEL V4.0'}</span>
        </div>
      </div>
    </div>
  );
}

// Typing Indicator
function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
        <Bot size={16} className="text-white" />
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot" />
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot" />
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot" />
        </div>
      </div>
    </div>
  );
}

// Welcome Message
function WelcomeMessage() {
  return (
    <div className="flex gap-3 message-appear">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
        <Bot size={16} className="text-white" />
      </div>
      <div className="max-w-[80%] bg-white border border-gray-200 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
        <p className="text-sm text-gray-800">
          Вітаю, сер. Я ваш юридичний асистент. Я готовий проаналізувати ваші договори або відповісти на питання щодо комплаєнсу. Чим можу допомогти сьогодні?
        </p>
        <div className="text-xs mt-2 text-gray-400 flex items-center gap-2">
          <span>
            {new Date().toLocaleTimeString('uk-UA', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
          <span>•</span>
          <span>AI MODEL V4.0</span>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const {
    messages,
    isLoading,
    sendMessage,
    clearChat,
    currentRiskAssessment,
    relevantPolicies,
    similarRequests,
    suggestedDepartment
  } = useApp();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="text-gray-400">Workspace /</span>
          <span className="text-gray-400">Procurement /</span>
          <span className="font-medium text-gray-900">Contract Review</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-green-600">SYSTEM ONLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-gray-50">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <WelcomeMessage />
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <form onSubmit={handleSubmit} className="relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Опишіть вашу юридичну проблему або запитання..."
                className="w-full px-4 py-3 pr-14 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                rows={1}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Send size={18} />
              </button>
            </form>
            <p className="text-xs text-red-500 mt-2 text-center">
              ШІ-Агент надає рекомендації на основі внутрішніх політик. Для складних питань буде створено тікет.
            </p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-gray-100 border-l border-gray-200 overflow-y-auto p-4 space-y-4">
          <RiskMeter assessment={currentRiskAssessment} />
          <SourcesPanel policies={relevantPolicies} />
          <SimilarRequestsPanel requests={similarRequests} />
          <SmartDispatchPanel department={suggestedDepartment} />

          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors"
            >
              <RefreshCw size={16} />
              <span className="text-sm">Очистити чат</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
