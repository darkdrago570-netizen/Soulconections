/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Discovery } from './components/Discovery';
import { ChatList } from './components/ChatList';
import { ChatRoom } from './components/ChatRoom';
import { Profile } from './components/Profile';
import { Meetups } from './components/Meetups';
import { Navigation } from './components/Navigation';
import { Layout } from './components/Layout';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <AuthProvider>
            <NotificationProvider>
              <Layout>
                <Routes>
                  <Route path="/" element={<Discovery />} />
                  <Route path="/meetups" element={<Meetups />} />
                  <Route path="/chats" element={<ChatList />} />
                  <Route path="/chat/:id" element={<ChatRoom />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
                <Navigation />
              </Layout>
            </NotificationProvider>
          </AuthProvider>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

