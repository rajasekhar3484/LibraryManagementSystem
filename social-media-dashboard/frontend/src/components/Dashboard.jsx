import { useEffect, useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [stats, setStats] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/dashboard')
      .then((res) => setStats(res.data))
      .catch(() => {
        alert('Unauthorized');
        navigate('/');
      });
  }, [navigate]);

  return (
    <div>
      <h2>Your Social Media Stats</h2>
      {stats.map((stat, i) => (
        <div key={i}>
          <h4>{stat.platform}</h4>
          <p>Followers: {stat.followers}</p>
          <p>Likes: {stat.likes}</p>
          <p>Comments: {stat.comments}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
