import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './routes/HomePage';
import { NewsPage } from './routes/NewsPage';
import { PerfPage } from './routes/PerfPage';
import { SmmPage } from './routes/SmmPage';
import { ProductsPage } from './routes/ProductsPage';
import { CreatorsPage } from './routes/CreatorsPage';
import { ResearchPage } from './routes/ResearchPage';
import { GeneratorModal } from './routes/GeneratorModal';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/perf" element={<PerfPage />} />
          <Route path="/smm" element={<SmmPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/creators" element={<CreatorsPage />} />
          <Route path="/research" element={<ResearchPage />} />
        </Route>
      </Routes>
      
      {/* Generator Modal as Route */}
      <Routes>
        <Route path="/generator/:postId?" element={<GeneratorModal />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
