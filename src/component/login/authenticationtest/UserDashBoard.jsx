import { useEffect, useState } from 'react';
import { fetchWrapper } from '../utils/fetchWrapper';

export const UserDashboard = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const getAdminData = async () => {
      try {
        const resText = await fetchWrapper.get(
          'http://localhost:8080/api/user/test/user',
        );
        setMessage(resText);
      } catch (error) {
        console.error('접근 거부됨', error);
      }
    };

    getAdminData();
  }, []);

  return (
    <div>
      <h2>유저 대시보드</h2>
      <p>서버 응답: {message}</p>
    </div>
  );
};
