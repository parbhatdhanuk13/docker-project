
import { useEffect, useState } from 'react';
import api from './axiosInstance/axiosInstance';

const App = () => {
  const [data, setData] = useState([]);
  const fetchData = async () => {
      try {
        const response = await api.get('/users');
        setData(response.data.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      {data?.map(item => (
        <div key={item?.id}>{item?.id}. {item?.name}</div>
      ))}
    </div>
  )
}

export default App