import React, { useState, useEffect } from 'react';
import axios from 'axios';

const WeatherModule = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setIsLoading(true);
    axios.get('/api/weather')
      .then(res => { setData(res.data); setIsLoading(false); })
      .catch(e => {
        setError(e.response?.data?.error || "Unknown error");
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="p-4">
      <h2>Weather Information</h2>
      {isLoading && <p>Loading...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {data && (
        <div>
          <p>City: {data.city}</p>
          <p>Temperature: {data.temp} °C</p>
          <p>Condition: {data.description}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherModule;

