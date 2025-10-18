// Mock data para o dashboard

export const storeMock = {
  name: "Moda Urbana by Luana",
  email: "luana@modaurbana.com",
  bio: "Roupas estilosas para o dia a dia",
  logo: "https://images.unsplash.com/photo-1558769132-cb1aea1f9eb9?w=100&h=100&fit=crop",
  primaryColor: "#8B5CF6",
  url: "modaurbana",
  mercadoPagoConnected: false,
};

export const metricsMock = {
  monthSales: 12430.00,
  orders: 48,
  averageTicket: 259.00,
};

export const weeklyChartMock = [
  { day: "Seg", value: 1200 },
  { day: "Ter", value: 1800 },
  { day: "Qua", value: 2100 },
  { day: "Qui", value: 1500 },
  { day: "Sex", value: 2800 },
  { day: "Sáb", value: 1900 },
  { day: "Dom", value: 1100 },
];

export const productsMock = [
  {
    id: "1",
    name: "Vestido Midi Floral",
    price: 149.90,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
    sizes: ["P", "M", "G"],
    active: true,
    paymentMethods: ["Pix", "Cartão"],
  },
  {
    id: "2",
    name: "Calça Jeans Wide Leg",
    price: 189.90,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop",
    sizes: ["36", "38", "40", "42"],
    active: true,
    paymentMethods: ["Pix", "Cartão", "Boleto"],
  },
  {
    id: "3",
    name: "Blusa Cropped Branca",
    price: 79.90,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop",
    sizes: ["P", "M", "G", "GG"],
    active: true,
    paymentMethods: ["Pix", "Cartão"],
  },
  {
    id: "4",
    name: "Conjunto Moletom",
    price: 199.90,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
    sizes: ["P", "M", "G"],
    active: false,
    paymentMethods: ["Pix"],
  },
];

export const ordersMock = [
  {
    id: "0001",
    customer: "Maria Souza",
    value: 199.90,
    status: "Pago",
    date: "16/10",
    items: [
      { name: "Vestido Midi Floral", size: "M", quantity: 1, price: 149.90 },
      { name: "Blusa Cropped Branca", size: "P", quantity: 1, price: 79.90 },
    ],
    address: "Rua das Flores, 123 - São Paulo, SP",
  },
  {
    id: "0002",
    customer: "João Alves",
    value: 189.90,
    status: "Enviado",
    date: "15/10",
    items: [
      { name: "Calça Jeans Wide Leg", size: "40", quantity: 1, price: 189.90 },
    ],
    address: "Av. Paulista, 1000 - São Paulo, SP",
  },
  {
    id: "0003",
    customer: "Luana Torres",
    value: 79.90,
    status: "Entregue",
    date: "14/10",
    items: [
      { name: "Blusa Cropped Branca", size: "G", quantity: 1, price: 79.90 },
    ],
    address: "Rua Augusta, 456 - São Paulo, SP",
  },
  {
    id: "0004",
    customer: "Carlos Mendes",
    value: 149.90,
    status: "Pago",
    date: "13/10",
    items: [
      { name: "Vestido Midi Floral", size: "G", quantity: 1, price: 149.90 },
    ],
    address: "Rua Oscar Freire, 789 - São Paulo, SP",
  },
];

export const recentOrdersMock = [
  {
    customer: "Maria F.",
    value: 89.90,
    status: "Pago",
    date: "16/10",
  },
  {
    customer: "João S.",
    value: 149.90,
    status: "Enviado",
    date: "15/10",
  },
  {
    customer: "Luana T.",
    value: 199.90,
    status: "Entregue",
    date: "14/10",
  },
];
