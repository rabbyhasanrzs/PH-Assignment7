import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FriendDetails from './pages/FriendDetails';
import Timeline from './pages/Timeline';
import Stats from './pages/Stats';
import NotFound from './pages/NotFound';

function App() {
  const [friends, setFriends] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/friends.json')
      .then(res => res.json())
      .then(data => {
        setFriends(data);
        setTimeout(() => setLoading(false), 800); // Simulate loading animation
      });
  }, []);

  const addTimelineEntry = (entry) => {
    setTimeline([entry, ...timeline]);
    toast.success(`Interaction with ${entry.friendName} logged!`);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home friends={friends} loading={loading} />} />
            <Route path="/friend/:id" element={<FriendDetails friends={friends} addEntry={addTimelineEntry} />} />
            <Route path="/timeline" element={<Timeline timeline={timeline} />} />
            <Route path="/stats" element={<Stats timeline={timeline} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer position="bottom-right" autoClose={2000} />
      </div>
    </BrowserRouter>
  );
}

export default App;