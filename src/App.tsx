// App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Blog from './pages/Blog';
import Price from './pages/Price';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/" element={<Blog />} />
        <Route path="/en/blog-en" element={<Blog />} />
        <Route path="/en/blog-en/" element={<Blog />} />
        <Route path="/precio" element={<Price />} />
        <Route path="/precio/" element={<Price />} />
        <Route path="/en/price" element={<Price />} />
        <Route path="/en/price/" element={<Price />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;