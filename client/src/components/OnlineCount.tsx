'use client';

import { useEffect, useState } from 'react';

export default function OnlineCount() {
  const [onlineCount, setOnlineCount] = useState<number | null>(null);

  useEffect(() => {
    const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001';
    fetch(serverUrl)
      .then((r) => r.json())
      .then((data) => setOnlineCount(data.usersOnline))
      .catch(() => setOnlineCount(null));
  }, []);

  return (
    <p className="mt-6 text-sm text-gray-500">
      <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
      <strong className="text-green-400">{(onlineCount ?? 0) + 400}</strong> people online right now
    </p>
  );
}
