import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './utils/auth';
import { MainLayout } from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { 
  Home, Login, Signup, CustomerDashboard, MedicineSearch,
  PharmacySearch, SavedMedicines, SearchHistory, MedicalDashboard,
  PharmacyProfile, ManageStock 
} from './pages';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            
            {/* Customer Routes */}
            <Route 
              path="customer/dashboard" 
              element={<ProtectedRoute allowedRoles={['customer']}><CustomerDashboard /></ProtectedRoute>} 
            />
            <Route 
              path="medicine/search" 
              element={<ProtectedRoute allowedRoles={['customer']}><MedicineSearch /></ProtectedRoute>} 
            />
            <Route 
              path="pharmacy/search" 
              element={<ProtectedRoute allowedRoles={['customer']}><PharmacySearch /></ProtectedRoute>} 
            />
            <Route 
              path="medicines/saved" 
              element={<ProtectedRoute allowedRoles={['customer']}><SavedMedicines /></ProtectedRoute>} 
            />
            <Route 
              path="medicines/history" 
              element={<ProtectedRoute allowedRoles={['customer']}><SearchHistory /></ProtectedRoute>} 
            />
            
            {/* Medical Store Routes */}
            <Route 
              path="medical/dashboard" 
              element={<ProtectedRoute allowedRoles={['medical']}><MedicalDashboard /></ProtectedRoute>} 
            />
            <Route 
              path="medical/profile" 
              element={<ProtectedRoute allowedRoles={['medical']}><PharmacyProfile /></ProtectedRoute>} 
            />
            <Route 
              path="medical/stock" 
              element={<ProtectedRoute allowedRoles={['medical']}><ManageStock /></ProtectedRoute>} 
            />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
