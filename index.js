// importar el modulo 'http' para crear el servidor web
const http = require('http');
const fs = require('fs'); //fs para trabajar con mis archivos
const path = require('path'); //para servir los archivos
//puerto del servidor
const PORT = 3000;
//servidor
const server = http.createServer((req, res)=>{
    console.log(`nueva peticion ${req.method} ${req.url}`);

    //ruta principal
    if(req.url === '/' && req.method === 'GET'){
        const rutaArchivo = path.join(__dirname, 'views', 'index.html')
        //leemos el archivo html
        fs.readFile(rutaArchivo, (err, data)=>{
            if(err){
                res.writeHead(500,{'content-type': 'text/plain'});
                return res.end('error interno del servidor')
            }
            res.writeHead(200, {'Content-Type': 'text/html'})//establecemos el tipo de contenido que enviamos
            res.end(data); //enviamos la ruta como respuesta
        })

        //ruta json '/api'
    }else if(req.url === '/api' && req.method === 'GET'){
        const rutaJson = path.join(__dirname, 'data', 'mensaje.json');

        fs.readFile(rutaJson, (err, data)=>{
            if(err){
                res.writeHead(500,{'content-type': 'text/plain'});
                return res.end('error al cargar el json')
            }
            res.writeHead(200, {'Content-Type': 'text/html'})
            res.end(data); //enviamos el json al cliente
        })
    }else {
        const rutaError = path.join(__dirname, 'views', 'error.html');

        fs.readFile(rutaError, (err, data)=>{
            if(err){
                res.writeHead(404,{'content-type': 'text/html'});
                return res.end(data)
            }
        });
    }
});

server.listen(PORT, ()=>{
    console.log(`el servidor esta ecuchando en http://localhost:${PORT}`);
})
