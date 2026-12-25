import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Loader from './components/Loader';

import Browse from './pages/Browse';
import Home from './pages/Home';
import RecipePage from './pages/RecipePage';
import PublishRecipe from './pages/PublishRecipe';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import SignUp from './pages/SignUp';

import { AuthProvider } from './context/AuthContext';

import './css/style.css';
import User from './pages/User';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="recipes" element={<Browse />} />
            <Route path="recipes/:id" element={<RecipePage />} />
            <Route path="recipes/loader" element={<Loader />} />

            <Route element={<ProtectedRoute />}>
              <Route path="publish" element={<PublishRecipe />} />
              <Route path="edit/:id" element={<PublishRecipe />} />
              <Route path="user/me" element={<User />} />
            </Route>

            <Route path="user/:id" element={<User />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<SignUp />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
