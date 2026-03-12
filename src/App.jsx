import React, { useEffect } from 'react';
import Layout from './layout/Layout';
import EmergencyProvider from './state/EmergencyProvider';
import { RouterProvider } from 'react-router-dom';
import router from './routes/router';

function App() {

  return (
    <EmergencyProvider>
      <RouterProvider router={router} />
    </ EmergencyProvider>
  );
}

export default App;