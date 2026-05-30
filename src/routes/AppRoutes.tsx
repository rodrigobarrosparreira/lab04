import { Route, Routes } from 'react-router-dom';
import { CategoriesPage } from '../pages/CategoriesPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ContentPage } from '../pages/ContentPage';
import { EnrollmentsPage } from '../pages/EnrollmentsPage';
import { HomePage } from '../pages/HomePage';
import { PlansPage } from '../pages/PlansPage';
import { ProgressPage } from '../pages/ProgressPage';
import { TrailsPage } from '../pages/TrailsPage';
import { UsersPage } from '../pages/UsersPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/categorias" element={<CategoriesPage />} />
      <Route path="/cursos" element={<ContentPage />} />
      <Route path="/trilhas" element={<TrailsPage />} />
      <Route path="/usuarios" element={<UsersPage />} />
      <Route path="/matriculas" element={<EnrollmentsPage />} />
      <Route path="/progresso" element={<ProgressPage />} />
      <Route path="/planos" element={<PlansPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
    </Routes>
  );
}
