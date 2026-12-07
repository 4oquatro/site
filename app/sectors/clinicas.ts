import { suggestions } from '@/kevin/demo'
import type { Sector } from '.'

const sector: Sector = {
  name: 'clínicas',
  title: 'Cibersegurança para clínicas e consultórios — 4o4',
  description: 'Prontuários e exames são dados sensíveis pela LGPD. Comece pelo Raio-X da 4o4, sem custo.',
  card: { file: 'og-clinicas.png', alt: '4o4. Segurança para a clínica que guarda dados de saúde de cada paciente. Cibersegurança para clínicas e consultórios.' },
  headline: 'Segurança para a clínica que guarda dados de saúde de cada paciente.',
  lead: 'Prontuários e exames são dados que a LGPD trata como sensíveis. Comece pelo Raio-X.',
  pains: [
    'Agenda fora do ar',
    'WhatsApp da recepção clonado',
    'Prontuário aberto em computador compartilhado',
    'Senha do sistema colada no monitor',
    'Exame enviado para o paciente errado',
    'Paciente perguntando o que a clínica faz com os dados',
  ],
  stakesTitle: 'Uma senha vazada se troca. Um prontuário, não.',
  stakes: [
    { title: 'Prontuários e exames', detail: 'A LGPD chama de dado sensível e pede mais cuidado com ele do que com um cadastro comum.' },
    { title: 'A agenda', detail: 'Sem ela a recepção não sabe quem vem, e o dia de atendimento para.' },
    { title: 'Convênios e cobrança', detail: 'Guias, dados de pagamento e acessos aos portais das operadoras.' },
  ],
  scams: [
    { title: 'O WhatsApp da recepção', detail: 'É por onde a clínica fala com os pacientes. Clonado, vira um canal para pedir Pix em nome dela.' },
    { title: 'O usuário de todo mundo', detail: 'Recepção, enfermagem e médicos entram no sistema com o mesmo usuário. Ninguém sabe quem abriu o quê.' },
    { title: 'O e-mail do laboratório', detail: 'Uma mensagem com nome de laboratório ou de convênio traz um anexo que não é um resultado.' },
    { title: 'O backup que não volta', detail: 'A cópia existe, mas nunca foi testada. No dia em que precisa, não restaura.' },
  ],
  focus: ['Quem entra no prontuário, e com qual usuário.', 'Se a cópia da agenda e dos prontuários restaura de verdade.', 'Como a recepção confere um pedido antes de atender.'],
  questions: [
    suggestions[0],
    {
      question: 'Alguma senha da clínica vazou?',
      answer: {
        kind: 'verdict',
        tone: 'warning',
        word: 'Atenção',
        sentence: 'Senhas de duas contas da clínica apareceram em vazamentos.',
        why: 'Vieram de outros sites onde o mesmo e-mail foi usado. Troque as duas e ligue o acesso em dois passos.',
        rows: [
          { meta: 'há 3 meses', title: 'recepcao@suaclinica.com.br', tone: 'warning', word: 'Trocar' },
          { meta: 'há 1 ano', title: 'financeiro@suaclinica.com.br', tone: 'warning', word: 'Trocar' },
        ],
      },
    },
    {
      question: 'Este e-mail do laboratório é verdadeiro?',
      answer: {
        kind: 'verdict',
        tone: 'danger',
        word: 'Golpe',
        sentence: 'Este e-mail não veio do laboratório.',
        why: 'O anexo não é um resultado: é um programa. Não abra, e avise quem mais recebeu.',
        rows: [
          { meta: '01', title: 'O anexo se chama resultado, mas é um executável.', tone: 'danger', word: 'Perigo' },
          { meta: '02', title: 'O endereço do remetente não é o do laboratório.', tone: 'warning', word: 'Atenção' },
        ],
        resolve: true,
      },
    },
  ],
  doubts: [
    { say: '"Meu sistema de prontuário já cuida da LGPD."', answer: 'Ele cuida da parte dele. A lei olha para a clínica inteira: quem acessa, por onde os exames são enviados, o que fica no WhatsApp e no e-mail.' },
    { say: '"Somos só um consultório."', answer: 'O dado é o mesmo, e a lei também. O que fica menor é o trabalho: há menos gente e menos máquinas para olhar.' },
    { say: '"Isso resolve a LGPD?"', answer: 'Não sozinho. A 4o4 cuida da segurança, que é uma das coisas que a lei pede. Termos, contratos e o restante da parte jurídica são com o seu advogado.' },
  ],
  stopCost: { title: 'Quanto deixa de entrar com a clínica parada?', unit: 'Atendimentos por dia', units: 40, value: 180 },
  cases: [],
}
export default sector
