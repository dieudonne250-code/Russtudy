import { Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext.jsx';
import AppLayout from './components/layout/AppLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Learn from './pages/Learn.jsx';
import Lesson from './pages/Lesson.jsx';
import Vocabulary from './pages/Vocabulary.jsx';
import Conversations from './pages/Conversations.jsx';
import Conversation from './pages/Conversation.jsx';
import Listening from './pages/Listening.jsx';
import Progress from './pages/Progress.jsx';
import Settings from './pages/Settings.jsx';
import Session from './pages/Session.jsx';
import NotFound from './pages/NotFound.jsx';
import Alphabet from './pages/Alphabet.jsx';
import Grammar from './pages/Grammar.jsx';
import GrammarLesson from './pages/GrammarLesson.jsx';
import Verbs from './pages/Verbs.jsx';
import Reading from './pages/Reading.jsx';
import ReadingPassage from './pages/ReadingPassage.jsx';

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
