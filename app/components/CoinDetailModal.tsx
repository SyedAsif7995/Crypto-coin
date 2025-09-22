"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface CoinDetailModalProps {
  coinId: string;
  onClose: () => void;
}

interface CoinDetail {
  name: string;
  description: { en: string };
  market_data: {
    current_price: { usd: number };
  };
}

export default function CoinDetailModal({ coinId, onClose }: CoinDetailModalProps) {
  const [coinDetail, setCoinDetail] = useState<CoinDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!coinId) return;
    setLoading(true);
    axios
      .get<CoinDetail>(`https://api.coingecko.com/api/v3/coins/${coinId}`)
      .then((res) => {
        setCoinDetail(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [coinId]);

  if (!coinId) return null;
  if (loading) return <div>Loading details...</div>;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 max-w-lg max-h-[80%] overflow-y-auto rounded"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="mb-4 text-red-600" onClick={onClose}>
          Close
        </button>
        <h2 className="text-xl font-bold mb-2">{coinDetail?.name}</h2>
        <p
          dangerouslySetInnerHTML={{
            __html: coinDetail?.description?.en.split(". ")[0] ?? "",
          }}
          className="mb-4"
        />
        <p>Current Price: ${coinDetail?.market_data.current_price.usd}</p>
      </div>
    </div>
  );
}
