import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import PrivateRoute from './components/PrivateRoute';

// Auth Pages
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import VerifyEmail from './pages/Auth/VerifyEmail';

// Event Pages
import EventsList from './pages/Events/EventsList';
import EventDetail from './pages/Events/EventDetail';
import EventForm from './pages/Events/EventForm';

// Category Pages
import CategoriesList from './pages/Categories/CategoriesList';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-email" element={<VerifyEmail />} />

            {/* Event Routes */}
            <Route path="/events" element={<EventsList />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route
              path="/events/create"
              element={
                <PrivateRoute>
                  <EventForm />
                </PrivateRoute>
              }
            />
            <Route
              path="/events/:id/edit"
              element={
                <PrivateRoute>
                  <EventForm />
                </PrivateRoute>
              }
            />

            {/* Category Routes */}
            <Route
              path="/categories"
              element={
                <PrivateRoute>
                  <CategoriesList />
                </PrivateRoute>
              }
            />

            {/* Profile Route */}
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <div className="card">
                    <h1 className="text-3xl font-bold">Perfil</h1>
                    <p className="mt-4 text-gray-600">
                      Página de perfil en construcción...
                    </p>
                  </div>
                </PrivateRoute>
              }
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="card text-center">
                  <h1 className="text-4xl font-bold text-gray-900">404</h1>
                  <p className="mt-4 text-gray-600">Página no encontrada</p>
                </div>
              }
            />
          </Routes>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
