// Função para buscar dados do ViaCEP
async function buscarCEP(cep) {
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!response.ok) throw new Error("Erro na requisição");
    
    const data = await response.json();
    if (data.erro) {
      document.getElementById("mensagem").textContent = "CEP não encontrado!";
      return;
    }

    // Preenche os campos automaticamente
    document.getElementById("rua").value = data.logradouro;
    document.getElementById("bairro").value = data.bairro;
    document.getElementById("cidade").value = data.localidade;
    document.getElementById("estado").value = data.uf;

    salvarNoStorage(); // já salva com o preenchimento automático
  } catch (error) {
    document.getElementById("mensagem").textContent = "Erro ao buscar o CEP.";
  }
}

// Função para salvar os dados no localStorage
function salvarNoStorage() {
  const endereco = {
    cep: document.getElementById("cep").value,
    rua: document.getElementById("rua").value,
    bairro: document.getElementById("bairro").value,
    cidade: document.getElementById("cidade").value,
    estado: document.getElementById("estado").value
  };

  localStorage.setItem("endereco", JSON.stringify(endereco));
}

// Função para restaurar dados salvos
function restaurarDoStorage() {
  const dados = localStorage.getItem("endereco");
  if (dados) {
    const endereco = JSON.parse(dados);
    document.getElementById("cep").value = endereco.cep || "";
    document.getElementById("rua").value = endereco.rua || "";
    document.getElementById("bairro").value = endereco.bairro || "";
    document.getElementById("cidade").value = endereco.cidade || "";
    document.getElementById("estado").value = endereco.estado || "";
  }
}

// Eventos
document.addEventListener("DOMContentLoaded", () => {
  restaurarDoStorage();

  const cepInput = document.getElementById("cep");
  cepInput.addEventListener("blur", () => {
    let cep = cepInput.value.replace(/\D/g, ""); // remove caracteres não numéricos
    if (cep.length === 8) {
      buscarCEP(cep);
    }
  });

  document.getElementById("form-endereco").addEventListener("submit", (e) => {
    e.preventDefault();
    salvarNoStorage();
    document.getElementById("mensagem").textContent = "Dados salvos com sucesso!";
  });
});