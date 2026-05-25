const Tesseract = require('tesseract.js');

Tesseract.recognize(
    'teste.png',
    'eng'
).then(({ data: { text } }) => {
    console.log('Texto encontrado:');
    console.log(text);
}).catch(console.error);