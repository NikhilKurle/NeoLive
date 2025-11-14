import React, { createContext, useState, useCallback } from 'react';

export const StreamContext = createContext();

export const StreamProvider = ({ children }) => {
  const [platform, setPlatform] = useState(null);
  const [username, setUsername] = useState('');
  const [viewerCount, setViewerCount] = useState(50);
  const [isLive, setIsLive] = useState(false);

  const initializeStream = useCallback((plt, uname, viewers) => {
    setPlatform(plt);
    setUsername(uname);
    setViewerCount(viewers);
    setIsLive(true);
  }, []);

  const endStream = useCallback(() => {
    setIsLive(false);
  }, []);

  return (
    <StreamContext.Provider
      value={{
        platform,
        username,
        viewerCount,
        isLive,
        initializeStream,
        endStream,
        setPlatform,
        setUsername,
        setViewerCount,
      }}
    >
      {children}
    </StreamContext.Provider>
  );
};