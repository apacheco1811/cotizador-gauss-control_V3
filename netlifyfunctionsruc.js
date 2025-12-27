export default async (request) => {
  try {
    const url = new URL(request.url);
    const ruc = (url.searchParams.get("ruc") || "").trim();

    // Validación básica
    if (!/^\d{11}$/.test(ruc)) {
      return new Response(JSON.stringify({ error: "RUC inválido" }), {
        status: 400,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    // OJO: token demo (mejor luego pasar a env var)
    const apiUrl = `https://api.apis.net.pe/v2/sunat/ruc/${ruc}?token=demo`;

    const res = await fetch(apiUrl, {
      headers: { "Accept": "application/json" },
    });

    if (!res.ok) {
      return new Response(JSON.stringify({ error: "SUNAT no respondió", status: res.status }), {
        status: 502,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    const data = await res.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Error interno", detail: String(e) }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }
};
