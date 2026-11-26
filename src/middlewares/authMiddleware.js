const jwt = require('jsonwebtoken');
require('dotenv').config();
const token = require('../utils/generateToken');

module.exports = (req, res, next) => {

    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer')) return res.status(401).json({ msg: 'Sem token!' });

    
    const token = authorization.slice(7);

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.usuarioID = decoded.id;

        console.log(decoded)

        next();

    } catch (error){

        return res.status(401).json({ msg: 'Token inválido!' })
    }

    console.log("token: ", jwt.decode);

};


