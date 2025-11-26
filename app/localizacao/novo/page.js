import { localizacao } from "../../../database/tables";
import { redirect } from "next/navigation";

async function saveLocalizacao(formData) {
    'use server';

    const dados = {
        rua: formData.get('rua'),
        nmr: formData.get('nmr'),
        bairro: formData.get('bairro')
    };

    await localizacao.create(dados);   
    redirect('/localizacao');
}
function TelaNovaLocalizacao() {
    return (
        <form action={saveLocalizacao}>
            <label>Nome da Rua</label><br/>
            <input type="text" name="rua" /><br/>

            <label>Número do Imovel</label><br/>
            <input type="number" name="nmr" /><br/>

            <label>Nome do Bairro</label><br/>
            <input type="text" name="bairro" /><br/>

            <hr />
            <button type="submit">Cadastrar</button>
        </form>
    );
}

export default TelaNovaLocalizacao;