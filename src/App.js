import React, { useState } from 'react';
import Home from './components/Home';
import NewGame from './components/NewGame';
import UmpireView from './components/UmpireView';
import JoinGame from './components/JoinGame';
import SpectatorView from './components/SpectatorView';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [gameData, setGameData] = useState(null);

  const navigate = (to, data = null) => {
    setGameData(data);
    setScreen(to);
  };

  return (
    <div className="app">
      {screen === 'home' && <Home navigate={navigate} />}
      {screen === 'newGame' && <NewGame navigate={navigate} />}
      {screen === 'umpire' && <UmpireView game={gameData} navigate={navigate} />}
      {screen === 'join' && <JoinGame navigate={navigate} />}
      {screen === 'spectator' && <SpectatorView game={gameData} navigate={navigate} />}
    </div>
  );
}
