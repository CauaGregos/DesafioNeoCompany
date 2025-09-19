var listaDiponiveis = [
 {id: 1, nome: "Item A"},
 {id: 2, nome: "Item B"},
 {id: 3, nome: "Item C"},
 {id: 4, nome: "Item D"},
 {id: 5, nome: "Item E"}
]

var listaSelecionados = [];

function renderLists(){
    var gridDisponiveis = document.getElementById("tbodyDisponiveis")
    var gridSelecionados = document.getElementById("tbodySelecionados")
    var itensDisponiveis = ``;
    var itensSelecionados = ``;
    
    listaDiponiveis.map(x => {
        itensDisponiveis = itensDisponiveis + `
           <tr id=${x.id} >
                <td><button onclick=selecionarItem(${x.id})>x</button> ${x.nome}</td>
            </tr> 
        `
    })

    listaSelecionados.map(x => {
        itensSelecionados = itensSelecionados + `
           <tr id=${x.id} >
                <td><button onclick=removerItem(${x.id})>x</button> ${x.nome}</td>
            </tr> 
        `
    })

    gridDisponiveis.innerHTML = itensDisponiveis;
    gridSelecionados.innerHTML = itensSelecionados;
}

function selecionarItem(id){
    var item = listaDiponiveis.find(x => x.id == id)
    listaSelecionados.push(item)
    listaDiponiveis = listaDiponiveis.filter(x => x.id != id)
    renderLists();
}

function removerItem(id){
    var item = listaSelecionados.find(x => x.id == id)
    listaDiponiveis.push(item)
    listaSelecionados = listaSelecionados.filter(x => x.id != id)
    renderLists();
}

function enviar(){

    var typeDeEnvio = {
        usuarioId: "teste-123",
        itensEscolhidos: listaSelecionados.map(x => x.id)
    }


    fetch("http://localhost:49752/v1/NeoItens", {
        method: 'POST', // método POST
        headers: {
            'Content-Type': 'application/json' // enviando JSON
        },
        body: JSON.stringify(typeDeEnvio) // converte o objeto para JSON
    })
}


renderLists();