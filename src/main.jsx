import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import LayoutA from './LayoutA.jsx';
import LayoutB from './LayoutB.jsx';
import './styles.css';

const Layout = document.body.dataset.layout === 'a' ? LayoutA : LayoutB;
createRoot(document.getElementById('root')).render(<StrictMode><Layout /></StrictMode>);
