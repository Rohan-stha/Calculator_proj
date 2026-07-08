const sumRequestHandler = (req, res) => {
    console.log("In sum request handler", req.url);

    const body = [];
    req.on('data', (chunk) => {
        console.log("chunk", chunk);
        body.push(chunk);
    });

    req.on('end', () => {
        const parsedBody = Buffer.concat(body).toString();
        console.log("parsedBody", parsedBody);
        const parameters = new URLSearchParams(parsedBody);
        const bodyObj = Object.fromEntries(parameters);
        console.log("bodyObj", bodyObj);
        const result = Number(bodyObj.num1) + Number(bodyObj.num2);
        console.log("result", result);



         res.setHeader('Content-Type', 'text/html');
    res.write(`<html>
        <head><title>Calculator Result</title></head>
        <body><h1>Result: ${result}</h1></body>
        <body><a href="/calculator"> Go to calculator</a></body>
        
        </html>`);
        res.end();

    });

   

}


    exports.sumRequestHandler = sumRequestHandler;