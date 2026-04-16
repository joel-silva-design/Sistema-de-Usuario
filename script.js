let usuarios = [];

function criarUsuario(nome, email, senha) {
    let novoUsuario = {
        id: Date.now(),
        nome: nome,
        email: email,
        senha: senha,
        criadoEm: new Date(),
        ativo: true,
        perfil: {
            biografia: "",
            avatar: "default.jpg",
            preferencias: {
                tema: "claro",
                notificacoes: true,
                idiomas: "pt-br"
            }
        }
    };

    usuarios.push(novoUsuario);
    console.log(`Usuário ${nome} criado com sucesso!`);
    return novoUsuario;
}

function buscarUsuario(email) {
    return usuarios.find(usuario => usuario.email === email);
}

function atualizarPerfil(email, dadosPerfil) {
    let usuario = buscarUsuario(email);
    if (usuario) {
        usuario.perfil = {...usuario.perfil, ...dadosPerfil };
        console.log(`Perfil de ${usuario.nome} atualizado!`);
    }
}

function listaUsuariosAtivos() {
    return usuarios.filter(usuario => usuario.ativo);
}

let usuario1 = criarUsuario("Ana Silva", "ana@email.com", 123456);
let usuario2 = criarUsuario("Bruno Costa", "bruno@email.com", 654321);

atualizarPerfil("ana@email.com", {
    biografia: "Desenvolvedora Frontend",
    preferencias: {tema: "escuro"}
});

console.log(usuarios);

let usuariosAtivos = listaUsuariosAtivos();
console.log(usuariosAtivos);

let configuracoes = {
    tema: "eescuro",
    idioma: "pt-br",
    notificacoes: true,
    usuario: {
        nome: "Joel",
        email: "joel@email.com"
    }
};

function salvarConfiguracoes(config) {
    localStorage.setItem("configuracoes", JSON.stringify(config));
    console.log("Configurações salvas");
}

function carregarConfiguracoes() {
    let dados = localStorage.getItem("configuracoes");
    if (dados) {
        return JSON.parse(dados);
    }

    return {
        tema: "claro",
        idioma: "pt-br",
        notificacoes: true
    };
}

salvarConfiguracoes(configuracoes);
let configCaregadas = carregarConfiguracoes();
console.log(configCaregadas);