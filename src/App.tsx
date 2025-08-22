import { Routes, Route } from 'react-router-dom';
import PageLayout from './pages/layout';
import MainPage from './pages/MainPage';
import KhmerPage from './pages/KhmerPage';
import EnglishPage from './pages/EnglishPage';

function App() {

  return (
    <div className="w-full min-h-screen bg-gray-100">
      {/* Routes must be rendered inside the app's JSX so Link works */}
      <PageLayout>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/khmer" element={<KhmerPage />} />
          <Route path="/english" element={<EnglishPage />} />
          {/* other routes */}
        </Routes>
      </PageLayout>
    </div>
  )
}

export default App
