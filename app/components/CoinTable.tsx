"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface Coin {
  id: string;
  market_cap_rank: number;
  image: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number | null;
  market_cap: number;
  total_volume: number;
}

interface CoinTableProps {
  onSelectCoin: (coin: Coin) => void;
}

export default function CoinTable({ onSelectCoin }: CoinTableProps) {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<keyof Coin>("market_cap");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios
      .get<Coin[]>(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=${page}&price_change_percentage=24h`
      )
      .then((res) => {
        setCoins(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load coins");
        setLoading(false);
      });
  }, [page]);

  const toggleSort = (key: keyof Coin) => {
    if (key === sortKey) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("desc");
    }
  };

  // Client-side sorting and filtering
  const filteredCoins = coins
    .filter(
      (coin) =>
        coin.name.toLowerCase().includes(search.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return (a[sortKey] as number) - (b[sortKey] as number);
      } else {
        return (b[sortKey] as number) - (a[sortKey] as number);
      }
    });

  if (loading) return <div>Loading coins...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or symbol"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-2 p-2 border rounded"
      />
      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr>
            <th
              className="border p-2 cursor-pointer"
              onClick={() => toggleSort("market_cap_rank")}
            >
              Rank
            </th>
            <th className="border p-2">Name</th>
            <th
              className="border p-2 cursor-pointer"
              onClick={() => toggleSort("current_price")}
            >
              Price
            </th>
            <th
              className="border p-2 cursor-pointer"
              onClick={() => toggleSort("price_change_percentage_24h")}
            >
              24h Change
            </th>
            <th
              className="border p-2 cursor-pointer"
              onClick={() => toggleSort("market_cap")}
            >
              Market Cap
            </th>
            <th
              className="border p-2 cursor-pointer"
              onClick={() => toggleSort("total_volume")}
            >
              Volume
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredCoins.map((coin) => (
            <tr
              key={coin.id}
              onClick={() => onSelectCoin(coin)}
              className="cursor-pointer hover:bg-gray-200"
            >
              <td className="border p-2">{coin.market_cap_rank}</td>
              <td className="border p-2 flex items-center gap-2">
                <img src={coin.image} alt={coin.name} width={20} height={20} />
                {coin.name} ({coin.symbol.toUpperCase()})
              </td>
              <td className="border p-2">${coin.current_price.toLocaleString()}</td>
              <td
                className={`border p-2 ${
                  coin.price_change_percentage_24h !== null && coin.price_change_percentage_24h >= 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {coin.price_change_percentage_24h !== null && coin.price_change_percentage_24h !== undefined
                  ? coin.price_change_percentage_24h.toFixed(2)
                  : "N/A"}%
              </td>
              <td className="border p-2">${coin.market_cap.toLocaleString()}</td>
              <td className="border p-2">${coin.total_volume.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-center gap-4 mt-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="p-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>Page {page}</span>
        <button onClick={() => setPage(page + 1)} className="p-2 border rounded">
          Next
        </button>
      </div>
    </div>
  );
}
