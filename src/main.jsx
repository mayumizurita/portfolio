import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LayoutA from './LayoutA.jsx';
import LayoutB from './LayoutB.jsx';
import './styles.css';

const Layout = document.body.dataset.layout === 'a' ? LayoutA : LayoutB;
createRoot(document.getElementById('root')).render(<StrictMode><Layout /></StrictMode>);
