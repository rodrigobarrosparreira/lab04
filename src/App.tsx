import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import { Nav } from './components/ui/Nav';
import { PlatformProvider } from './services/platformService';

export default function App() {
  return (
    <BrowserRouter>
      <PlatformProvider>
        <div className="min-vh-100 bg-light">
          <Nav />
          <AppRoutes />
        </div>
      </PlatformProvider>
    </BrowserRouter>
  );
}
