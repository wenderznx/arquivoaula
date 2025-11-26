import { DataTypes } from "sequelize";
import mysql from "./mysql.js";

const cadastrousuario = mysql.define("cadastrousuario",{
    nome: DataTypes.STRING,
    email: DataTypes.STRING,
    senha: DataTypes.STRING,
    perfil: DataTypes.STRING
});

const locador = mysql.define("locador",{
   
});

const locatario = mysql.define("locatario",{
    enderecoatual: DataTypes.STRING
});

const imovel = mysql.define("imovel",{
    tipo: DataTypes.STRING,
    quartos: DataTypes.INTEGER,
    banheiros: DataTypes.INTEGER
});

const localizacao = mysql.define("localizacao",{
    rua: DataTypes.STRING,
    nmr: DataTypes.STRING,
    bairro: DataTypes.STRING
});

const contrato = mysql.define("contrato",{
    dataini: DataTypes.DATEONLY,
    datafim: DataTypes.DATEONLY
});

locador.belongsTo(cadastrousuario);
locatario.belongsTo(cadastrousuario);

imovel.belongsTo(localizacao);
localizacao.hasMany(imovel);

imovel.belongsTo(locador);
locador.hasMany(imovel);

contrato.belongsTo(locador);
locador.hasMany(contrato);
contrato.belongsTo(locatario);
contrato.belongsTo(imovel);

mysql.sync();

export{cadastrousuario, locador, localizacao, locatario, imovel, contrato};