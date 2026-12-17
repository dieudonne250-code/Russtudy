import { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext.jsx';
import AppLayout from './components/layout/AppLayout.jsx';

// Each page is downloaded only when it is first opened, keeping the initial load small on mobile data.
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Learn = lazy(() => import('./pages/Learn.jsx'));
const Lesson = lazy(() => import('./pages/Lesson.jsx'));
const Vocabulary = lazy(() => import('./pages/Vocabulary.jsx'));
const Conversations = lazy(() => import('./pages/Conversations.jsx'));
const Conversation = lazy(() => import('./pages/Conversation.jsx'));
const Listening = lazy(() => import('./pages/Listening.jsx'));
const Progress = lazy(() => import('./pages/Progress.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));
const Session = lazy(() => import('./pages/Session.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const Alphabet = lazy(() => import('./pages/Alphabet.jsx'));
const Grammar = lazy(() => import('./pages/Grammar.jsx'));
const GrammarLesson = lazy(() => import('./pages/GrammarLesson.jsx'));
const Verbs = lazy(() => import('./pages/Verbs.jsx'));
const Reading = lazy(() => import('./pages/Reading.jsx'));
const ReadingPassage = lazy(() => import('./pages/ReadingPassage.jsx'));

export default function App() {
  return (
    <ProgressProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="learn" element={<Learn />} />
          <Route path="learn/:lessonId" element={<Lesson />} />
          <Route path="alphabet" element={<Alphabet />} />
          <Route path="grammar" element={<Grammar />} />
          <Route path="grammar/:lessonId" element={<GrammarLesson />} />
          <Route path="verbs" element={<Verbs />} />
          <Route path="reading" element={<Reading />} />
          <Route path="reading/:passageId" element={<ReadingPassage />} />
          <Route path="vocabulary" element={<Vocabulary />} />
          <Route path="conversations" element={<Conversations />} />
          <Route path="conversations/:conversationId" element={<Conversation />} />
          <Route path="listening" element={<Listening />} />
          <Route path="progress" element={<Progress />} />
          <Route path="settings" element={<Settings />} />
          <Route path="session" element={<Session />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}
