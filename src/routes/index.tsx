import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator, Trash2, Moon, Sun } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Calculadora Financeira | Proporcional e Desconto" },
      {
        name: "description",
        content:
          "Calcule valores proporcionais de troca de plano e descontos de até 40%. Criada por Emanuel & Victor Vanissan.",
      },
      { property: "og:title", content: "Calculadora Financeira | Proporcional e Desconto" },
      {
        property: "og:description",
        content:
          "Calcule valores proporcionais de troca de plano e descontos de até 40% de forma automática.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CalculadoraProporcional,
});

function CalculadoraProporcional() {
  const [temaEscuro, setTemaEscuro] = useState(true);
  const [calculadoraAtiva, setCalculadoraAtiva] = useState<"proporcional" | "desconto">(
    "proporcional",
  );
  const [diaFechamento, setDiaFechamento] = useState("");
  const [diaTroca, setDiaTroca] = useState("");
  const [valorPlanoAntigo, setValorPlanoAntigo] = useState("");
  const [valorPlanoNovo, setValorPlanoNovo] = useState("");
  const [cicloUtilizacao, setCicloUtilizacao] = useState(30);

  const [resultado, setResultado] = useState({
    diasPlanoAntigo: 0,
    diasPlanoNovo: 0,
    valorProporcionalAntigo: 0,
    valorProporcionalNovo: 0,
    valorTotal: 0,
  });

  const [valorOriginal, setValorOriginal] = useState("");
  const [percentualDesconto, setPercentualDesconto] = useState("");
  const [valorFinalDesejado, setValorFinalDesejado] = useState("");
  const [modoDesconto, setModoDesconto] = useState<"percentual" | "valorFinal">("percentual");
  const [resultadoDesconto, setResultadoDesconto] = useState({
    valorDesconto: 0,
    valorFinal: 0,
    economiaTotal: 0,
    percentualCalculado: 0,
  });

  useEffect(() => {
    if (!diaFechamento || !diaTroca || !valorPlanoAntigo || !valorPlanoNovo) {
      return;
    }

    const fechamento = Number.parseInt(diaFechamento);
    const troca = Number.parseInt(diaTroca);
    const valorAntigo = Number.parseFloat(valorPlanoAntigo);
    const valorNovo = Number.parseFloat(valorPlanoNovo);

    let diasAntigo = 0;
    let diasNovo = 0;

    if (troca >= fechamento) {
      diasAntigo = troca - fechamento;
      diasNovo = cicloUtilizacao - diasAntigo;
    } else {
      diasAntigo = cicloUtilizacao - fechamento + troca;
      diasNovo = cicloUtilizacao - diasAntigo;
    }

    const valorPropAntigo = (valorAntigo / cicloUtilizacao) * diasAntigo;
    const valorPropNovo = (valorNovo / cicloUtilizacao) * diasNovo;

    setResultado({
      diasPlanoAntigo: diasAntigo,
      diasPlanoNovo: diasNovo,
      valorProporcionalAntigo: valorPropAntigo,
      valorProporcionalNovo: valorPropNovo,
      valorTotal: valorPropAntigo + valorPropNovo,
    });
  }, [diaFechamento, diaTroca, valorPlanoAntigo, valorPlanoNovo, cicloUtilizacao]);

  useEffect(() => {
    if (!valorOriginal) {
      return;
    }

    const valor = Number.parseFloat(valorOriginal);

    if (modoDesconto === "percentual") {
      if (!percentualDesconto) {
        setResultadoDesconto({ valorDesconto: 0, valorFinal: 0, economiaTotal: 0, percentualCalculado: 0 });
        return;
      }

      const desconto = Number.parseFloat(percentualDesconto);

      if (desconto > 40) {
        setPercentualDesconto("40");
        return;
      }

      const valorDesconto = (valor * desconto) / 100;

      setResultadoDesconto({
        valorDesconto: valorDesconto,
        valorFinal: valor - valorDesconto,
        economiaTotal: valorDesconto,
        percentualCalculado: desconto,
      });
    } else {
      if (!valorFinalDesejado) {
        setResultadoDesconto({ valorDesconto: 0, valorFinal: 0, economiaTotal: 0, percentualCalculado: 0 });
        return;
      }

      const finalDesejado = Number.parseFloat(valorFinalDesejado);
      const valorDesconto = valor - finalDesejado;
      let percentual = (valorDesconto / valor) * 100;

      if (percentual > 40) {
        percentual = 40;
      }

      if (percentual < 0) {
        percentual = 0;
      }

      const descontoReal = (valor * percentual) / 100;

      setResultadoDesconto({
        valorDesconto: descontoReal,
        valorFinal: valor - descontoReal,
        economiaTotal: descontoReal,
        percentualCalculado: percentual,
      });
    }
  }, [valorOriginal, percentualDesconto, valorFinalDesejado, modoDesconto]);

  const limparCampos = () => {
    setDiaFechamento("");
    setDiaTroca("");
    setValorPlanoAntigo("");
    setValorPlanoNovo("");
    setCicloUtilizacao(30);
  };

  const inputClasse = temaEscuro
    ? "bg-gray-900 border-gray-600 text-white placeholder:text-gray-500"
    : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-400";

  return (
    <div
      className={`min-h-screen relative overflow-hidden transition-colors duration-300 ${
        temaEscuro
          ? "bg-gradient-to-br from-gray-900 to-slate-800"
          : "bg-gradient-to-br from-blue-50 to-indigo-100"
      }`}
    >
      {/* Marca d'água */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className={`text-6xl md:text-8xl font-bold transform rotate-12 select-none transition-colors duration-300 ${
            temaEscuro ? "text-gray-700/30" : "text-gray-200/30"
          }`}
        >
          Criado por Emanuel &amp; Victor Vanissan
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1
            className={`text-4xl font-bold mb-4 flex items-center justify-center gap-3 transition-colors duration-300 ${
              temaEscuro ? "text-white" : "text-gray-800"
            }`}
          >
            <Calculator className="h-10 w-10 text-blue-600" />
            Calculadoras Financeiras
          </h1>

          {/* Botão de tema */}
          <div className="flex justify-center mb-4">
            <Button
              onClick={() => setTemaEscuro(!temaEscuro)}
              variant="outline"
              size="sm"
              className={`transition-colors duration-300 ${
                temaEscuro
                  ? "bg-gray-800 border-gray-600 text-white hover:bg-gray-700 hover:text-white"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {temaEscuro ? <Sun className="h-4 w-4 mr-2" /> : <Moon className="h-4 w-4 mr-2" />}
              {temaEscuro ? "Modo Claro" : "Modo Escuro"}
            </Button>
          </div>

          {/* Botões de navegação */}
          <div className="flex justify-center gap-4 mb-6">
            <Button
              onClick={() => setCalculadoraAtiva("proporcional")}
              className={`px-6 py-2 transition-colors duration-300 ${
                calculadoraAtiva === "proporcional"
                  ? "bg-blue-600 text-white hover:bg-blue-700 border border-blue-600"
                  : temaEscuro
                    ? "bg-gray-800 border border-gray-600 text-white hover:bg-gray-700"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              Calculadora Proporcional
            </Button>
            <Button
              onClick={() => setCalculadoraAtiva("desconto")}
              className={`px-6 py-2 transition-colors duration-300 ${
                calculadoraAtiva === "desconto"
                  ? "bg-blue-600 text-white hover:bg-blue-700 border border-blue-600"
                  : temaEscuro
                    ? "bg-gray-800 border border-gray-600 text-white hover:bg-gray-700"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              Calculadora de Desconto
            </Button>
          </div>

          <p
            className={`text-lg transition-colors duration-300 ${
              temaEscuro ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {calculadoraAtiva === "proporcional"
              ? "Calcule o valor proporcional da mudança de plano"
              : "Calcule descontos de até 40% sobre qualquer valor"}
          </p>
        </div>

        {calculadoraAtiva === "proporcional" ? (
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Card de Entrada - Proporcional */}
            <Card
              className={`shadow-lg transition-colors duration-300 ${
                temaEscuro ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
              }`}
            >
              <CardHeader>
                <CardTitle
                  className={`text-xl transition-colors duration-300 ${
                    temaEscuro ? "text-blue-400" : "text-blue-700"
                  }`}
                >
                  Dados do Plano
                </CardTitle>
                <CardDescription
                  className={`transition-colors duration-300 ${
                    temaEscuro ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Calculadora Criada por Emanuel Borges &amp; Victor Vanissan
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      className={`transition-colors duration-300 ${
                        temaEscuro ? "text-gray-300" : "text-gray-700"
                      }`}
                      htmlFor="diaFechamento"
                    >
                      Dia do Fechamento
                    </Label>
                    <Input
                      id="diaFechamento"
                      type="number"
                      inputMode="numeric"
                      min="1"
                      max="31"
                      placeholder="Ex: 15"
                      className={inputClasse}
                      value={diaFechamento}
                      onChange={(e) => setDiaFechamento(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      className={`transition-colors duration-300 ${
                        temaEscuro ? "text-gray-300" : "text-gray-700"
                      }`}
                      htmlFor="diaTroca"
                    >
                      Dia da Troca
                    </Label>
                    <Input
                      id="diaTroca"
                      type="number"
                      inputMode="numeric"
                      min="1"
                      max="31"
                      placeholder="Ex: 20"
                      className={inputClasse}
                      value={diaTroca}
                      onChange={(e) => setDiaTroca(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    className={`transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-700"
                    }`}
                    htmlFor="valorAntigo"
                  >
                    Valor do Plano Antigo (R$)
                  </Label>
                  <Input
                    id="valorAntigo"
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    placeholder="Ex: 89.90"
                    className={inputClasse}
                    value={valorPlanoAntigo}
                    onChange={(e) => setValorPlanoAntigo(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    className={`transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-700"
                    }`}
                    htmlFor="valorNovo"
                  >
                    Valor do Plano Novo (R$)
                  </Label>
                  <Input
                    id="valorNovo"
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    placeholder="Ex: 129.90"
                    className={inputClasse}
                    value={valorPlanoNovo}
                    onChange={(e) => setValorPlanoNovo(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    className={`transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-700"
                    }`}
                    htmlFor="ciclo"
                  >
                    Ciclo de Utilização (dias)
                  </Label>
                  <Input
                    id="ciclo"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="31"
                    className={inputClasse}
                    value={cicloUtilizacao}
                    onChange={(e) => setCicloUtilizacao(Number.parseInt(e.target.value) || 30)}
                  />
                </div>

                <Button
                  onClick={limparCampos}
                  variant="outline"
                  className={`w-full bg-transparent transition-colors duration-300 ${
                    temaEscuro
                      ? "border-gray-600 text-gray-200 hover:bg-gray-700 hover:text-white"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Limpar Campos
                </Button>
              </CardContent>
            </Card>

            {/* Card de Resultado - Proporcional */}
            <Card
              className={`shadow-lg transition-colors duration-300 ${
                temaEscuro ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
              }`}
            >
              <CardHeader>
                <CardTitle
                  className={`text-xl transition-colors duration-300 ${
                    temaEscuro ? "text-green-400" : "text-green-700"
                  }`}
                >
                  Resultado do Cálculo
                </CardTitle>
                <CardDescription
                  className={`transition-colors duration-300 ${
                    temaEscuro ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Valores proporcionais calculados automaticamente
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  className={`p-4 rounded-lg transition-colors duration-300 ${
                    temaEscuro ? "bg-blue-900/50 border border-blue-700" : "bg-blue-50"
                  }`}
                >
                  <h3
                    className={`font-semibold mb-2 transition-colors duration-300 ${
                      temaEscuro ? "text-blue-300" : "text-blue-800"
                    }`}
                  >
                    Plano Antigo
                  </h3>
                  <p
                    className={`text-sm transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Dias utilizados: <span className="font-bold">{resultado.diasPlanoAntigo}</span>
                  </p>
                  <p
                    className={`text-lg font-bold transition-colors duration-300 ${
                      temaEscuro ? "text-blue-400" : "text-blue-700"
                    }`}
                  >
                    R$ {resultado.valorProporcionalAntigo.toFixed(2)}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-lg transition-colors duration-300 ${
                    temaEscuro ? "bg-green-900/50 border border-green-700" : "bg-green-50"
                  }`}
                >
                  <h3
                    className={`font-semibold mb-2 transition-colors duration-300 ${
                      temaEscuro ? "text-green-300" : "text-green-800"
                    }`}
                  >
                    Plano Novo
                  </h3>
                  <p
                    className={`text-sm transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Dias utilizados: <span className="font-bold">{resultado.diasPlanoNovo}</span>
                  </p>
                  <p
                    className={`text-lg font-bold transition-colors duration-300 ${
                      temaEscuro ? "text-green-400" : "text-green-700"
                    }`}
                  >
                    R$ {resultado.valorProporcionalNovo.toFixed(2)}
                  </p>
                </div>

                <div
                  className={`p-6 rounded-lg border-2 transition-colors duration-300 ${
                    temaEscuro
                      ? "bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-purple-600"
                      : "bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200"
                  }`}
                >
                  <h3
                    className={`font-bold text-xl mb-2 transition-colors duration-300 ${
                      temaEscuro ? "text-purple-300" : "text-purple-800"
                    }`}
                  >
                    Valor Total
                  </h3>
                  <p
                    className={`text-3xl font-bold transition-colors duration-300 ${
                      temaEscuro ? "text-purple-400" : "text-purple-700"
                    }`}
                  >
                    R$ {resultado.valorTotal.toFixed(2)}
                  </p>
                  <p
                    className={`text-sm mt-2 transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Valor a ser cobrado no próximo ciclo
                  </p>
                </div>

                {resultado.valorTotal > 0 && (
                  <div
                    className={`p-4 rounded-lg border transition-colors duration-300 ${
                      temaEscuro ? "bg-yellow-900/30 border-yellow-600" : "bg-yellow-50 border-yellow-200"
                    }`}
                  >
                    <h4
                      className={`font-semibold mb-1 transition-colors duration-300 ${
                        temaEscuro ? "text-yellow-300" : "text-yellow-800"
                      }`}
                    >
                      Resumo:
                    </h4>
                    <p
                      className={`text-sm transition-colors duration-300 ${
                        temaEscuro ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      <strong>Como chegamos neste valor:</strong>
                      <br />• Plano antigo (R$ {valorPlanoAntigo}): usado por{" "}
                      {resultado.diasPlanoAntigo} dias = R${" "}
                      {resultado.valorProporcionalAntigo.toFixed(2)}
                      <br />• Plano novo (R$ {valorPlanoNovo}): usado por {resultado.diasPlanoNovo}{" "}
                      dias = R$ {resultado.valorProporcionalNovo.toFixed(2)}
                      <br />• <strong>Total proporcional:</strong> R${" "}
                      {resultado.valorTotal.toFixed(2)} (baseado no uso de {cicloUtilizacao} dias do
                      ciclo)
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Card de Entrada - Desconto */}
            <Card
              className={`shadow-lg transition-colors duration-300 ${
                temaEscuro ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
              }`}
            >
              <CardHeader>
                <CardTitle
                  className={`text-xl transition-colors duration-300 ${
                    temaEscuro ? "text-orange-400" : "text-orange-700"
                  }`}
                >
                  Calculadora de Desconto
                </CardTitle>
                <CardDescription
                  className={`transition-colors duration-300 ${
                    temaEscuro ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Descontos de até 40% - Criada por Emanuel Borges &amp; Victor Vanissan
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label
                    className={`transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-700"
                    }`}
                    htmlFor="valorOriginal"
                  >
                    Valor Original (R$)
                  </Label>
                  <Input
                    id="valorOriginal"
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    placeholder="Ex: 59.99"
                    className={inputClasse}
                    value={valorOriginal}
                    onChange={(e) => setValorOriginal(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    className={`transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Modo de Cálculo
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      onClick={() => setModoDesconto("percentual")}
                      className={`transition-colors duration-300 ${
                        modoDesconto === "percentual"
                          ? "bg-blue-600 text-white hover:bg-blue-700 border border-blue-600"
                          : temaEscuro
                            ? "bg-gray-700 border border-gray-600 text-gray-300 hover:bg-gray-600"
                            : "bg-gray-100 border border-gray-300 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Por Percentual
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setModoDesconto("valorFinal")}
                      className={`transition-colors duration-300 ${
                        modoDesconto === "valorFinal"
                          ? "bg-blue-600 text-white hover:bg-blue-700 border border-blue-600"
                          : temaEscuro
                            ? "bg-gray-700 border border-gray-600 text-gray-300 hover:bg-gray-600"
                            : "bg-gray-100 border border-gray-300 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Por Valor Final
                    </Button>
                  </div>
                </div>

                {modoDesconto === "percentual" ? (
                  <div className="space-y-2">
                    <Label
                      className={`transition-colors duration-300 ${
                        temaEscuro ? "text-gray-300" : "text-gray-700"
                      }`}
                      htmlFor="percentualDesconto"
                    >
                      Percentual de Desconto (%)
                    </Label>
                    <Input
                      id="percentualDesconto"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="40"
                      step="0.1"
                      placeholder="Ex: 10"
                      className={inputClasse}
                      value={percentualDesconto}
                      onChange={(e) => setPercentualDesconto(e.target.value)}
                    />
                    <p className={`text-xs ${temaEscuro ? "text-gray-400" : "text-gray-500"}`}>
                      Máximo: 40%
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label
                      className={`transition-colors duration-300 ${
                        temaEscuro ? "text-gray-300" : "text-gray-700"
                      }`}
                      htmlFor="valorFinalDesejado"
                    >
                      Valor Final Desejado (R$)
                    </Label>
                    <Input
                      id="valorFinalDesejado"
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      placeholder="Ex: 49.99"
                      className={inputClasse}
                      value={valorFinalDesejado}
                      onChange={(e) => setValorFinalDesejado(e.target.value)}
                    />
                    <p className={`text-xs ${temaEscuro ? "text-gray-400" : "text-gray-500"}`}>
                      O app calcula a % exata para chegar nesse valor (máx. 40%)
                    </p>
                  </div>
                )}

                <Button
                  onClick={() => {
                    setValorOriginal("");
                    setPercentualDesconto("");
                    setValorFinalDesejado("");
                    setResultadoDesconto({ valorDesconto: 0, valorFinal: 0, economiaTotal: 0, percentualCalculado: 0 });
                  }}
                  variant="outline"
                  className={`w-full bg-transparent transition-colors duration-300 ${
                    temaEscuro
                      ? "border-gray-600 text-gray-200 hover:bg-gray-700 hover:text-white"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Limpar Campos
                </Button>
              </CardContent>
            </Card>

            {/* Card de Resultado - Desconto */}
            <Card
              className={`shadow-lg transition-colors duration-300 ${
                temaEscuro ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
              }`}
            >
              <CardHeader>
                <CardTitle
                  className={`text-xl transition-colors duration-300 ${
                    temaEscuro ? "text-red-400" : "text-red-700"
                  }`}
                >
                  Resultado do Desconto
                </CardTitle>
                <CardDescription
                  className={`transition-colors duration-300 ${
                    temaEscuro ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Cálculo automático do desconto aplicado
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  className={`p-4 rounded-lg transition-colors duration-300 ${
                    temaEscuro ? "bg-gray-700 border border-gray-600" : "bg-gray-50"
                  }`}
                >
                  <h3
                    className={`font-semibold mb-2 transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-800"
                    }`}
                  >
                    Valor Original
                  </h3>
                  <p
                    className={`text-2xl font-bold transition-colors duration-300 ${
                      temaEscuro ? "text-gray-200" : "text-gray-700"
                    }`}
                  >
                    R$ {Number.parseFloat(valorOriginal || "0").toFixed(2)}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-lg transition-colors duration-300 ${
                    temaEscuro ? "bg-red-900/50 border border-red-700" : "bg-red-50"
                  }`}
                >
                  <h3
                    className={`font-semibold mb-2 transition-colors duration-300 ${
                      temaEscuro ? "text-red-300" : "text-red-800"
                    }`}
                  >
                    Desconto ({resultadoDesconto.percentualCalculado.toFixed(1)}%)
                  </h3>
                  <p
                    className={`text-xl font-bold transition-colors duration-300 ${
                      temaEscuro ? "text-red-400" : "text-red-700"
                    }`}
                  >
                    - R$ {resultadoDesconto.valorDesconto.toFixed(2)}
                  </p>
                </div>

                <div
                  className={`p-6 rounded-lg border-2 transition-colors duration-300 ${
                    temaEscuro
                      ? "bg-gradient-to-r from-green-900/50 to-emerald-900/50 border-green-600"
                      : "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200"
                  }`}
                >
                  <h3
                    className={`font-bold text-xl mb-2 transition-colors duration-300 ${
                      temaEscuro ? "text-green-300" : "text-green-800"
                    }`}
                  >
                    Valor Final
                  </h3>
                  <p
                    className={`text-3xl font-bold transition-colors duration-300 ${
                      temaEscuro ? "text-green-400" : "text-green-700"
                    }`}
                  >
                    R$ {resultadoDesconto.valorFinal.toFixed(2)}
                  </p>
                  <p
                    className={`text-sm mt-2 transition-colors duration-300 ${
                      temaEscuro ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Valor com desconto aplicado
                  </p>
                </div>

                {resultadoDesconto.economiaTotal > 0 && (
                  <div
                    className={`p-4 rounded-lg border transition-colors duration-300 ${
                      temaEscuro ? "bg-blue-900/30 border-blue-600" : "bg-blue-50 border-blue-200"
                    }`}
                  >
                    <h4
                      className={`font-semibold mb-1 transition-colors duration-300 ${
                        temaEscuro ? "text-blue-300" : "text-blue-800"
                      }`}
                    >
                      Resumo da Economia:
                    </h4>
                    <p
                      className={`text-sm transition-colors duration-300 ${
                        temaEscuro ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      <strong>Você economizou:</strong> R${" "}
                      {resultadoDesconto.economiaTotal.toFixed(2)}
                      <br />
                      <strong>Percentual aplicado:</strong> {resultadoDesconto.percentualCalculado.toFixed(1)}% sobre R${" "}
                      {Number.parseFloat(valorOriginal || "0").toFixed(2)}
                      <br />
                      <strong>Valor final:</strong> R$ {resultadoDesconto.valorFinal.toFixed(2)}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Footer */}
        <div
          className={`text-center mt-12 transition-colors duration-300 ${
            temaEscuro ? "text-gray-400" : "text-gray-500"
          }`}
        >
          <p className="text-sm">
            © 2025 - Criado por Emanuel &amp; Victor Vanissan — Versão: 3.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
