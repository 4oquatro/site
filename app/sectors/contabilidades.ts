import { suggestions } from '@/kevin/demo'
import type { Sector } from '.'

const sector: Sector = {
  name: 'contabilidades',
  title: 'Cibersegurança para contabilidades — 4o4',
  description: 'Um escritório contábil guarda certificados, folha e acessos de dezenas de empresas. Comece pelo Raio-X da 4o4, sem custo.',
  card: { file: 'og-contabilidades.png', alt: '4o4. Segurança para a contabilidade que guarda os dados de dezenas de empresas. Cibersegurança para escritórios de contabilidade.' },
  headline: 'Segurança para a contabilidade que guarda os dados de dezenas de empresas.',
  lead: 'Um escritório contábil tem certificado digital, folha e acesso a portais de muitos clientes ao mesmo tempo. Comece pelo Raio-X.',
  pains: [
    'Guia falsa em nome do escritório',
    'E-mail falso de cliente',
    'Certificado digital copiado em várias máquinas',
    'Senha de portal numa planilha',
    'Ex-funcionário ainda com acesso',
    'Cliente perguntando como os dados dele são guardados',
  ],
  stakesTitle: 'Quem entra numa contabilidade pode chegar a todos os clientes dela.',
  stakes: [
    { title: 'Certificados e procurações', detail: 'Com eles se assina e se envia declaração em nome do cliente. Costumam ficar instalados em várias máquinas e copiados em pastas.' },
    { title: 'Folha de pagamento', detail: 'Nome, CPF, salário e conta bancária de cada funcionário de cada cliente.' },
    { title: 'Acessos a portais', detail: 'Senhas de portais do governo, da prefeitura e do banco, muitas vezes numa planilha que o escritório inteiro abre.' },
  ],
  scams: [
    { title: 'A guia que não é guia', detail: 'Alguém se passa pelo escritório e manda ao cliente uma guia ou um boleto com outra conta. O cliente paga porque confia em vocês.' },
    { title: 'O cliente que não é o cliente', detail: 'Um e-mail no nome de um cliente pede a troca de dados bancários ou o envio de documentos.' },
    { title: 'A semana do fechamento', detail: 'Com todo mundo correndo, um anexo com nome de documento fiscal é aberto sem ninguém conferir de onde veio.' },
    { title: 'A senha que saiu junto', detail: 'Quem deixou o escritório continua entrando no sistema, no e-mail ou num portal.' },
  ],
  focus: ['Onde ficam os certificados e quem usa cada um.', 'Como um pagamento é conferido antes de sair.', 'Quem ainda tem acesso e não devia.'],
  questions: [
    suggestions[0],
    {
      question: 'Este e-mail é mesmo do meu cliente?',
      answer: {
        kind: 'verdict',
        tone: 'danger',
        word: 'Golpe',
        sentence: 'Este e-mail não veio do seu cliente.',
        why: 'O nome é o do cliente, mas o endereço é de outro domínio, registrado há poucos dias. Não troque dados bancários antes de confirmar por telefone.',
        rows: [
          { meta: '01', title: 'O domínio do remetente tem uma letra trocada.', tone: 'danger', word: 'Perigo' },
          { meta: '02', title: 'Pede a troca da conta com urgência.', tone: 'warning', word: 'Atenção' },
        ],
        resolve: true,
      },
    },
    suggestions[1],
  ],
  doubts: [
    { say: '"Meu sistema contábil já é em nuvem."', answer: 'O sistema pode estar bem cuidado. O que costuma ficar aberto é o que está em volta dele: o e-mail, as senhas dos portais e os certificados nas máquinas.' },
    { say: '"Somos um escritório pequeno."', answer: 'O interesse não é no escritório, é nos clientes dele. Uma contabilidade de dez pessoas guarda dados de dezenas de empresas.' },
    { say: '"Isso serve para mostrar aos meus clientes?"', answer: 'Ao fim do Programa, o escritório recebe o Selo 4o4, com uma página pública que o cliente pode conferir. Ele diz que o escritório concluiu o Programa, não que é à prova de ataque.' },
  ],
  cases: [],
}
export default sector
