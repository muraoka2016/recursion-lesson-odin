function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const meio = Math.floor(arr.length / 2);

  const esquerda = arr.slice(0, meio);
  const direita = arr.slice(meio);

  return mesclar(mergeSort(esquerda), mergeSort(direita));
}

function mesclar(esquerda, direita) {
  let resultado = [];
  let i = 0;
  let j = 0;

  while (i < esquerda.length && j < direita.length) {
    if (esquerda[i] < direita[j]) {
      resultado.push(esquerda[i]);
      i++;
    } else {
      resultado.push(direita[j]);
      j++;
    }
  }

  return resultado.concat(esquerda.slice(i)).concat(direita.slice(j));
}

function mergeSortRec(arr) {
  if (arr.length <= 1) return arr;

  const meio = Math.floor(arr.length / 2);
  const esquerda = arr.slice(0, meio);
  const direita = arr.slice(meio);

  return mesclar(mergeSort(esquerda), mergeSort(direita));
}

const listaBaguncada = Array.from("739146").map(Number);

console.log("Antes:", listaBaguncada);

const listaOrdenada = mergeSort(listaBaguncada);
console.log("Depois:", listaOrdenada);

console.log(mergeSortRec(Array.from("4321").map(Number)));
