import React from 'react';
import Empty from '../library/components/Empty';

function Emptysection({ children }) {
  return (
    <Empty className="bg-black w-full h-screen flex items-center justify-center text-white">
      {children || <h2 className="text-2xl text-white/40">Empty</h2>}
    </Empty>
  );
}

export default Emptysection;
