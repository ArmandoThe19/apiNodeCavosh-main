function GenerarCodigoVerificación () {
    const min = 4;
    const max = 4;
    const codigo = Math.floor(Math.random() * (max - min + 1)) + min;

    return String(codigo);
}

const codigo = GenerarCodigoVerificación();
console.log(`Su Código de verificación es: ${codigo}`)
