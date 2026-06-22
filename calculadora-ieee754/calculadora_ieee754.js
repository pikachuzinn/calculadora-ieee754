// ============================================================
// APÊNDICE A — CÓDIGO-FONTE
// Calculadora IEEE 754 — Precisão Simples (32 bits)
// Disciplina: Cálculo Numérico
// Linguagem: JavaScript (Node.js)
// ============================================================

const readline = require('readline');

// ── 1. CONVERSÃO DECIMAL → IEEE 754 (manual, sem biblioteca) ─

function decimalParaIEEE754(numero) {

  // Casos especiais: NaN, Infinito, Zero
  if (isNaN(numero)) {
    return {
      sinal: '0', expoente: '11111111',
      mantissa: '10000000000000000000000',
      bits: '01111111110000000000000000000000',
      hex: '7FC00000', valor: NaN
    };
  }
  if (!isFinite(numero)) {
    const s = numero < 0 ? '1' : '0';
    return {
      sinal: s, expoente: '11111111',
      mantissa: '0'.repeat(23),
      bits: s + '11111111' + '0'.repeat(23),
      hex: numero > 0 ? '7F800000' : 'FF800000',
      valor: numero
    };
  }
  if (numero === 0) {
    return {
      sinal: '0', expoente: '00000000',
      mantissa: '0'.repeat(23),
      bits: '0'.repeat(32),
      hex: '00000000', valor: 0
    };
  }

  // Passo 1: sinal
  const sinal = numero < 0 ? 1 : 0;
  const abs   = Math.abs(numero);

  // Passo 2: expoente e mantissa normalizados
  let exp        = Math.floor(Math.log2(abs));
  let mantissaVal = abs / Math.pow(2, exp) - 1; // parte fracionária após "1."

  // Expoente com viés 127
  let expBiased = exp + 127;

  // Número subnormal (expoente mínimo)
  if (expBiased <= 0) {
    expBiased   = 0;
    mantissaVal = abs / Math.pow(2, -126);
  }

  // Passo 3: gerar 24 bits de mantissa (23 + 1 para arredondamento)
  let mantissaBits = '';
  let temp = mantissaVal;
  for (let i = 0; i < 24; i++) {
    temp *= 2;
    if (temp >= 1) { mantissaBits += '1'; temp -= 1; }
    else           { mantissaBits += '0'; }
  }

  // Passo 4: arredondamento round-to-nearest-even
  let mantissa23 = mantissaBits.slice(0, 23);
  const bit24    = mantissaBits[23];      // bit de decisão
  const resto    = temp > 0;              // há bits além do 24º?

  if (bit24 === '1') {
    if (resto) {
      // Mais que a metade: arredonda para cima
      let m = parseInt(mantissa23, 2) + 1;
      if (m >= Math.pow(2, 23)) { m = 0; expBiased++; }
      mantissa23 = m.toString(2).padStart(23, '0');
    } else {
      // Exatamente a metade: arredonda para o par (round-to-even)
      if (parseInt(mantissa23[22]) % 2 !== 0) {
        let m = parseInt(mantissa23, 2) + 1;
        if (m >= Math.pow(2, 23)) { m = 0; expBiased++; }
        mantissa23 = m.toString(2).padStart(23, '0');
      }
    }
  }

  // Passo 5: montar os 32 bits
  const expBits = expBiased.toString(2).padStart(8, '0');
  const bits    = sinal.toString() + expBits + mantissa23;
  const hex     = parseInt(bits, 2).toString(16).toUpperCase().padStart(8, '0');

  // Passo 6: valor aproximado reconstruído
  const valorReal = (sinal === 0 ? 1 : -1)
    * (1 + parseInt(mantissa23, 2) / Math.pow(2, 23))
    * Math.pow(2, expBiased - 127);

  return {
    sinal    : sinal.toString(),
    expoente : expBits,
    mantissa : mantissa23,
    bits, hex,
    valor    : expBiased === 0 ? 0 : valorReal
  };
}

// ── 2. SIMULAÇÃO DE FLOAT32 (usando DataView para referência) ─

function paraFloat32(n) {
  const buf  = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setFloat32(0, n, false);
  return view.getFloat32(0, false);
}

function operacaoFloat32(a, b, op) {
  const fa = paraFloat32(a);
  const fb = paraFloat32(b);
  switch (op) {
    case '+': return paraFloat32(fa + fb);
    case '-': return paraFloat32(fa - fb);
    case '*': return paraFloat32(fa * fb);
    case '/': return fb !== 0 ? paraFloat32(fa / fb) : Infinity;
    default : return NaN;
  }
}

function operacaoNativa(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : Infinity;
    default : return NaN;
  }
}

// ── 3. EXIBIÇÃO DA REPRESENTAÇÃO ─────────────────────────────

function exibirRepresentacao(label, rep) {
  console.log(`\n  ${label}`);
  console.log(`    Decimal    : ${rep.valor}`);
  console.log(`    Sinal      : ${rep.sinal}`);
  console.log(`    Expoente   : ${rep.expoente}  ` +
    `(${parseInt(rep.expoente, 2)} - 127 = ${parseInt(rep.expoente, 2) - 127})`);
  console.log(`    Mantissa   : ${rep.mantissa}`);
  console.log(`    Bits (32)  : ${rep.bits}`);
  console.log(`    Hexadecimal: 0x${rep.hex}`);
}

// ── 4. ANÁLISE PRINCIPAL ──────────────────────────────────────

