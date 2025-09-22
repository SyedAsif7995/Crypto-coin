"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface CoinHighlight {
  id: string;
  name: string;
  price_change_percentage_24h: number;
}

export default function HighlightsSection() {
  const [topGainers, setTopGainers] = useState<CoinHighlight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get<CoinHighlight[]>(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=price_change_percentage_24h_desc&per_page=5&page=1"
      )
      .then((res) => {
        setTopGainers(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading highlights...</div>;

  return (
    <div>
      <h3 className="text-xl font-bold mb-2">Top Gainers (24h)</h3>
      <ul>
        {topGainers.map((coin) => (
          <li key={coin.id}>
            {coin.name}: +{coin.price_change_percentage_24h.toFixed(2)}%
          </li>
        ))}
      </ul>
    </div>
  );
}
