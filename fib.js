function fibonacci(termos) {
  if (termos <= 0) return [];
  if (termos === 1) return [0];

  let sequencia = [0, 1];

  for (let i = 2; i < termos; i++) {
    let proximoNumero = sequencia[i - 1] + sequencia[i - 2];
    sequencia.push(proximoNumero);
  }

  return sequencia;
}

function fibonacciRec(terms) {
  if (terms <= 0) return [];
  if (terms === 1) return [0];
  if (terms === 2) return [0, 1];

  let sequence = fibonacciRec(terms - 1);

  let nextNumber =
    sequence[sequence.length - 1] + sequence[sequence.length - 2];

  sequence.push(nextNumber);

  return sequence;
}
console.log(fibonacci(10));
console.log(fibonacciRec(5));
