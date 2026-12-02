import { Route, Routes } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';
import ContentPage from '../pages/ContentPage';
import Home from '../pages/Home';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<ContentPage />} />
      </Route>
    </Routes>
  );
}

export default App;
