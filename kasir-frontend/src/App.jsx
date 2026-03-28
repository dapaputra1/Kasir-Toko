import { useState } from "react";
import axios from "axios";
import BarcodeScanner from "react-qr-barcode-scanner";

// 🔐 LOGIN COMPONENT
function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/auth/login", {
        username,
        password
      });

      setUser(res.data);
    } catch (err) {
      alert("Login gagal");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full py-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}

// 🛒 KASIR COMPONENT (KODE KAMU)
function Kasir() {
  const [barcode, setBarcode] = useState("");
  const [cart, setCart] = useState([]);
  const [showScanner, setShowScanner] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [notif, setNotif] = useState("");

  const beep = new Audio("https://www.soundjay.com/button/sounds/beep-07.mp3");

  const handleScan = async () => {
    if (!barcode) return;

    try {
      const res = await axios.post("http://localhost:5000/barang/scan", {
        barcode
      });

      const barang = res.data;

      const exist = cart.find(item => item.id === barang.id);

      if (exist) {
        setCart(prev =>
          prev.map(item =>
            item.id === barang.id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        );
      } else {
        setCart(prev => [...prev, { ...barang, qty: 1 }]);
      }

      beep.play();
      setNotif(`✅ ${barang.nama_barang} ditambahkan`);
      setTimeout(() => setNotif(""), 1500);

      setBarcode("");
    } catch (err) {
      setNotif("❌ Barang tidak ditemukan");
      setTimeout(() => setNotif(""), 1500);
    }
  };

  const handleScanCamera = async (code) => {
    if (scanning) return;
    setScanning(true);

    try {
      const res = await axios.post("http://localhost:5000/barang/scan", {
        barcode: code
      });

      const barang = res.data;

      const exist = cart.find(item => item.id === barang.id);

      if (exist) {
        setCart(prev =>
          prev.map(item =>
            item.id === barang.id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        );
      } else {
        setCart(prev => [...prev, { ...barang, qty: 1 }]);
      }

      beep.play();
      setNotif(`✅ ${barang.nama_barang} ditambahkan`);
      setTimeout(() => setNotif(""), 1500);

    } catch (err) {
      setNotif("❌ Barang tidak ditemukan");
      setTimeout(() => setNotif(""), 1500);
    }

    setTimeout(() => setScanning(false), 1000);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.qty * item.harga_jual,
    0
  );

  const handleBayar = async () => {
    try {
      await axios.post("http://localhost:5000/transaksi", {
        items: cart.map(item => ({
          id: item.id,
          qty: item.qty,
          harga: item.harga_jual
        }))
      });

      alert("Transaksi berhasil!");
      setCart([]);
    } catch (err) {
      alert("Gagal transaksi!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        🛒 Kasir Toko Sembako
      </h1>

      {notif && (
        <div className="bg-green-500 text-white p-3 rounded-lg mb-4">
          {notif}
        </div>
      )}

      <button
        onClick={() => setShowScanner(true)}
        className="bg-purple-500 text-white px-4 py-2 rounded-lg mb-4"
      >
        📷 Scan Kamera
      </button>

      {showScanner && (
        <div className="bg-black p-4 rounded-lg mb-4">
          <BarcodeScanner
            width={300}
            height={300}
            constraints={{
              facingMode: "environment",
              focusMode: "continuous"
            }}
            onUpdate={(err, result) => {
              if (result) {
                const code = result.text;
                setShowScanner(false);
                handleScanCamera(code);
              }
            }}
          />
        </div>
      )}

      <div className="flex gap-3 mb-6">
        <input
          className="border p-3 rounded-lg w-full"
          placeholder="Scan / input barcode..."
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
        />
        <button
          onClick={handleScan}
          className="bg-blue-500 text-white px-6 rounded-lg"
        >
          Scan
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">

        <div className="col-span-2 bg-white rounded-2xl shadow p-5">
          <h2 className="text-xl font-semibold mb-4">Keranjang</h2>

          {cart.length === 0 && (
            <p className="text-gray-500">Belum ada barang</p>
          )}

          {cart.map(item => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-lg mb-3"
            >
              <div>
                <p className="font-semibold">{item.nama_barang}</p>
                <p className="text-sm text-gray-500">
                  Rp {item.harga_jual} x {item.qty}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCart(cart.map(i =>
                      i.id === item.id
                        ? { ...i, qty: i.qty - 1 }
                        : i
                    ).filter(i => i.qty > 0))
                  }
                >-</button>

                <span>{item.qty}</span>

                <button
                  onClick={() =>
                    setCart(cart.map(i =>
                      i.id === item.id
                        ? { ...i, qty: i.qty + 1 }
                        : i
                    ))
                  }
                >+</button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-xl font-semibold mb-4">Total</h2>
          <p className="text-3xl font-bold text-green-600">Rp {total}</p>

          <button
            onClick={handleBayar}
            className="mt-4 bg-green-500 text-white w-full py-2 rounded"
          >
            Bayar
          </button>
        </div>

      </div>
    </div>
  );
}

// 🔥 ROOT APP
function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login setUser={setUser} />;
  }

  if (user.role === "kasir") {
    return <Kasir />;
  }

  if (user.role === "admin") {
    return <h1 className="p-6">Admin Panel (next step)</h1>;
  }

  if (user.role === "owner") {
    return <h1 className="p-6">Dashboard Owner</h1>;
  }

  return <h1>Akses ditolak</h1>;
}

export default App;