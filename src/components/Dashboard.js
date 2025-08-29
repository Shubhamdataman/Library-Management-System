import React, { useContext } from 'react';
import { AuthContext } from '../App';

const Dashboard = () => {
  const { isLoggedIn } = useContext(AuthContext);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Dashboard</h1>
      {isLoggedIn ? (
        <p>Welcome back, user! 🎉</p>
      ) : (
        <p>Please log in to access your dashboard.</p>
      )}
    </div>
  );
};

export default Dashboard;
