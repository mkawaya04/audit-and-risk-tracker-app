import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AllActions from './pages/AllActions';
import AddAction from './pages/AddAction';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="actions" element={<AllActions />} />
        <Route path="add-action" element={<AddAction />} />
      </Route>
    </Routes>
  );
}