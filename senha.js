function gerarSenha(tamanho = 12, incluirCaracteres = true, incluirNumeros = true, incluirMaiusculas = true) {
    const caracteres = 'abcdefghijklmnopqrstuvwxyz';
    if (incluirCaracteres) {
      caracteres += '!@#$%^&*()_+';
    }
    if (incluirNumeros) {
      caracteres += '0123456789';
    }
    if (incluirMaiusculas) {
      caracteres += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    }
    let senha = '';
    for (let i = 0; i < tamanho; i++) {
      senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return senha;
  }
  
  function main() {
    console.log('Gerador de Senha');
    const tamanho = parseInt(prompt('Digite o tamanho da senha (padrão: 12): ') || 12);
    const incluirCaracteres = confirm('Incluir caracteres especiais?');
    const incluirNumeros = confirm('Incluir números?');
    const incluirMaiusculas = confirm('Incluir letras maiúsculas?');
    const senha = gerarSenha(tamanho, incluirCaracteres, incluirNumeros, incluirMaiusculas);
    console.log('Senha gerada:', senha);
  }
  
  main();