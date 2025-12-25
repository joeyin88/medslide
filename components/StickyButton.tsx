import React from 'react';
import { MessageCircle } from 'lucide-react';

const StickyButton: React.FC = () => {
  return (
    <a
      href="https://line.me/ti/p/@example" 
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group cursor-pointer"
    >
      <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
        <span className="text-gray-700 text-sm font-medium">👩‍⚕️ 沒時間打字？直接傳語音諮詢</span>
      </div>
      <div className="bg-[#06C755] hover:bg-[#05b34c] text-white p-4 rounded-full shadow-xl transition-transform hover:scale-110 flex items-center justify-center">
        <MessageCircle size={28} fill="white" />
      </div>
    </a>
  );
};

export default StickyButton;