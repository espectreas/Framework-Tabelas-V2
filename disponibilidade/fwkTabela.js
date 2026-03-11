let tabela = document.getElementsByTagName("tabela");

for (let i = 0; i < tabela.length; i++) {

    let tab = tabela[i];
    let linhas = parseInt(tab.getAttribute("linha"));
    let colunas = parseInt(tab.getAttribute("coluna"));

    let novaTabela = document.createElement("table");

    // pegar apenas expands dessa tabela
    let colspanAttr = tab.getElementsByTagName("expand");

    let matriz = [];
    for (let w = 0; w < colspanAttr.length; w++) {
        matriz.push([
            parseInt(colspanAttr[w].getAttribute("linha")),
            parseInt(colspanAttr[w].getAttribute("coluna")),
            parseInt(colspanAttr[w].getAttribute("tamanho")),
            colspanAttr[w].getAttribute("tipo")
        ]);
    }

    // borda
    let bordaAttr = tab.getAttribute("borda");
    let vetBorda = bordaAttr.split(" ");
    let arredondamento = tab.getAttribute("arredondamento");

    novaTabela.style.setProperty("--arredondamento", arredondamento);
    novaTabela.style.setProperty("--cor-borda", vetBorda[2]);
    novaTabela.style.setProperty("--tipo-borda", vetBorda[1]);
    novaTabela.style.setProperty("--tamanho-borda", vetBorda[0]);
    // end borda



    // criar a array de disponibilidade

    let arrayDisponibilidade = []
    // arraydisponibilidade[x][y]


    for (let x = 0; x < linhas; x++) {
        let tmp = []
        for (let y = 0; y < colunas; y++) {
            tmp.push(true)
        }
        arrayDisponibilidade.push(tmp)
    }

    console.log("\n\nTabela antes do processamento:")
    console.table(arrayDisponibilidade) // CHECK

    for (let x = 0; x < linhas; x++) // PRA CADA LINHA
    {
        let tr = document.createElement("tr");

        for (let y = 0; y < colunas; y++) { // PRA CADA CÉLULA
            let td = null;

            if (arrayDisponibilidade[x][y]) //se a célula atual poder existir
            {
                td = document.createElement("td");

                let span = 1;
                let tipoExpand = null



                //verificação de expand

                for (let k = 0; k < matriz.length; k++) {
                    if (matriz[k][0] === x && matriz[k][1] === y) //se é dessa célula que estamos falando
                    {
                        if (arrayDisponibilidade[x][y]) {
                            span = matriz[k][2];
                            tipoExpand = matriz[k][3];
                        }
                    }
                }

                //aplicar expansão
                //a partir de agora, X é o quão baixo e Y é o quão pro lado

                if (span > 1 && tipoExpand !== null) {

                    if (tipoExpand === "coluna") {

                        for (let a = 1; a < span; a++) {
                            arrayDisponibilidade[x][y + a] = false
                        }

                        td.setAttribute("colspan", span)
                        y += span - 1
                    }

                    else if (tipoExpand === "linha") {
                        td.setAttribute("rowspan", span)
                        for (let a = 1; a < span; a++) {
                            arrayDisponibilidade[x + a][y] = false
                        }
                    }

                }

                td.textContent = x + " " + y
                tr.appendChild(td)
            }
        }
        novaTabela.appendChild(tr)

    }

    console.log("\n\n\n\n\n\n\nTabela no fim do processamento:")
    console.table(arrayDisponibilidade)


    tab.appendChild(novaTabela);
}
