import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { LMSProvider } from './context/LMSContext.tsx';

createRoot(document.getElementById('root')!).render(
  <LMSProvider>
    <App />
  </LMSProvider>
);

