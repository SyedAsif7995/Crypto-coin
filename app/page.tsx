"use client";

import { useState } from "react";
import CoinDetailModal from "./components/CoinDetailModal";
import CoinTable from "./components/CoinTable";
import HighlightsSection from "./components/HighlightsSection";

interface Coin {
  id: string;
  name: string;
  symbol: string;
  // Add other properties you may use here
}

export default function Page() {
  const [selectedCoinId, setSelectedCoinId] = useState<string | null>(null);
  const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);

  const onSelectCoin = (coin: Coin) => {
    setSelectedCoin(coin);
    setSelectedCoinId(coin.id);
  };

  const onCloseModal = () => {
    setSelectedCoin(null);
    setSelectedCoinId(null);
  };

  return (
   <main className="min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 p-8">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">
        Crypto Dashboard
      </h1>
      <HighlightsSection />
      <CoinTable onSelectCoin={onSelectCoin} />
      {selectedCoinId && (
        <CoinDetailModal coinId={selectedCoinId} onClose={onCloseModal} />
      )}
    </main>
  );
}