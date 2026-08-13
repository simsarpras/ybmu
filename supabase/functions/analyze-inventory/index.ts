// Supabase Edge Function: analyze-inventory
//
// Menggantikan functions/index.js (Firebase Cloud Function) yang lama.
// Firebase function itu tidak pernah terpanggil oleh frontend karena
// frontend memakai Supabase Auth, bukan Firebase Auth, jadi
// `request.auth` di sana selalu kosong / tidak kompatibel.
//
// Deploy dengan Supabase CLI:
//   supabase functions deploy analyze-inventory
//   supabase secrets set ANTHROPIC_API_KEY=sk-ant-xxxxx
//
// Dipanggil dari frontend lewat:
//   supabase.functions.invoke('analyze-inventory', { body: { imageBase64, mimeType } })

import { serve } from "https://deno.land/std@0.208.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.112.3";

const KATEGORI_VALID = [
  "meubel", "elektronik", "alat_peraga", "alat_terapi", "alat_olahraga",
  "komputer_ikt", "kendaraan", "bangunan_gedung", "atk", "lainnya",
];

const SYSTEM_PROMPT = `Kamu membantu petugas Sarana Prasarana sebuah Sekolah Luar Biasa (SLB) di Indonesia
mencatat inventaris barang sekolah dari foto. Amati foto yang diberikan dan usulkan isian data barang.

Balas HANYA dengan JSON valid, tanpa teks lain, tanpa markdown code fence, dengan struktur persis:
{
  "nama_barang": string,
  "kategori": string,           // WAJIB salah satu dari: ${KATEGORI_VALID.join(", ")}
  "merk_tipe": string,
  "spesifikasi": string,
  "satuan": string,              // salah satu: unit, buah, set, pasang, lusin, paket, meter, rim
  "kondisi_perkiraan": string,   // salah satu: baik, rusak_ringan, rusak_berat
  "confidence": string,          // salah satu: tinggi, sedang, rendah, tidak_dikenali
  "catatan": string
}

Jika foto tidak jelas, bukan barang sekolah, atau kamu tidak yakin sama sekali, isi confidence dengan
"tidak_dikenali" dan kosongkan field yang tidak bisa kamu tentukan. Jangan mengarang merk/tipe jika
tidak benar-benar terlihat di foto.`;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }

  try {
    // Verifikasi user login lewat Supabase Auth (bukan Firebase Auth lagi)
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return jsonError("Harus login untuk menggunakan fitur ini.", 401);
    }

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: userErr } = await supabaseClient.auth.getUser();
    if (userErr || !user) {
      return jsonError("Sesi login tidak valid. Silakan login ulang.", 401);
    }

    const { imageBase64, mimeType } = await req.json();
    if (!imageBase64) {
      return jsonError("imageBase64 wajib diisi.", 400);
    }

    const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");
    if (!anthropicKey) {
      return jsonError("ANTHROPIC_API_KEY belum di-set sebagai secret di project Supabase.", 500);
    }

    const body = {
      model: "claude-sonnet-4-6",
      max_tokens: 600,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mimeType || "image/jpeg",
                data: imageBase64,
              },
            },
            {
              type: "text",
              text: "Kenali barang pada foto ini dan usulkan isian data inventaris sesuai format JSON yang ditentukan.",
            },
          ],
        },
      ],
    };

    const aiResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": anthropicKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(body),
    });

    if (!aiResponse.ok) {
      const errText = await aiResponse.text();
      return jsonError(`Layanan AI mengembalikan error: ${aiResponse.status} ${errText}`, 502);
    }

    const data = await aiResponse.json();
    const textBlock = data.content?.find((b: { type: string }) => b.type === "text")?.text || "";

    let parsed;
    try {
      const cleaned = textBlock.replace(/```json|```/g, "").trim();
      parsed = JSON.parse(cleaned);
    } catch (_e) {
      return jsonError("Gagal membaca hasil AI. Silakan isi manual.", 502);
    }

    if (!KATEGORI_VALID.includes(parsed.kategori)) {
      parsed.kategori = "";
    }

    return new Response(
      JSON.stringify({
        nama_barang: parsed.nama_barang || "",
        kategori: parsed.kategori || "",
        merk_tipe: parsed.merk_tipe || "",
        spesifikasi: parsed.spesifikasi || "",
        satuan: parsed.satuan || "unit",
        kondisi_perkiraan: parsed.kondisi_perkiraan || "baik",
        confidence: parsed.confidence || "tidak_dikenali",
        catatan: parsed.catatan || "",
      }),
      { headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
    );
  } catch (e) {
    return jsonError("Terjadi kesalahan server: " + (e as Error).message, 500);
  }
});

function jsonError(message: string, status: number) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
}
