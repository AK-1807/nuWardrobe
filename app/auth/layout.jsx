export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <div className="w-1/2 bg-red-100 flex items-center justify-center p-8">
        <div>
          <h2 className="text-3xl font-bold text-blue-800">Welcome to The Souled Store</h2>
          <p className="mt-4 text-blue-700">Please login or register to continue.</p>
        </div>
      </div>
      <div className="w-1/2 flex items-center justify-center bg-white">
        <div className="w-full max-w-md p-6 bg-white shadow-md rounded-md">
          {children}
        </div>
      </div>
    </div>
  );
}
