const funcoes = require('./funcoes');

describe("Testes do módulo funcoes.js", () => {

  test("ehPar deve retornar true para números pares e false para ímpares", () => {
    expect(funcoes.ehPar(2)).toBe(true);
    expect(funcoes.ehPar(3)).toBe(false);
  });

  test("temMaisDeCincoLetras deve retornar true para palavras com mais de 5 letras", () => {
    expect(funcoes.temMaisDeCincoLetras("programa")).toBe(true);
    expect(funcoes.temMaisDeCincoLetras("casa")).toBe(false);
  });

  test("verificarIdade deve retornar 'maior de idade' ou 'menor de idade'", () => {
    expect(funcoes.verificarIdade(18)).toBe("maior de idade");
    expect(funcoes.verificarIdade(16)).toBe("menor de idade");
  });

  test("somar deve retornar a soma correta de dois números", () => {
    expect(funcoes.somar(2, 3)).toBe(5);
    expect(funcoes.somar(-2, 5)).toBe(3);
  });

  test("nomeComecaComA deve verificar se o nome começa com 'A'", () => {
    expect(funcoes.nomeComecaComA("Ana")).toBe(true);
    expect(funcoes.nomeComecaComA("ana")).toBe(true);
    expect(funcoes.nomeComecaComA("Bruno")).toBe(false);
  });

  test("campoVazio deve retornar true se a string estiver vazia", () => {
    expect(funcoes.campoVazio("")).toBe(true);
    expect(funcoes.campoVazio("texto")).toBe(false);
  });

  test("senhaValida deve retornar true se a senha tiver pelo menos 6 caracteres", () => {
    expect(funcoes.senhaValida("123456")).toBe(true);
    expect(funcoes.senhaValida("123")).toBe(false);
  });

  test("tipoNumero deve retornar 'positivo', 'negativo' ou 'zero'", () => {
    expect(funcoes.tipoNumero(5)).toBe("positivo");
    expect(funcoes.tipoNumero(-3)).toBe("negativo");
    expect(funcoes.tipoNumero(0)).toBe("zero");
  });

  test("multiplicar deve retornar a multiplicação correta", () => {
    expect(funcoes.multiplicar(2, 3)).toBe(6);
    expect(funcoes.multiplicar(-2, 3)).toBe(-6);
  });

  test("emailValido deve retornar true se o e-mail contém @", () => {
    expect(funcoes.emailValido("teste@email.com")).toBe(true);
    expect(funcoes.emailValido("teste.com")).toBe(false);
  });

  test("podeVotar deve retornar true se a idade for >= 16", () => {
    expect(funcoes.podeVotar(16)).toBe(true);
    expect(funcoes.podeVotar(15)).toBe(false);
  });

  test("estaMaiusculo deve retornar true se a palavra estiver toda em maiúsculas", () => {
    expect(funcoes.estaMaiusculo("MAIUSCULO")).toBe(true);
    expect(funcoes.estaMaiusculo("Maiusculo")).toBe(false);
  });

  test("passou deve retornar true se a nota for >= 7", () => {
    expect(funcoes.passou(7)).toBe(true);
    expect(funcoes.passou(6)).toBe(false);
  });

  test("entreDezEVinte deve retornar true se o número estiver entre 10 e 20", () => {
    expect(funcoes.entreDezEVinte(10)).toBe(true);
    expect(funcoes.entreDezEVinte(20)).toBe(true);
    expect(funcoes.entreDezEVinte(9)).toBe(false);
    expect(funcoes.entreDezEVinte(21)).toBe(false);
  });

  test("nomeNaLista deve retornar true se o nome estiver na lista fixa", () => {
    expect(funcoes.nomeNaLista("João")).toBe(true);
    expect(funcoes.nomeNaLista("Maria")).toBe(true);
    expect(funcoes.nomeNaLista("Pedro")).toBe(true);
    expect(funcoes.nomeNaLista("Lucas")).toBe(false);
  });

});
