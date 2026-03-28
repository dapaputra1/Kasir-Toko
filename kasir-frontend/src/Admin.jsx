import { useState } from "react";
import axios from "axios";

function Admin() {
  const [nama, setNama] = useState("");
  const [barcode, setBarcode] = useState("");

  const tambahBarang = async () => {
    await axios.post("http://localhost:5000/barang", {
      nama_barang: nama,
      barcode: barcode,
      kategori_id: 1,
      harga_beli: 2000,
      harga_jual: 3000,
      stok: 10
    });

    alert("Barang ditambahkan");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

      <input
        placeholder="Nama Barang"
        className="border p-2 mb-2"
        onChange={(e) => setNama(e.target.value)}
      />

      <input
        placeholder="Barcode"
        className="border p-2 mb-2"
        onChange={(e) => setBarcode(e.target.value)}
      />

      <button
        onClick={tambahBarang}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Tambah Barang
      </button>
    </div>
  );
}

export default Admin;