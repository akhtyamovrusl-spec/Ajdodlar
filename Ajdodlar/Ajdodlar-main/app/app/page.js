import React from 'react';
import Link from 'next/link';

const HomePage = () => {
  return (
    <div className="bg-black text-white flex items-center justify-center h-screen">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gold">Ajdodlar</h1>
        <h2 className="text-xl mb-6">Говори с великими предками</h2>
        <Link href="/start-journey">
          <button className="bg-gold text-black py-3 px-6 rounded-full shadow-lg hover:bg-opacity-90 transition duration-300">Начать путешествие</button>
        </Link>
      </div>
    </div>
  );
};

export default HomePage;