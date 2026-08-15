import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleMinus = () => {
    if (count > 0) {
      setCount(count - 1);
    } else {
      alert('Cannot be less than 0!');
    }
  };

  const handlePlus = () => {
    setCount(count + 1);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-100">
      <div className="w-80 rounded-2xl bg-white p-8 shadow-xl text-center">
        <h1 className="text-2xl font-bold text-gray-800">{count}</h1>
        <div className="mt-4 flex justify-center space-x-4">
          <button
            onClick={handlePlus}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            + Plus
          </button>
          <button
            onClick={handleMinus}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            - Minus
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;

