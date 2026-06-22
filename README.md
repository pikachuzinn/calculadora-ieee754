Calculadora IEEE 754 — Precisão Simples (32 bits)

📌 Sobre o projeto

Calculadora desenvolvida como parte da atividade da disciplina de Cálculo Numérico da Professora Tânia Camila Kochmanscky Goulart. O programa realiza a conversão manual de números decimais para o padrão IEEE 754 de precisão simples (32 bits) e executa operações aritméticas com análise de erros, sem o uso de bibliotecas externas.

🎯 Objetivo

Explorar a representação de números em ponto flutuante no padrão IEEE 754, compreendendo:
O processo de normalização e armazenamento binário
Os efeitos do arredondamento e da limitação de bits
Os conceitos de erro absoluto, erro relativo e cancelamento catastrófico


⚙️ Funcionalidades


✅ Conversão decimal → IEEE 754 (sinal, expoente, mantissa, hex)
✅ Tratamento de números especiais: NaN, ±Infinito, ±Zero
✅ Arredondamento round-to-even (padrão IEEE 754)
✅ Operações aritméticas: +, -, *, /
✅ Comparação entre resultado em float32 e float64 nativo
✅ Cálculo de erro absoluto e erro relativo


🚀 Como executar

Pré-requisitos


Node.js instalado (versão 14 ou superior)
Instalação

# Clone o repositório
git clone https://github.com/pikachuzinn/calculadora-ieee754

# Entre na pasta
cd calculadora-ieee754
Execução

node calculadora_ieee754.js
Exemplo de uso

  Calculadora IEEE 754 — Precisão Simples (32 bits)
  --------------------------------------------------
  Primeiro número (A) : 0.1
  Segundo número  (B) : 0.2
  Operação (+,-,*,/)  : +

Saída esperada

  ┌─ A = 0.1 ──────────────────────────────────────────────┐
  │  Sinal   : 0
  │  Expoente: 01111011  (valor real = -4)
  │  Mantissa: 10011001100110011001101
  │  Binário : 00111101110011001100110011001101
  │  Hex     : 3DCCCCCD
  │  Float32 : 0.100000001490116119384765625
  └────────────────────────────────────────────────────────┘

  ┌─ Resultado: A + B ──────────────────────────────────────┐
  │  Resultado float32 : 0.30000001192092895507812500
  │  Resultado float64 : 0.30000000000000004
  │  Erro absoluto     : 1.19209e-8
  │  Erro relativo     : 3.97364e-8
  └────────────────────────────────────────────────────────┘

📚 Referências


VIANA, G. V. R. Padrão IEEE 754 para Aritmética Binária de Ponto Flutuante. UECE.
KNUTH, D. E. The Art of Computer Programming. vol. 2. Addison-Wesley, 1998.
RUGGIERO, M. A. G.; LOPES, V. L. R. Cálculo Numérico. Pearson Makron Books, 1996.
ANSI/IEEE Std 754-1985. IEEE Standard for Binary Floating-Point Arithmetic. New York, 1985.


👨‍💻 Autor

Henan Heiiji Shirahige
Engenharia de Software — Cálculo Numérico
Professora: Tânia Camila Kochmanscky Goulart
