import React, { useState } from 'react';
import WeatherModule from './components/WeatherModule';

function App() {
  const [activeTab, setActiveTab] = useState('Weather');
  return (
    <div className="max-w-md mx-auto border p-4 mt-8 rounded shadow">
      <h1 className="text-xl mb-4">InfoHub</h1>
      <div className="flex gap-2 mb-4">
        <button onClick={() => setActiveTab('Weather')} style={{background:activeTab=='Weather'?'#bbb':''}}>Weather</button>
      </div>
      {activeTab === "Weather" && <WeatherModule />}
    </div>
  );
}
export default App;

