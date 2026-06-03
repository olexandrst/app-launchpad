import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/Layout';
import ApiKeyModal from './components/ApiKeyModal';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Documents from './pages/Documents';
import KnowledgeBase from './pages/KnowledgeBase';
import './App.css';

function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="history" element={<History />} />
            <Route path="documents" element={<Documents />} />
            <Route path="knowledge-base" element={<KnowledgeBase />} />
          </Route>
        </Routes>
        <ApiKeyModal />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
