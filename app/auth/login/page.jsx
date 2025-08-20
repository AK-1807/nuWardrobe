import { Suspense } from 'react';
import LoginPage from './LoginPage'; // assuming your component is in the same folder

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginPage />
    </Suspense>
  );
}