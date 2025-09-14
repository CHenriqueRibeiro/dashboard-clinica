export const mockData = {
  kpis: {
    mensagensEnviadas: 120,
    confirmados: 85,
    cancelados: 15,
    totalProcedimentos: 25
  },
  
  confirmacoesAgendamento: [
    {
      id: 1,
      nomePaciente: "João da Silva",
      procedimento: "Consulta",
      data: "10/09",
      hora: "14h",
      status: "Confirmado"
    },
    {
      id: 2,
      nomePaciente: "Maria Oliveira",
      procedimento: "Ressonância",
      data: "10/09",
      hora: "14h",
      status: "Confirmado"
    },
    {
      id: 3,
      nomePaciente: "Pedro Santos",
      procedimento: "Exame de Sangue",
      data: "10/09",
      hora: "14h",
      status: "Cancelado"
    },
    {
      id: 4,
      nomePaciente: "Ana Souza",
      procedimento: "Consulta",
      data: "10/30",
      hora: "14h",
      status: "Cancelado"
    },
    {
      id: 5,
      nomePaciente: "Carlos Pereira",
      procedimento: "Consulta",
      data: "10/30",
      hora: "16:13",
      status: "Pendente"
    },
    {
      id: 6,
      nomePaciente: "Fernanda Costa",
      procedimento: "Ultrassom",
      data: "11/01",
      hora: "09h",
      status: "Confirmado"
    },
    {
      id: 7,
      nomePaciente: "Roberto Alves",
      procedimento: "Consulta",
      data: "11/01",
      hora: "10h",
      status: "Pendente"
    },
    {
      id: 8,
      nomePaciente: "Lucia Mendes",
      procedimento: "Ressonância",
      data: "11/02",
      hora: "15h",
      status: "Confirmado"
    },
    {
      id: 9,
      nomePaciente: "Paulo Santos",
      procedimento: "Exame de Sangue",
      data: "11/02",
      hora: "08h",
      status: "Cancelado"
    },
    {
      id: 10,
      nomePaciente: "Carla Lima",
      procedimento: "Consulta",
      data: "11/03",
      hora: "11h",
      status: "Confirmado"
    },
    {
      id: 11,
      nomePaciente: "Marcos Oliveira",
      procedimento: "Ultrassom",
      data: "11/03",
      hora: "16h",
      status: "Pendente"
    },
    {
      id: 12,
      nomePaciente: "Patricia Silva",
      procedimento: "Ressonância",
      data: "11/04",
      hora: "14h",
      status: "Confirmado"
    }
  ],
  
  confirmacoes: [
    {
      id: 1,
      nomePaciente: "João da Silva",
      status: "Confirmado",
      dataConfirmacao: ""
    },
    {
      id: 2,
      nomePaciente: "Maria Oliveira",
      status: "Confirmado",
      dataConfirmacao: "09/05"
    },
    {
      id: 3,
      nomePaciente: "Pedro Santos",
      status: "Confirmado",
      dataConfirmacao: "03/03"
    },
    {
      id: 4,
      nomePaciente: "Ana Souza",
      status: "Confirmado",
      dataConfirmacao: "05/09 14:30"
    },
    {
      id: 5,
      nomePaciente: "Carlos Pereira",
      status: "Confirmado",
      dataConfirmacao: "06/09 16:15"
    },
    {
      id: 6,
      nomePaciente: "Fernanda Costa",
      status: "Confirmado",
      dataConfirmacao: "07/09 09:00"
    },
    {
      id: 7,
      nomePaciente: "Roberto Alves",
      status: "Confirmado",
      dataConfirmacao: "08/09 10:30"
    },
    {
      id: 8,
      nomePaciente: "Lucia Mendes",
      status: "Confirmado",
      dataConfirmacao: "09/09 15:45"
    },
    {
      id: 9,
      nomePaciente: "Paulo Santos",
      status: "Confirmado",
      dataConfirmacao: "10/09 08:15"
    },
    {
      id: 10,
      nomePaciente: "Carla Lima",
      status: "Confirmado",
      dataConfirmacao: "11/09 11:20"
    }
  ],
  
  dadosGraficoPizza: [
    { name: 'Pendentes', value: 65, color: '#4caf50' },
    { name: 'Confirmados', value: 20, color: '#2196f3' },
    { name: 'Cancelado', value: 15, color: '#f44336' }
  ],
  
  dadosGraficoBarras: [
    { procedimento: 'Consulta', quantidade: 45 },
    { procedimento: 'Ressonância', quantidade: 25 },
    { procedimento: 'Raio-X Exames de Sangue', quantidade: 15 }
  ]
};


export const fetchDashboardData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData);
    }, 1000);
  });
};
