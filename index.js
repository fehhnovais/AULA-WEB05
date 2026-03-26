

const fs = require('fs');
const chalk = require('chalk');

// Nome da pasta e do arquivo
const pasta = './storage';
const arquivo = './storage/aula05.txt';

// Texto que vai dentro do arquivo
const texto = `Aula 05 - Manipulação de arquivos com Node.js.

Arquivo criado com sucesso durante a atividade final.`;

// Função principal
async function main() {

  console.log(chalk.blue('Iniciando...'));

  // Criar pasta se não existir
  if (!fs.existsSync(pasta)) {
    fs.mkdirSync(pasta);
    console.log(chalk.yellow('Pasta criada'));
  }

  // Criar arquivo
  await fs.promises.writeFile(arquivo, texto);
  console.log(chalk.green('Arquivo criado'));

  // Ler arquivo
  const conteudo = await fs.promises.readFile(arquivo, 'utf-8');

  console.log(chalk.cyan('\nConteúdo do arquivo:'));
  console.log(conteudo);

  console.log(chalk.green('\nFinalizado!'));
}

// Executar
main();