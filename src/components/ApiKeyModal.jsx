import { useState } from 'react';
import { X, Key, AlertCircle, ExternalLink } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function ApiKeyModal() {
  const { isApiKeyModalOpen, setIsApiKeyModalOpen, saveApiKey, apiKey } = useApp();
  const [inputKey, setInputKey] = useState(apiKey);
  const [error, setError] = useState('');

  if (!isApiKeyModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputKey.trim()) {
      setError('Будь ласка, введіть API ключ');
      return;
    }
    if (!inputKey.startsWith('AIza')) {
      setError('Невірний формат API ключа Gemini');
      return;
    }
    saveApiKey(inputKey.trim());
    setError('');
  };

  const handleClose = () => {
    if (apiKey) {
      setIsApiKeyModalOpen(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-white">
            <Key size={24} />
            <h2 className="text-lg font-semibold">Налаштування API Gemini</h2>
          </div>
          {apiKey && (
            <button
              onClick={handleClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <p className="text-gray-600 text-sm mb-4">
              Для роботи з LegalAI Core необхідно ввести ваш API ключ Google Gemini.
              Ключ зберігається локально у вашому браузері.
            </p>
          </div>

          <div>
            <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-1">
              API Ключ Gemini
            </label>
            <input
              type="password"
              id="apiKey"
              value={inputKey}
              onChange={(e) => {
                setInputKey(e.target.value);
                setError('');
              }}
              placeholder="AIza..."
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 text-sm mb-2">Як отримати API ключ?</h3>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>Перейдіть до Google AI Studio</li>
              <li>Увійдіть у свій Google акаунт</li>
              <li>Створіть новий API ключ</li>
              <li>Скопіюйте та вставте ключ вище</li>
            </ol>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm mt-3 font-medium"
            >
              Відкрити Google AI Studio
              <ExternalLink size={14} />
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
          >
            Зберегти ключ
          </button>
        </form>
      </div>
    </div>
  );
}
