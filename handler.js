
 const  {sumRequestHandler} = require('./sum');
const requestHandler = (req, res) => {
    console.log(req.url, req.method);

    if (req.url === '/'){
   res.setHeader('Content-Type', 'text/html');
   res.write(`<html>`);
   res.write(`<head><title>Home</title></head>`);
   res.write(`<body><h1>Welcome to Home page</h1></body>`);
   res.write(`<body><a href="/calculator"> Go to calculator</a></body>`);
   res.write(`</html>`);
   return res.end();
}else if(req.url.toLowerCase() === "/calculator"){

    res.setHeader('Content-Type', 'text/html');
    res.write(`<head><title>Calculator</title></head>`);
    res.write(`<body><h1> welcome to calculator</h1></body>`);
    res.write(`<form action="/calculator-result" method="POST">`);
    res.write(`<input type="number" name="num1" placeholder="Enter first number"><br><br>`);
    res.write(`<input type="number" name="num2" placeholder="Enter second number"><br><br>`);
    res.write(`<button type="submit" value="sum">Calculate</button>`);
    res.write('</form>');
    res.write('</html>');
    return res.end();
}
else if(req.url.toLowerCase() === "/calculator-result" && req.method === "POST"){
    return sumRequestHandler(req, res);
}




res.setHeader('Content-Type', 'text/html');
res.write('<html>');
res.write('<head><title>Calculator NOT FOUND</title></head>');
res.write('<body><h1>404 error page did not exist</h1></body>');
res.write('<body><a href="/"> Go to home</a></body>');
res.write('</html>');
res.end();
}



exports.requestHandler= requestHandler;