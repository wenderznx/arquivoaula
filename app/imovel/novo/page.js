import { imovel } from "../../../database/tables";  // nome minúsculo
import { redirect } from "next/navigation";

async function saveImovel(formData) {
    'use server';

    const dados = {
        tipo: formData.get('tipo'),
        quartos: formData.get('quartos'),
        banheiros: formData.get('banheiros')
    };

    await imovel.create(dados);   
    redirect('/imovel');
}

function TelaNovoImovel() {
    return (
        <form action={saveImovel}>
            <label>Tipo de Imóvel</label><br/>
            <input type="text" name="tipo" /><br/>

            <label>Quantidade de Quartos</label><br/>
            <input type="number" name="quartos" /><br/>

            <label>Quantidade de Banheiros</label><br/>
            <input type="number" name="banheiros" /><br/>

            <hr />
            <button type="submit">Cadastrar</button>
        </form>
    );
}

export default TelaNovoImovel;
