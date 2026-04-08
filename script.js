function calcular(){
    const preco = parseFloat(document.getElementById('preco').value);
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value);
    const descontoAdicional = parseFloat(document.getElementById('desconto').value);

    const desconto = preco - descontoAdicional;
    const valorTaxa = desconto * (taxaPorcentagem/100);
    const lucroBruto = desconto - valorTaxa;

    const lucroArredondado = Math.ceil(lucroBruto);

    document.getElementById('out-taxa').innerText = "R$" + valorTaxa.toFixed(2);
    document.getElementById('out-lucro').innerText = "R$" + lucroArredondado.toFixed(2);
    document.getElementById('out-desconto').innerText = "R$" + desconto.toFixed(2);
    document.getElementById('resultado').classList.remove('hidden');
}