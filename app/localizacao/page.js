import { localizacao } from '../../database/tables';
import './style3.css'
async function LocalizacaoPage() {
    const local = await localizacao.findAll();
    console.log(local);

    return (
        <>
           <h1>Localizacao</h1>
           <a href='/localizacao/novo'>Cadastrar Localizacao</a>
           <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>RUA</th>
                        <th>NMR</th>
                        <th>BAIRRO</th>
                    </tr>
                </thead>
                <tbody>
                    {local.map((fil) => (
                        <tr key={fil.id}>
                            <td>{fil.id}</td>
                            <td>{fil.rua}</td>
                            <td>{fil.nmr}</td>
                            <td>{fil.bairro}</td>
                        </tr>
                    ))}
                </tbody>
           </table>
        </>
    );
}

export default LocalizacaoPage;
