import { Route, Routes } from 'react-router'
import { completePath, pages } from './data/lesson'
import { ApologiesPage } from './pages/ApologiesPage'
import { CompletePage } from './pages/CompletePage'
import { MatchingPage } from './pages/MatchingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { QuizPage } from './pages/QuizPage'
import { UnjumblePage } from './pages/UnjumblePage'
import { VideoPage } from './pages/VideoPage'
import { VocabularyPage } from './pages/VocabularyPage'
import { WelcomePage } from './pages/WelcomePage'

export function App() {
  return (
    <Routes>
      <Route path={pages.welcome.path} element={<WelcomePage />} />
      <Route path={pages.matching.path} element={<MatchingPage />} />
      <Route path={pages.video.path} element={<VideoPage />} />
      <Route path={pages.quiz.path} element={<QuizPage />} />
      <Route path={pages.vocabulary.path} element={<VocabularyPage />} />
      <Route path={pages.apologies.path} element={<ApologiesPage />} />
      <Route path={pages.unjumble.path} element={<UnjumblePage />} />
      <Route path={completePath} element={<CompletePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
