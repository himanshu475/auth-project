import React, { useState, useEffect } from 'react';

const Dashboard = ({ onLogout }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProtectedData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No token found. Please log in.');
        setLoading(false);
        return;
      }

      try {
        const res = await fetch('http://localhost:3001/api/protected', {
          method: 'GET',
          headers: {
            'x-auth-token': token,
          },
        });

        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.msg || 'Failed to fetch protected data');
        }

        setUserData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProtectedData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    onLogout();
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Welcome to your Dashboard</h2>
      <p>{userData.msg}</p>
      <p>Your User ID is: {userData.userId}</p>
      <button onClick={handleLogout} style={{ marginTop: '20px', padding: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;