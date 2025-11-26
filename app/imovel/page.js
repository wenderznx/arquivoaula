import { imovel } from '../../database/tables';
import './style.css';
async function ImovelPage() {
    const imoveis = await imovel.findAll();
    console.log(imoveis);

    return (
        <>
           <h1>Imóvel</h1>
           <a href='/imovel/novo'>Cadastrar Imovel</a>
           <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>TIPO</th>
                        <th>QUARTOS</th>
                        <th>BANHEIROS</th>
                    </tr>
                </thead>
                <tbody>
                    {imoveis.map((fil) => (
                        <tr key={fil.id}>
                            <td>{fil.id}</td>
                            <td>{fil.tipo}</td>
                            <td>{fil.quartos}</td>
                            <td>{fil.banheiros}</td>
                        </tr>
                    ))}
                </tbody>
           </table>
        </>
    );
}

export default ImovelPage;
