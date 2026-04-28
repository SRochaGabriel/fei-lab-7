// módulo http
let http = require('http');
// módulo express
let express = require('express');

// instanciando o express
let app = express();

// método use() utilizado para definir em qual pasta estará o conteúdo estatístico
app.use(express.static('./public'));

// cria o servidor
let server = http.createServer(app)
// define numero da porta que o servidor ouvirá
server.listen(80)