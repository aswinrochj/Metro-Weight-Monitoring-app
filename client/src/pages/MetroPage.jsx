import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MetroPage = () => {
  const [line, setLine] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [weights, setWeights] = useState([]);
  const [times, setTimes] = useState(['10:00', '10:15', '10:30']);
  const navigate = useNavigate();

  // Redirect to login if token is missing
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/');
  }, [navigate]);

  const fetchWeights = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:5000/api/metro/${line}/${selectedTime}/weights`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setWeights(res.data.weights);
    } catch (err) {
      alert(err.response?.data?.message || 'Error fetching weights');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={handleLogout} style={{ float: 'right', marginBottom: '10px' }}>Logout</button>
      <h2>Select Metro Line</h2>
      <div style={{ marginBottom: '10px' }}>
        <button
          onClick={() => {
            setLine('Blue');
            setSelectedTime('');
            setWeights([]);
          }}
          style={{ backgroundColor: line === 'Blue' ? '#cceeff' : '' }}
        >
          Blue
        </button>
        <button
          onClick={() => {
            setLine('Green');
            setSelectedTime('');
            setWeights([]);
          }}
          style={{ marginLeft: '10px', backgroundColor: line === 'Green' ? '#ccffcc' : '' }}
        >
          Green
        </button>
      </div>

      {line && (
        <>
          <h3>Available Times for {line} Line:</h3>
          <div style={{ marginBottom: '10px' }}>
            {times.map(time => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                style={{
                  marginRight: '10px',
                  backgroundColor: selectedTime === time ? '#ffe0b3' : ''
                }}
              >
                {time}
              </button>
            ))}
          </div>
        </>
      )}

      {selectedTime && (
        <>
          <p>Selected Time: <strong>{selectedTime}</strong></p>
          <button onClick={fetchWeights}>Get Weights</button>
        </>
      )}

      {weights.length > 0 && (
        <div style={{ display: 'flex', marginTop: '20px' }}>
          {weights.map((w, i) => (
            <div key={i} style={{
              border: '1px solid gray',
              padding: '10px',
              marginRight: '10px',
              width: '80px',
              textAlign: 'center',
              backgroundColor: '#f0f0f0',
              borderRadius: '8px'
            }}>
              <p><strong>Comp {i + 1}</strong></p>
              <p>{w} Tons</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MetroPage;
