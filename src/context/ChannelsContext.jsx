import React, { createContext, useContext, useState, useEffect } from 'react';

const ChannelsContext = createContext();

export const useChannels = () => useContext(ChannelsContext);

export const ChannelsProvider = ({ children }) => {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchChannels = async () => {
    try {
      const res = await fetch('/api/channels');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setChannels(data);
    } catch (err) {
      console.error('Error fetching channels:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChannels();
  }, []);

  const updateChannel = async (id, updatedData) => {
    setChannels(prev => prev.map(ch => ch.id === id ? { ...ch, ...updatedData } : ch));

    try {
      const res = await fetch('/api/channels', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updatedData }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      console.error('Error updating channel:', err.message);
      fetchChannels();
    }
  };

  const toggleStatus = async (id) => {
    const channel = channels.find(ch => ch.id === id);
    if (!channel) return;

    const newStatus = !channel.is_active;
    setChannels(prev => prev.map(ch => ch.id === id ? { ...ch, is_active: newStatus } : ch));

    try {
      const res = await fetch('/api/channels', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, is_active: newStatus }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      console.error('Error toggling status:', err.message);
      fetchChannels();
    }
  };

  return (
    <ChannelsContext.Provider value={{ channels, updateChannel, toggleStatus, loading }}>
      {children}
    </ChannelsContext.Provider>
  );
};
