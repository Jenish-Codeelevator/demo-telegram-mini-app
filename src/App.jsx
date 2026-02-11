import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;

    if (tg) {
      tg.expand(); // Expand app to full height

      const userData = tg.initDataUnsafe?.user;
      if (userData) {
        setUser(userData);
      }
    }
  }, []);

  const sendDataToBot = () => {
    const tg = window.Telegram.WebApp;

    tg.sendData(
      JSON.stringify({
        message: "User clicked button",
        timestamp: Date.now(),
      }),
    );
  };

  return (
    <div style={styles.container}>
      <h1>🚀 Telegram Mini App</h1>

      {user ? (
        <div>
          <h2>Hello, {user.first_name} 👋</h2>
          <p>ID: {user.id}</p>
          <p>Username: {user.username}</p>
        </div>
      ) : (
        <p>Loading user info...</p>
      )}

      <button style={styles.button} onClick={sendDataToBot}>
        Send Data To Bot
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial",
  },
  button: {
    padding: "12px 20px",
    fontSize: "16px",
    marginTop: "20px",
    cursor: "pointer",
  },
};

export default App;
