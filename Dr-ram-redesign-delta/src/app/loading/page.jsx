'use client'
import { useEffect } from 'react';
import { useRouter } from 'next/router';

const Loading = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
        router.push('/');
      
    }, 9000);

    return () => clearTimeout(timer);
  }, [ router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <h1>Loading...</h1>
    </div>
  );
};

export default Loading;
