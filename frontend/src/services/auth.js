
import api from "./api";

export async function fazerLogin(email, senha) {
  try {
    const resposta = await api.post("/login", {
      email,
      senha,
    });

    localStorage.setItem("token", resposta.data.token);
    localStorage.setItem(
      "usuaria",
      JSON.stringify(resposta.data.usuaria)
    );

    return resposta.data.usuaria;
  } catch (erro) {
    console.error("Erro no login:", erro.response?.data || erro.message);
    throw erro;
  }
}

export function fazerLogout() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuaria");
}
