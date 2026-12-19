import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/paystack.css';
import { ServicesPage } from '../pages/ServicesPage';

createRoot(document.getElementById('root')).render(<ServicesPage />);
