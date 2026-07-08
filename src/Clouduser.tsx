import React, { useState, useEffect } from 'react';

interface HourlyData {
  time: string[];
  temperature_2m: number[];
}

interface WeatherResponse {
  hourly: HourlyData;
}

interface CleanHourlyItem {
  time: string;
  temperature: number;
}

export const CloudUser: React.FC = () => {
  const [weatherData, setWeatherData] = useState<CleanHourlyItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (): Promise<void> => {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=9.03&longitude=38.74&hourly=temperature_2m';
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Error: ${response.status}`);
      
      const data: WeatherResponse = await response.json();
      const formattedData: CleanHourlyItem[] = data.hourly.time.map((timeStr, index) => ({
        time: new Date(timeStr).toLocaleString('en-US', { hour: 'numeric', day: 'numeric', month: 'short' }),
        temperature: data.hourly.temperature_2m[index]
      }));

      setWeatherData(formattedData.slice(0, 12));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'problem exsit');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  if (loading) return <div style={{ padding: '20px' }}>⏳ loading...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>⚠️ error: {error}</div>;

  return (
    <div style={{
      maxWidth: '800px',
      margin: '40px auto',
      padding: '24px',
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      backgroundColor: '#f8fafc',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
    }}>
      {}
      <div style={{
        textAlign: 'center',
        marginBottom: '32px',
        borderBottom: '2px solid #e2e8f0',
        paddingBottom: '16px'
      }}>
        <h1 style={{ color: '#1e293b', fontSize: '28px', margin: '0 0 8px 0' }}>🌤️ Weather Forecast</h1>
        <p style={{ color: '#64748b', margin: '0', fontSize: '15px' }}>CloudUser API Consumer Project</p>
      </div>

      {}
      <div style={{
        display: 'grid',
        gap: '16px',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))'
      }}>
        {weatherData.map((item, index) => (
          <div 
            key={index} 
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
            }}
          >
            {/* time and date */}
            <div style={{ 
              color: '#94a3b8', 
              fontSize: '13px', 
              fontWeight: '600',
              textTransform: 'uppercase',
              marginBottom: '12px' 
            }}>
              {item.time}
            </div>

            {/* temprature degree*/}
            <div style={{ 
              fontSize: '32px', 
              fontWeight: 'bold', 
              color: '#0f172a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px'
            }}>
              {item.temperature}
              <span style={{ fontSize: '20px', color: '#38bdf8', fontWeight: '500' }}>°C</span>
            </div>

            {}
            <div style={{ 
              marginTop: '12px', 
              fontSize: '13px', 
              color: item.temperature > 20 ? '#f59e0b' : '#3b82f6',
              backgroundColor: item.temperature > 20 ? '#fef3c7' : '#dbeafe',
              padding: '4px 8px',
              borderRadius: '20px',
              display: 'inline-block',
              fontWeight: '500'
            }}>
              {item.temperature > 20 ? '☀️ Warm' : '🍃 Cool'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};