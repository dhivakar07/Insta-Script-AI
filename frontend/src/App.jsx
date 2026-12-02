import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import PublicRoute from './components/layout/PublicRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Generator from './pages/Generator';
import SavedScripts from './pages/SavedScripts';
import ScriptHistory from './pages/ScriptHistory';
import ScriptDetail from './pages/ScriptDetail';
import Settings from './pages/Settings';
import HookGenerator from './pages/tools/HookGenerator';
import CaptionGenerator from './pages/tools/CaptionGenerator';
import HashtagGenerator from './pages/tools/HashtagGenerator';
import ScriptRewriter from './pages/tools/ScriptRewriter';
import ScriptShortener from './pages/tools/ScriptShortener';
import IdeaGenerator from './pages/tools/IdeaGenerator';
import Translator from './pages/tools/Translator';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="generate" element={<Generator />} />
            <Route path="saved" element={<SavedScripts />} />
            <Route path="history" element={<ScriptHistory />} />
            <Route path="history/:id" element={<ScriptDetail />} />
            <Route path="settings" element={<Settings />} />
            <Route path="tools/hooks" element={<HookGenerator />} />
            <Route path="tools/captions" element={<CaptionGenerator />} />
            <Route path="tools/hashtags" element={<HashtagGenerator />} />
            <Route path="tools/rewrite" element={<ScriptRewriter />} />
            <Route path="tools/shorten" element={<ScriptShortener />} />
            <Route path="tools/ideas" element={<IdeaGenerator />} />
            <Route path="tools/translate" element={<Translator />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
