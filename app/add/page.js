"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function Add() {
    const router = useRouter();
    const fileRef = useRef(null);

    const [data, setData] = useState({
        id_produk: "",
        nama: "",
        deskripsi: "",
        berat: "",
        stok: "",
        harga: "",
        harga_pokok: "",
    });

    const [fileName, setFileName] = useState("Belum ada gambar dipilih");
    const [loading, setLoading] = useState(false);

    function formatRupiah(value) {
        if (!value) return "";
        return new Intl.NumberFormat("id-ID").format(value);
    }

    function set(field, value) {
        setData(prev => ({ ...prev, [field]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!data.id_produk.trim() || !data.nama.trim()) {
            alert("Kode Produk dan Nama wajib diisi!");
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("id_produk", data.id_produk);
            formData.append("nama", data.nama);
            formData.append("deskripsi", data.deskripsi);
            formData.append("berat", data.berat || "0");
            formData.append("stok", data.stok || "0");
            formData.append("harga", String(Number((data.harga || "0").replace(/\./g, ""))));
            formData.append("harga_pokok", String(Number((data.harga_pokok || "0").replace(/\./g, ""))));

            if (fileRef.current?.files[0]) {
                formData.append("gambar", fileRef.current.files[0]);
            }

            const res = await fetch("/api/products", {
                method: "POST",
                body: formData,
            });

            const result = await res.json();

            if (result.success) {
                alert("✅ Berhasil tambah produk!");
                router.push("/");
            } else {
                alert("❌ Gagal: " + (result.error || "Terjadi kesalahan"));
            }
        } catch (err) {
            console.error(err);
            alert("❌ Error koneksi ke server");
        }

        setLoading(false);
    }

    const s = {
        page: {
            minHeight: "100vh",
            background: "#f1f5f9",
            display: "flex",
            justifyContent: "center",
            padding: "40px 20px",
            fontFamily: "'Segoe UI', sans-serif",
        },
        card: {
            background: "#fff",
            padding: "32px",
            borderRadius: "14px",
            width: "100%",
            maxWidth: "500px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            height: "fit-content",
        },
        title: {
            fontSize: "22px",
            fontWeight: "700",
            color: "#0f172a",
            marginBottom: "24px",
            margin: "0 0 24px 0",
        },
        label: {
            display: "block",
            fontSize: "13px",
            fontWeight: "600",
            color: "#374151",
            marginBottom: "5px",
        },
        inputWrap: {
            marginBottom: "16px",
        },
        input: {
            width: "100%",
            padding: "10px 12px",
            border: "1.5px solid #e2e8f0",
            borderRadius: "8px",
            fontSize: "14px",
            color: "#0f172a",
            outline: "none",
            boxSizing: "border-box",
            background: "#fafafa",
        },
        textarea: {
            width: "100%",
            padding: "10px 12px",
            border: "1.5px solid #e2e8f0",
            borderRadius: "8px",
            fontSize: "14px",
            color: "#0f172a",
            outline: "none",
            boxSizing: "border-box",
            background: "#fafafa",
            minHeight: "80px",
            resize: "vertical",
        },
        fileWrap: {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "16px",
        },
        btnFile: {
            background: "#f1f5f9",
            border: "1.5px solid #e2e8f0",
            padding: "9px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: "600",
            color: "#374151",
            whiteSpace: "nowrap",
        },
        fileNameText: {
            fontSize: "13px",
            color: "#64748b",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
        },
        btnGroup: {
            display: "flex",
            gap: "10px",
            marginTop: "8px",
        },
        btnSubmit: {
            flex: 1,
            background: "linear-gradient(135deg, #1d4ed8, #2563eb)",
            color: "#fff",
            border: "none",
            padding: "12px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "600",
            boxShadow: "0 4px 12px rgba(37,99,235,0.3)",
        },
        btnBack: {
            background: "#f1f5f9",
            color: "#374151",
            border: "1.5px solid #e2e8f0",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "600",
        },
    };

    return (
        <div style={s.page}>
            <div style={s.card}>
                <h2 style={s.title}>➕ Tambah Produk</h2>

                <form onSubmit={handleSubmit}>
                    <div style={s.inputWrap}>
                        <label style={s.label}>Kode Produk *</label>
                        <input
                            style={s.input}
                            placeholder="Contoh: PRD-001"
                            value={data.id_produk}
                            onChange={e => set("id_produk", e.target.value)}
                            required
                        />
                    </div>

                    <div style={s.inputWrap}>
                        <label style={s.label}>Nama Produk *</label>
                        <input
                            style={s.input}
                            placeholder="Contoh: Cincin Emas 22K"
                            value={data.nama}
                            onChange={e => set("nama", e.target.value)}
                            required
                        />
                    </div>

                    <div style={s.inputWrap}>
                        <label style={s.label}>Deskripsi</label>
                        <textarea
                            style={s.textarea}
                            placeholder="Deskripsi produk..."
                            value={data.deskripsi}
                            onChange={e => set("deskripsi", e.target.value)}
                        />
                    </div>

                    <div style={s.inputWrap}>
                        <label style={s.label}>Berat (gram)</label>
                        <input
                            style={s.input}
                            type="number"
                            placeholder="Contoh: 5"
                            min="0"
                            step="0.01"
                            value={data.berat}
                            onChange={e => set("berat", e.target.value)}
                        />
                    </div>

                    <div style={s.inputWrap}>
                        <label style={s.label}>Stok</label>
                        <input
                            style={s.input}
                            type="number"
                            placeholder="Contoh: 10"
                            min="0"
                            value={data.stok}
                            onChange={e => set("stok", e.target.value)}
                        />
                    </div>

                    <div style={s.inputWrap}>
                        <label style={s.label}>Harga Pokok (Rp)</label>
                        <input
                            style={s.input}
                            placeholder="Contoh: 1.500.000"
                            value={data.harga_pokok}
                            onChange={e => {
                                const raw = e.target.value.replace(/\D/g, "");
                                set("harga_pokok", formatRupiah(raw));
                            }}
                        />
                    </div>

                    <div style={s.inputWrap}>
                        <label style={s.label}>Harga Jual (Rp)</label>
                        <input
                            style={s.input}
                            placeholder="Contoh: 2.000.000"
                            value={data.harga}
                            onChange={e => {
                                const raw = e.target.value.replace(/\D/g, "");
                                set("harga", formatRupiah(raw));
                            }}
                        />
                    </div>

                    <div style={s.inputWrap}>
                        <label style={s.label}>Gambar Produk</label>
                        <div style={s.fileWrap}>
                            <button type="button" style={s.btnFile} onClick={() => fileRef.current.click()}>
                                📁 Pilih Gambar
                            </button>
                            <span style={s.fileNameText}>{fileName}</span>
                        </div>
                        <input
                            ref={fileRef}
                            type="file"
                            accept="image/*"
                            style={{ display: "none" }}
                            onChange={e => {
                                const file = e.target.files[0];
                                setFileName(file ? file.name : "Belum ada gambar dipilih");
                            }}
                        />
                    </div>

                    <div style={s.btnGroup}>
                        <button type="button" style={s.btnBack} onClick={() => router.push("/")}>
                            ← Kembali
                        </button>
                        <button type="submit" style={s.btnSubmit} disabled={loading}>
                            {loading ? "⏳ Menyimpan..." : "💾 Simpan Produk"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
