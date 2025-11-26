
import { contrato } from '../../database/tables';
import { redirect } from 'next/navigation';
import './style4.css'

async function removeContrato(formData){
    "use server";
    const id = formData.get('id');
    const contrato = await contrato.findByPk(id);
    await contrato.destroy();
    redirect('/contrato');
}

async function ContratoPage() {
    const ctr = await contrato.findAll();
    console.log(ctr);

    return (
        <>
           <h1>Contrato</h1>

           
           <a href='/contrato/novo'>Cadastrar Contrato</a>
           <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>INICIO</th>
                        <th>FIM</th>
                    </tr>
                </thead>
                <tbody>
                    {ctr.map((fil) => (
                        <tr key={fil.id}>
                            <td>{fil.id}</td>
                            <td>{fil.dataini}</td>
                            <td>{fil.datafim}</td>

                            <td>
                                <form action={removeContrato}>
                                    <input type = 'text' name = 'id' defaultValue={fil.id}/>
                                    <button>Excluir</button>
                                </form>
                            </td>
                        </tr>
                    ))}
                </tbody>
           </table>
        </>
    );
}

export default ContratoPage;
