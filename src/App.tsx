import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { isGithubConfigured } from './config/github';
import { ConfigError } from './pages/ConfigError';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Post from './pages/Post';

export default function App() {
  if (!isGithubConfigured) {
    return <ConfigError />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:number" element={<Post />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