function analisarOperacao(a, b, op) {
  const SEP = '='.repeat(62);
  const sep = '-'.repeat(62);

  console.log(`\n${SEP}`);
  console.log('   CALCULADORA IEEE 754 — PRECISÃO SIMPLES (32 bits)');
  console.log(`${SEP}`);

  // Representação dos operandos
  const repA = decimalParaIEEE754(a);
  const repB = decimalParaIEEE754(b);

  console.log(`\n${sep}`);
  console.log('  REPRESENTAÇÃO DOS OPERANDOS');
  console.log(`${sep}`);
  exibirRepresentacao(`A = ${a}`, repA);
  exibirRepresentacao(`B = ${b}`, repB);

  // Operação
  const resF32 = operacaoFloat32(a, b, op);
  const resNat = operacaoNativa(a, b, op);
  const repRes = decimalParaIEEE754(resF32);

  console.log(`\n${sep}`);
  console.log(`  OPERAÇÃO: ${a} ${op} ${b}`);
  console.log(`${sep}`);
  exibirRepresentacao('Resultado (float32 simulado)', repRes);
  console.log(`\n  Resultado JS nativo (float64): ${resNat}`);

  // Erros
  const errAbs = Math.abs(resF32 - resNat);
  const errRel = Math.abs(resNat) > 0 ? errAbs / Math.abs(resNat) : 0;

  console.log(`\n${sep}`);
  console.log('  ANÁLISE DE ERROS');
  console.log(`${sep}`);
  console.log(`  Erro absoluto : ${errAbs.toExponential(6)}`);
  console.log(`  Erro relativo : ${(errRel * 100).toExponential(6)} %`);

  // ── Questões 6 a 10 ────────────────────────────────────────

  console.log(`\n${sep}`);
  console.log('  QUESTÕES 6 A 10');
  console.log(`${sep}`);

  // Q6
  console.log('\n  [Q6] O resultado é exatamente igual ao da operação nativa?');
  if (resF32 === resNat) {
    console.log('       ✅ SIM — os valores coincidem neste caso.');
  } else {
    console.log(`       ❌ NÃO`);
    console.log(`       float32 : ${resF32}`);
    console.log(`       float64 : ${resNat}`);
  }

  // Q7
  const repNat = decimalParaIEEE754(resNat);
  console.log('\n  [Q7] Houve diferença no valor binário do resultado?');
  console.log(`       float32         : ${repRes.bits}`);
  console.log(`       float64 (32 b.) : ${repNat.bits}`);
  console.log(`       ${repRes.bits === repNat.bits
    ? '❌ Bits idênticos neste caso.'
    : '✅ Bits diferentes — há impacto da precisão.'}`);

  // Q8
  console.log('\n  [Q8] Como arredondamento e limitação de bits influenciam?');
  console.log('       23 bits de mantissa = ~7 dígitos decimais de precisão.');
  console.log('       Resultados com mais dígitos são arredondados pelo método');
  console.log('       round-to-nearest-even. Cada operação pode acumular erros.');
  console.log(`       Erro absoluto nesta operação: ${errAbs.toExponential(4)}`);

  // Q9
  const r01 = decimalParaIEEE754(0.1);
  const r02 = decimalParaIEEE754(0.2);
  console.log('\n  [Q9] Por que 0.1 e 0.2 não têm representação exata?');
  console.log('       Em base 2:');
  console.log('         0.1 = 0.0001100110011001100...₂  (dízima periódica)');
  console.log('         0.2 = 0.0011001100110011001...₂  (dízima periódica)');
  console.log('       Com apenas 23 bits, a sequência infinita é arredondada.');
  console.log(`       0.1 → float32: ${r01.valor}  (0x${r01.hex})`);
  console.log(`       0.2 → float32: ${r02.valor}  (0x${r02.hex})`);

  // Q10
  const soma01  = operacaoFloat32(0.1, 0.2, '+');
  const errQ9   = Math.abs(soma01 - 0.3) / 0.3;
  const ccF32   = paraFloat32(paraFloat32(1.000001) - paraFloat32(1.0));
  const ccF64   = 1.000001 - 1.0;

  console.log('\n  [Q10] Que tipo de erro numérico esse fenômeno representa?');
  console.log('        ERRO DE ARREDONDAMENTO:');
  console.log(`          0.1 + 0.2 (float32) = ${soma01}`);
  console.log(`          Valor exato          = 0.3`);
  console.log(`          Erro relativo        = ${(errQ9 * 100).toExponential(4)} %`);
  console.log('        CANCELAMENTO CATASTRÓFICO:');
  console.log('          Ao subtrair dois números muito próximos, os bits');
  console.log('          significativos se cancelam e os bits menos significativos');
  console.log('          (já corrompidos pelo arredondamento) dominam o resultado.');
  console.log(`          1.000001 − 1.0 → float32: ${ccF32}  |  float64: ${ccF64}`);

  console.log(`\n${SEP}\n`);
}

// ── 5. ENTRADA INTERATIVA ─────────────────────────────────────

const rl = readline.createInterface({
  input : process.stdin,
  output: process.stdout
});

function perguntar(texto) {
  return new Promise(resolve => rl.question(texto, resolve));
}

async function main() {
  console.log('\n  Calculadora IEEE 754 — Precisão Simples (32 bits)');
  console.log('  --------------------------------------------------');

  const aStr = await perguntar('  Primeiro número (A) : ');
  const bStr = await perguntar('  Segundo número  (B) : ');
  const op   = await perguntar('  Operação (+,-,*,/)  : ');
  rl.close();

  const a = parseFloat(aStr);
  const b = parseFloat(bStr);

  if (isNaN(a) || isNaN(b)) {
    console.log('\n  ⚠ Entrada inválida. Use números decimais (ex: 0.1, 12.375).\n');
    return;
  }

  analisarOperacao(a, b, op.trim());
}

main();