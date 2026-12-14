import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Browse from './pages/Browse';
import Home from './pages/Home';
import RecipePage from './pages/RecipePage';
import PublishRecipe from './pages/PublishRecipe';

import './css/style.css';
import Loader from './components/Loader';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="recipes" element={<Browse />} />
          <Route path="recipes/:id" element={<RecipePage />} />
          <Route path="publish" element={<PublishRecipe />} />
          <Route path="recipes/loader" element={<Loader />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
