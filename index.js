import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { NotificationProvider } from './context/NotificationContext';
import './index.css';

ReactDOM.render(
    <React.StrictMode>
        <NotificationProvider>
            <App />
        </NotificationProvider>
    </React.StrictMode>,
    document.getElementById('root')
);