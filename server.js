const http = require("http");
const url = require("url");
const fs = require("fs");

const porta = 3000;

const server = http.createServer((req,res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const query = parsedUrl.query;

    let campiErrati = [];

    if(path == "/"){
        fs.readFile("index.html", "utf8", (err,data) => {
            if(err){
                res.writeHead(500, {"Content-Type":"text/plain"});
                res.end("Errore nel caricamento");
                return;   
            }
            res.writeHead(200, {"Content-Type":"text/html"});
            res.end(data);   
        });
    }

    else if(path == "/style.css"){
        fs.readFile("style.css", "utf8", (err,data) => {
            if(err){
                res.writeHead(500, {"Content-Type":"text/plain"});
                res.end("Errore nel caricamento");
                return;   
            }
            res.writeHead(200, {"Content-Type":"text/css"});
            res.end(data);
        }); 
    }

    else if(path == "/dati" && req.method == "GET"){
        let {nome, cognome, eta, sesso, statocivile, hobby} = query;

        if(!/[A-Za-z]+$/.test(nome)){
            campiErrati.push("Nome");
            nome = "";
        }
        if(!/[A-Za-z]+$/.test(cognome)){
            campiErrati.push("Cognome");
            cognome = "";
        }
        if(eta < 0 || eta > 120 || isNaN(eta)){
            campiErrati.push("Età");
            eta = "";
        }

        if(campiErrati.length == 0){
            fs.readFile("risultato.html", "utf8", (err, data) => {
                if(err){
                    res.writeHead(500, {"Content-Type":"text/plain"});
                    res.end("Errore nel caricamento");
                    return;
                }
                res.writeHead(200, {"Content-Type":"text/html"});
                res.end(data);
            });
        }
        else{
            fs.readFile("index.html", "utf8", (err, data) => {
                if(err){
                    res.writeHead(500, {"Content-Type":"text/plain"});
                    res.end("Errore nel caricamento");
                    return;
                }

                data = data.replace('id="nome"', `id="nome" value="${nome}"`);
                data = data.replace('id="cognome"', `id="cognome" value="${cognome}"`);
                data = data.replace('id="eta"', `id="eta" value="${eta}"`);

                res.writeHead(200, {"Content-Type":"text/html"});
                res.end(data);
            });
        }
    } 

    else{
        res.writeHead(404, {"Content-Type":"text/plain"});
        res.end("Pagina non trovata");
    }
});

server.listen(porta, () => console.log("Server attivo su http://127.0.0.1:3000"));
