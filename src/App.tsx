/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ExploreScreen from './screens/ExploreScreen';
import EventDetailScreen from './screens/EventDetailScreen';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/explore" replace />} />
          <Route path="/explore" element={<ExploreScreen />} />
          <Route path="/event/:id" element={<EventDetailScreen />} />
          <Route path="/tickets" element={<div className="p-10 text-center">Tickets Screen (Coming Soon)</div>} />
          <Route path="/profile" element={<div className="p-10 text-center">Profile Screen (Coming Soon)</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}
