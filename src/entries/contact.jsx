import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/paystack.css';
import { ContactPage } from '../pages/ContactPage';

createRoot(document.getElementById('root')).render(<ContactPage />);
