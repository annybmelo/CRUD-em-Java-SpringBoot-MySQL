const API_URL = "/usuarios";

const form = document.getElementById("usuarioForm");
const usuarioId = document.getElementById("usuarioId");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const telefone = document.getElementById("telefone");
const dataNascimento = document.getElementById("dataNascimento");

const listaUsuarios = document.getElementById("listaUsuarios");
const mensagem = document.getElementById("mensagem");

const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");


// =============================
// LISTAR USUÁRIOS
// =============================

async function carregarUsuarios() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Erro ao buscar usuários.");
        }

        const usuarios = await response.json();

        listaUsuarios.innerHTML = "";

        usuarios.forEach(usuario => {

            const linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${usuario.id}</td>
                <td>${usuario.nome}</td>
                <td>${usuario.email}</td>
                <td>${usuario.cpf}</td>
                <td>${usuario.telefone || "-"}</td>
                <td>${usuario.dataNascimento}</td>

                <td>

                    <button
                        class="btn-editar"
                        onclick="editarUsuario(${usuario.id})">
                        Editar
                    </button>

                    <button
                        class="btn-excluir"
                        onclick="excluirUsuario(${usuario.id})">
                        Excluir
                    </button>

                </td>
            `;

            listaUsuarios.appendChild(linha);
        });

    } catch (error) {

        mostrarMensagem(error.message, true);

    }
}


// =============================
// CADASTRAR / ATUALIZAR
// =============================

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const usuario = {

        nome: nome.value,
        email: email.value,
        cpf: cpf.value,
        telefone: telefone.value,
        dataNascimento: dataNascimento.value

    };

    try {

        let response;

        if (usuarioId.value) {

            response = await fetch(
                `${API_URL}/${usuarioId.value}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(usuario)
                }
            );

        } else {

            response = await fetch(
                API_URL,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(usuario)
                }
            );

        }

        if (!response.ok) {

            const erro = await response.text();

            throw new Error(
                erro || "Erro ao salvar usuário."
            );

        }

        limparFormulario();

        await carregarUsuarios();

        mostrarMensagem(
            usuarioId.value
                ? "Usuário atualizado com sucesso!"
                : "Usuário cadastrado com sucesso!"
        );

    } catch (error) {

        mostrarMensagem(error.message, true);

    }

});


// =============================
// EDITAR
// =============================

async function editarUsuario(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Usuário não encontrado.");
        }

        const usuario = await response.json();

        usuarioId.value = usuario.id;

        nome.value = usuario.nome;
        email.value = usuario.email;
        cpf.value = usuario.cpf;
        telefone.value = usuario.telefone || "";
        dataNascimento.value = usuario.dataNascimento;

        btnSalvar.textContent = "Atualizar";
        btnCancelar.style.display = "inline-block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {

        mostrarMensagem(error.message, true);

    }

}


// =============================
// EXCLUIR
// =============================

async function excluirUsuario(id) {

    const confirmar = confirm(
        "Tem certeza que deseja excluir este usuário?"
    );

    if (!confirmar) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Erro ao excluir usuário.");
        }

        await carregarUsuarios();

        mostrarMensagem(
            "Usuário excluído com sucesso!"
        );

    } catch (error) {

        mostrarMensagem(error.message, true);

    }

}


// =============================
// CANCELAR EDIÇÃO
// =============================

btnCancelar.addEventListener("click", () => {

    limparFormulario();

});


// =============================
// LIMPAR FORMULÁRIO
// =============================

function limparFormulario() {

    form.reset();

    usuarioId.value = "";

    btnSalvar.textContent = "Cadastrar";

    btnCancelar.style.display = "none";

}


// =============================
// MENSAGEM
// =============================

function mostrarMensagem(texto, erro = false) {

    mensagem.textContent = texto;

    mensagem.style.color = erro
        ? "#dc2626"
        : "#16a34a";

    setTimeout(() => {

        mensagem.textContent = "";

    }, 3000);

}


// =============================
// INICIALIZAÇÃO
// =============================

carregarUsuarios();