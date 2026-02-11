"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(0);
  const [referrals, setReferrals] = useState(0);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    tg?.expand();

    const telegramUser = tg?.initDataUnsafe?.user;

    if (telegramUser) {
      setUser(telegramUser);

      fetch(`/api/user?id=${telegramUser.id}`)
        .then((res) => res.json())
        .then((data) => {
          setBalance(data.balance);
          setReferrals(data.referrals);
        });
    }
  }, []);

  const earnPoints = async () => {
    if (!user) return;

    const res = await fetch("/api/earn", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId: user.id }),
    });

    const data = await res.json();
    setBalance(data.balance);
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h1>🚀 Telegram Referral App</h1>

      <h2>Hello {user?.first_name}</h2>

      <p>💰 Balance: {balance}</p>
      <p>👥 Referrals: {referrals}</p>

      <button onClick={earnPoints}>Tap to Earn +1</button>
    </div>
  );
}
