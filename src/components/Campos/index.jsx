import { useState } from "react";
import styles from "./Campos.module.css";

export default function Campos() {
    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [resultado, setResultado] = useState(null);
    const [mensagem, setMensagem] = useState("");

    function calculaIMC(e) {
        e.preventDefault();
        const p = parseFloat(peso.replace(",", "."));
        const a = parseFloat(altura.replace(",", "."));

        if (Number.isNaN(p) || Number.isNaN(a) || p <= 0 || a <= 0) {
            setResultado(null);
            setMensagem("Informe peso e altura válidos (maiores que 0).");
            return;
        }

        const imc = p / (a * a);
        setResultado(imc);

        let classificacao = "";
        if (imc < 18.5) classificacao = "Abaixo do peso";
        else if (imc < 25) classificacao = "Peso normal";
        else if (imc < 30) classificacao = "Sobrepeso";
        else classificacao = "Obesidade";

        setMensagem(`${classificacao} (${imc.toFixed(2)})`);
    }

    function limpar() {
        setPeso("");
        setAltura("");
        setResultado(null);
        setMensagem("");
    }

    return (
        <form onSubmit={calculaIMC} className={styles.form}>
            <div className={styles.campo}>
                <label className={styles.rotulo} htmlFor="peso">Peso (kg)</label>
                <input
                    id="peso"
                    type="text"
                    value={peso}
                    onChange={(e) => setPeso(e.target.value)}
                    placeholder="Ex: 70.5"
                    className={styles.entrada}
                />
            </div>

            <div className={styles.campo}>
                <label className={styles.rotulo} htmlFor="altura">Altura (m)</label>
                <input
                    id="altura"
                    type="text"
                    value={altura}
                    onChange={(e) => setAltura(e.target.value)}
                    placeholder="Ex: 1.75"
                    className={styles.entrada}
                />
            </div>

            <div className={styles.acoes}>
                <button type="submit" className={`${styles.botao} ${styles.botaoPrimario}`}>
                    Calcular IMC
                </button>
                <button type="button" onClick={limpar} className={styles.botao}>
                    Limpar
                </button>
            </div>

            <div className={styles.resultado}>
                {mensagem && (
                    <div>
                        <strong>Resultado:</strong> {mensagem}
                        {resultado != null && (
                            <div>IMC: {resultado.toFixed(2)}</div>
                        )}
                    </div>
                )}
            </div>
        </form>
    );
}