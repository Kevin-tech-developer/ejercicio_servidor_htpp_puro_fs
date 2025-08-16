const http = require('http');
const path = require('path');
const fs = require('fs');
const PORT = 3000;

const server = http.createServer((req, res)=>{ //creamos el servidor con http
    console.log(`se realizo una peticion: ${req.method}-${req.url}`)//loggeamos las peticiones entrantes
    if(req.method === 'GET' && req.url === '/'){//evaluamos las peticiones
        const rutaArchivo = path.join(__dirname, 'views', 'index.html')//obtenemos el archivo
        fs.readFile(rutaArchivo, (err, data)=>{//leemos el archivo
            if(err){
                res.writeHead(500,{'Content-Type':'text/plain'})
                return res.end('error al servir el archivo')
            }
            res.writeHead(200,{'Content-Type': 'text/html'})//contenido de la respuesta
            res.end(data);//respuesta
        })
    }
    else{//y si no
        const rutaArchivo = path.join(__dirname, 'views', 'error.html');
        fs.readFile(rutaArchivo,(err, data)=>{
            if(err){
                res.writeHead(404,{'Content-Type': 'text/html'});
                res.end(data);
            }
        })
    }
})

server.listen(PORT, ()=>{//inicializando el servidor
    console.log(`servidor escuchando en http://localhost:${PORT}`)
});