// ============= DATOS INICIALES - LA FOGATA SIGR =============
const defaultMenuData = [
    { id: 1, name: "Patacones con Hogao", description: "Patacones fritos con hogao casero y queso costeño", price: 18000, category: "entradas", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", available: true, tiempo: 10 },
    { id: 2, name: "Arepa de Chócolo", description: "Arepa de maíz tierno con queso derretido y mantequilla", price: 12000, category: "entradas", image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop", available: true, tiempo: 8 },
    { id: 3, name: "Chicharrón Crocante", description: "Chicharrón de cerdo crocante con ají y limón", price: 22000, category: "entradas", image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&h=300&fit=crop", available: true, tiempo: 15 },
    { id: 4, name: "Bandeja Paisa", description: "Frijoles, arroz, carne molida, chicharrón, huevo, aguacate y maduro", price: 38000, category: "platos-fuertes", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop", available: true, tiempo: 25 },
    { id: 5, name: "Cazuela de Mariscos", description: "Mezcla de mariscos frescos en salsa de coco y especias", price: 45000, category: "platos-fuertes", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", available: true, tiempo: 30 },
    { id: 6, name: "Pollo a la Brasa", description: "Pollo entero asado con hierbas, acompañado de papas y ensalada", price: 34000, category: "platos-fuertes", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop", available: true, tiempo: 35 },
    { id: 7, name: "Churrasco Vallenato", description: "Churrasco de res con chimichurri, papas al vapor y tostones", price: 52000, category: "platos-fuertes", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop", available: true, tiempo: 28 },
    { id: 8, name: "Mote de Queso", description: "Sopa vallenata de ñame con queso costeño y hogao", price: 28000, category: "platos-fuertes", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop", available: true, tiempo: 20 },
    { id: 9, name: "Limonada de Coco", description: "Limonada natural batida con leche de coco y hielo", price: 9000, category: "bebidas", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop", available: true, tiempo: 5 },
    { id: 10, name: "Jugo de Corozo", description: "Jugo natural de corozo frío sin azúcar añadida", price: 8000, category: "bebidas", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop", available: true, tiempo: 5 },
    { id: 11, name: "Agua de Panela con Limón", description: "Bebida tradicional colombiana fría o caliente", price: 6000, category: "bebidas", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop", available: true, tiempo: 3 },
    { id: 12, name: "Arroz con Leche", description: "Postre tradicional colombiano con canela y ralladura de limón", price: 10000, category: "postres", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop", available: true, tiempo: 10 },
    { id: 13, name: "Dulce de Icaco", description: "Icacos en almíbar con queso costeño", price: 12000, category: "postres", image: "https://images.unsplash.com/photo-1564355808539-22fda35fff7e?w=400&h=300&fit=crop", available: true, tiempo: 5 },
    { id: 14, name: "Torta de Nata", description: "Torta esponjosa de nata con salsa de mora fresca", price: 14000, category: "postres", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop", available: true, tiempo: 8 },
    { id: 15, name: "Natilla con Buñuelo", description: "Natilla de maíz con buñuelo esponjoso, postre navideño", price: 11000, category: "postres", image: "https://images.unsplash.com/photo-1624371414361-e670d8cfe81a?w=400&h=300&fit=crop", available: true, tiempo: 7 },
    { id: 16, name: "Sancocho Trifásico", description: "Sancocho de tres carnes: pollo, res y cerdo con yuca y ñame", price: 36000, category: "platos-fuertes", image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop", available: true, tiempo: 40 }
];

const defaultUsuarios = [
    { id: 1, nombre: "Carlos", apellido: "Carrascal", email: "carlos@lafogata.com", telefono: "3005551234", rol: "admin" },
    { id: 2, nombre: "Luisa", apellido: "Díaz", email: "luisa@lafogata.com", telefono: "3015552345", rol: "mesero" },
    { id: 3, nombre: "Andrés", apellido: "Martínez", email: "andres@lafogata.com", telefono: "3025553456", rol: "cocinero" },
    { id: 4, nombre: "Paola", apellido: "Rodríguez", email: "paola@lafogata.com", telefono: "3035554567", rol: "cajero" },
    { id: 5, nombre: "Juan", apellido: "Hernández", email: "juan@lafogata.com", telefono: "3045555678", rol: "mesero" }
];

const defaultClientes = [
    { id: 1, nombre: "Adriana", apellido: "Pérez", email: "adriana.perez@email.com", telefono: "3001111111", direccion: "Cra 5 # 12-30, Los Robles", ciudad: "Valledupar", estado: "activo", totalPedidos: 15, gastoTotal: 520000 },
    { id: 2, nombre: "Sebastián", apellido: "Gómez", email: "sebastian.gomez@email.com", telefono: "3012222222", direccion: "Calle 16 # 6-45, Centro", ciudad: "Valledupar", estado: "activo", totalPedidos: 22, gastoTotal: 840000 },
    { id: 3, nombre: "Valentina", apellido: "Torres", email: "valentina.torres@email.com", telefono: "3023333333", direccion: "Av. Simón Bolívar # 10-20", ciudad: "Valledupar", estado: "activo", totalPedidos: 8, gastoTotal: 290000 },
    { id: 4, nombre: "Jorge", apellido: "Martínez", email: "jorge.m@email.com", telefono: "3034444444", direccion: "Cra 7 # 15-55, El Prado", ciudad: "Valledupar", estado: "activo", totalPedidos: 31, gastoTotal: 1150000 },
    { id: 5, nombre: "Camila", apellido: "Sánchez", email: "camila.s@email.com", telefono: "3045555555", direccion: "Calle 19 # 8-22, La Garita", ciudad: "Valledupar", estado: "inactivo", totalPedidos: 5, gastoTotal: 175000 },
    { id: 6, nombre: "Rafael", apellido: "López", email: "rafael.l@email.com", telefono: "3056666666", direccion: "Cra 9 # 18-30, Novalito", ciudad: "Valledupar", estado: "activo", totalPedidos: 18, gastoTotal: 680000 },
    { id: 7, nombre: "Isabel", apellido: "Rivera", email: "isabel.r@email.com", telefono: "3067777777", direccion: "Calle 22 # 12-40, La Nevada", ciudad: "Valledupar", estado: "activo", totalPedidos: 12, gastoTotal: 436000 },
    { id: 8, nombre: "Diego", apellido: "Flores", email: "diego.f@email.com", telefono: "3078888888", direccion: "Cra 12 # 25-15, El Tulián", ciudad: "Valledupar", estado: "activo", totalPedidos: 27, gastoTotal: 1020000 },
    { id: 9, nombre: "Natalia", apellido: "Mendoza", email: "natalia.m@email.com", telefono: "3089999999", direccion: "Calle 44 # 5-10, Villa Taxi", ciudad: "Valledupar", estado: "inactivo", totalPedidos: 3, gastoTotal: 95000 },
    { id: 10, nombre: "Miguel", apellido: "Cruz", email: "miguel.c@email.com", telefono: "3001112222", direccion: "Cra 14 # 10-50, La Esperanza", ciudad: "Valledupar", estado: "activo", totalPedidos: 19, gastoTotal: 730000 },
    { id: 11, nombre: "Daniela", apellido: "Morales", email: "daniela.m@email.com", telefono: "3012223333", direccion: "Calle 8 # 3-22, San Martín", ciudad: "Barranquilla", estado: "activo", totalPedidos: 14, gastoTotal: 520000 },
    { id: 12, nombre: "Andrés", apellido: "Reyes", email: "andres.r@email.com", telefono: "3023334444", direccion: "Cra 43 # 70-15, El Poblado", ciudad: "Medellín", estado: "activo", totalPedidos: 25, gastoTotal: 960000 },
    { id: 13, nombre: "Marcela", apellido: "Guerrero", email: "marcela.g@email.com", telefono: "3034445555", direccion: "Calle 93 # 15-40, Chicó", ciudad: "Bogotá", estado: "activo", totalPedidos: 9, gastoTotal: 345000 },
    { id: 14, nombre: "Felipe", apellido: "Navarro", email: "felipe.n@email.com", telefono: "3045556666", direccion: "Cra 3 # 6-20, San Diego", ciudad: "Cartagena", estado: "inactivo", totalPedidos: 6, gastoTotal: 198000 },
    { id: 15, nombre: "Lorena", apellido: "Ortiz", email: "lorena.o@email.com", telefono: "3056667777", direccion: "Calle 5 # 3-10, El Carmen", ciudad: "Valledupar", estado: "activo", totalPedidos: 16, gastoTotal: 614000 },
    { id: 16, nombre: "Pablo", apellido: "Vega", email: "pablo.v@email.com", telefono: "3067778888", direccion: "Cra 8 # 12-30, Los Almendros", ciudad: "Valledupar", estado: "activo", totalPedidos: 20, gastoTotal: 760000 },
    { id: 17, nombre: "Luisa", apellido: "Ramos", email: "luisa.r@email.com", telefono: "3078889999", direccion: "Calle 11 # 7-55, Simón Bolívar", ciudad: "Valledupar", estado: "activo", totalPedidos: 11, gastoTotal: 415000 },
    { id: 18, nombre: "Hernando", apellido: "Jiménez", email: "hernando.j@email.com", telefono: "3089990000", direccion: "Cra 15 # 20-40, Sicarare", ciudad: "Valledupar", estado: "activo", totalPedidos: 23, gastoTotal: 890000 },
    { id: 19, nombre: "Sara", apellido: "Herrera", email: "sara.h@email.com", telefono: "3001113333", direccion: "Calle 16 A # 9-12", ciudad: "Valledupar", estado: "inactivo", totalPedidos: 4, gastoTotal: 128000 },
    { id: 20, nombre: "Gustavo", apellido: "Campos", email: "gustavo.c@email.com", telefono: "3012224444", direccion: "Cra 19 # 15-22, La Granja", ciudad: "Valledupar", estado: "activo", totalPedidos: 28, gastoTotal: 1080000 },
    { id: 21, nombre: "Patricia", apellido: "Luna", email: "patricia.l@email.com", telefono: "3023335555", direccion: "Calle 7 # 4-30", ciudad: "Valledupar", estado: "activo", totalPedidos: 13, gastoTotal: 498000 },
    { id: 22, nombre: "Roberto", apellido: "Silva", email: "roberto.s@email.com", telefono: "3034446666", direccion: "Cra 6 # 10-18, Centro", ciudad: "Valledupar", estado: "activo", totalPedidos: 17, gastoTotal: 648000 },
    { id: 23, nombre: "Mónica", apellido: "Aguilar", email: "monica.a@email.com", telefono: "3045557777", direccion: "Calle 20 # 14-30, San Jorge", ciudad: "Valledupar", estado: "activo", totalPedidos: 10, gastoTotal: 380000 },
    { id: 24, nombre: "Catalina", apellido: "Rojas", email: "catalina.r@email.com", telefono: "3056668888", direccion: "Cra 25 # 8-40, El Carmen", ciudad: "Valledupar", estado: "inactivo", totalPedidos: 7, gastoTotal: 224000 },
    { id: 25, nombre: "Emilio", apellido: "Medina", email: "emilio.m@email.com", telefono: "3067779999", direccion: "Calle 30 # 18-55, Los Mayales", ciudad: "Valledupar", estado: "activo", totalPedidos: 21, gastoTotal: 798000 }
];

// DATOS DE PEDIDOS
const defaultPedidos = [
    { id: 1001, cliente: "Adriana Pérez", tipo: "mesa", mesa: "3", items: [{ id: 4, name: "Bandeja Paisa", price: 38000, quantity: 2 }, { id: 9, name: "Limonada de Coco", price: 9000, quantity: 2 }], total: 94000, estado: "completado", fecha: getDateOffset(0) },
    { id: 1002, cliente: "Sebastián Gómez", tipo: "domicilio", mesa: null, items: [{ id: 5, name: "Cazuela de Mariscos", price: 45000, quantity: 1 }, { id: 12, name: "Arroz con Leche", price: 10000, quantity: 1 }], total: 55000, estado: "completado", fecha: getDateOffset(0) },
    { id: 1003, cliente: "Jorge Martínez", tipo: "mesa", mesa: "1", items: [{ id: 7, name: "Churrasco Vallenato", price: 52000, quantity: 2 }, { id: 11, name: "Agua de Panela", price: 6000, quantity: 2 }], total: 116000, estado: "pendiente", fecha: getDateOffset(0) },
    { id: 1004, cliente: "Rafael López", tipo: "mesa", mesa: "2", items: [{ id: 6, name: "Pollo a la Brasa", price: 34000, quantity: 3 }], total: 102000, estado: "completado", fecha: getDateOffset(0) },
    { id: 1005, cliente: "Isabel Rivera", tipo: "domicilio", mesa: null, items: [{ id: 8, name: "Mote de Queso", price: 28000, quantity: 1 }, { id: 1, name: "Patacones con Hogao", price: 18000, quantity: 1 }], total: 46000, estado: "pendiente", fecha: getDateOffset(0) },
    { id: 1006, cliente: "Diego Flores", tipo: "mesa", mesa: "4", items: [{ id: 16, name: "Sancocho Trifásico", price: 36000, quantity: 2 }, { id: 10, name: "Jugo de Corozo", price: 8000, quantity: 2 }], total: 88000, estado: "completado", fecha: getDateOffset(-1) },
    { id: 1007, cliente: "Miguel Cruz", tipo: "mesa", mesa: "5", items: [{ id: 4, name: "Bandeja Paisa", price: 38000, quantity: 4 }], total: 152000, estado: "completado", fecha: getDateOffset(-1) },
    { id: 1008, cliente: "Lorena Ortiz", tipo: "domicilio", mesa: null, items: [{ id: 3, name: "Chicharrón Crocante", price: 22000, quantity: 2 }, { id: 13, name: "Dulce de Icaco", price: 12000, quantity: 1 }], total: 56000, estado: "completado", fecha: getDateOffset(-1) },
    { id: 1009, cliente: "Pablo Vega", tipo: "mesa", mesa: "2", items: [{ id: 5, name: "Cazuela de Mariscos", price: 45000, quantity: 2 }, { id: 9, name: "Limonada de Coco", price: 9000, quantity: 2 }], total: 108000, estado: "completado", fecha: getDateOffset(-2) },
    { id: 1010, cliente: "Gustavo Campos", tipo: "mesa", mesa: "1", items: [{ id: 7, name: "Churrasco Vallenato", price: 52000, quantity: 1 }, { id: 2, name: "Arepa de Chócolo", price: 12000, quantity: 2 }], total: 76000, estado: "completado", fecha: getDateOffset(-2) }
];

// DATOS RESERVAS
const defaultReservas = [
    { id: 2001, cliente: "Adriana Pérez", telefono: "3001111111", fecha: getDateOffset(0), hora: "12:00", personas: 4, mesa: 2, notas: "Mesa cerca ventana", estado: "confirmada" },
    { id: 2002, cliente: "Jorge Martínez", telefono: "3034444444", fecha: getDateOffset(0), hora: "13:00", personas: 6, mesa: 4, notas: "Reunión de negocios", estado: "confirmada" },
    { id: 2003, cliente: "Isabel Rivera", telefono: "3067777777", fecha: getDateOffset(0), hora: "19:00", personas: 2, mesa: 1, notas: "Aniversario", estado: "pendiente" },
    { id: 2004, cliente: "Diego Flores", telefono: "3078888888", fecha: getDateOffset(1), hora: "12:30", personas: 8, mesa: 5, notas: "Cumpleaños familiar", estado: "confirmada" },
    { id: 2005, cliente: "Rafael López", telefono: "3056666666", fecha: getDateOffset(1), hora: "20:00", personas: 4, mesa: 3, notas: "", estado: "pendiente" },
    { id: 2006, cliente: "Pablo Vega", telefono: "3067778888", fecha: getDateOffset(2), hora: "13:30", personas: 10, mesa: 6, notas: "Reunión empresarial", estado: "confirmada" },
    { id: 2007, cliente: "Valentina Torres", telefono: "3023333333", fecha: getDateOffset(2), hora: "19:30", personas: 3, mesa: 2, notas: "", estado: "pendiente" },
    { id: 2008, cliente: "Camila Sánchez", telefono: "3045555555", fecha: getDateOffset(-1), hora: "13:00", personas: 5, mesa: 3, notas: "Graduación", estado: "completada" },
    { id: 2009, cliente: "Sebastián Gómez", telefono: "3012222222", fecha: getDateOffset(-2), hora: "20:30", personas: 2, mesa: 1, notas: "", estado: "completada" },
    { id: 2010, cliente: "Hernando Jiménez", telefono: "3089990000", fecha: getDateOffset(-3), hora: "12:00", personas: 7, mesa: 4, notas: "Bautizo", estado: "completada" },
    { id: 2011, cliente: "Luisa Ramos", telefono: "3078889999", fecha: getDateOffset(-4), hora: "19:00", personas: 4, mesa: 2, notas: "", estado: "cancelada" },
    { id: 2012, cliente: "Miguel Cruz", telefono: "3001112222", fecha: getDateOffset(-5), hora: "13:00", personas: 6, mesa: 4, notas: "Retiro empresarial", estado: "completada" },
    { id: 2013, cliente: "Gustavo Campos", telefono: "3012224444", fecha: getDateOffset(-6), hora: "20:00", personas: 3, mesa: 3, notas: "", estado: "completada" },
    { id: 2014, cliente: "Lorena Ortiz", telefono: "3056667777", fecha: getDateOffset(-7), hora: "12:00", personas: 4, mesa: 2, notas: "", estado: "completada" },
    { id: 2015, cliente: "Emilio Medina", telefono: "3067779999", fecha: getDateOffset(-8), hora: "20:30", personas: 8, mesa: 5, notas: "Fiesta de grado", estado: "completada" }
];

// DATOS DE FACTURAS (IVA 19% colombiano)
const defaultFacturas = [
    { id: 5001, cliente: "Adriana Pérez", tipo: "contado", fecha: getDateOffset(0), vencimiento: null, items: [{ descripcion: "Bandeja Paisa x2", cantidad: 2, precio: 38000 }, { descripcion: "Limonada de Coco x2", cantidad: 2, precio: 9000 }], subtotal: 94000, iva: 17860, total: 111860, estado: "pagada" },
    { id: 5002, cliente: "Jorge Martínez", tipo: "crédito", fecha: getDateOffset(0), vencimiento: getDateOffset(30), items: [{ descripcion: "Churrasco Vallenato x2", cantidad: 2, precio: 52000 }, { descripcion: "Agua de Panela x2", cantidad: 2, precio: 6000 }], subtotal: 116000, iva: 22040, total: 138040, estado: "pendiente" },
    { id: 5003, cliente: "Isabel Rivera", tipo: "contado", fecha: getDateOffset(-1), vencimiento: null, items: [{ descripcion: "Cazuela de Mariscos", cantidad: 1, precio: 45000 }, { descripcion: "Arroz con Leche", cantidad: 1, precio: 10000 }], subtotal: 55000, iva: 10450, total: 65450, estado: "pagada" },
    { id: 5004, cliente: "Diego Flores", tipo: "contado", fecha: getDateOffset(-2), vencimiento: null, items: [{ descripcion: "Pollo a la Brasa x3", cantidad: 3, precio: 34000 }], subtotal: 102000, iva: 19380, total: 121380, estado: "pagada" },
    { id: 5005, cliente: "Pablo Vega", tipo: "crédito", fecha: getDateOffset(-3), vencimiento: getDateOffset(27), items: [{ descripcion: "Sancocho Trifásico x2", cantidad: 2, precio: 36000 }, { descripcion: "Jugo de Corozo x2", cantidad: 2, precio: 8000 }], subtotal: 88000, iva: 16720, total: 104720, estado: "pagada" },
    { id: 5006, cliente: "Rafael López", tipo: "contado", fecha: getDateOffset(-4), vencimiento: null, items: [{ descripcion: "Mote de Queso", cantidad: 1, precio: 28000 }, { descripcion: "Patacones con Hogao", cantidad: 1, precio: 18000 }], subtotal: 46000, iva: 8740, total: 54740, estado: "pagada" },
    { id: 5007, cliente: "Miguel Cruz", tipo: "contado", fecha: getDateOffset(-5), vencimiento: null, items: [{ descripcion: "Bandeja Paisa x4", cantidad: 4, precio: 38000 }], subtotal: 152000, iva: 28880, total: 180880, estado: "pagada" },
    { id: 5008, cliente: "Sebastián Gómez", tipo: "crédito", fecha: getDateOffset(-6), vencimiento: getDateOffset(24), items: [{ descripcion: "Churrasco Vallenato", cantidad: 1, precio: 52000 }, { descripcion: "Arepa de Chócolo x2", cantidad: 2, precio: 12000 }], subtotal: 76000, iva: 14440, total: 90440, estado: "pendiente" },
    { id: 5009, cliente: "Gustavo Campos", tipo: "contado", fecha: getDateOffset(-7), vencimiento: null, items: [{ descripcion: "Cazuela de Mariscos x2", cantidad: 2, precio: 45000 }, { descripcion: "Limonada de Coco x2", cantidad: 2, precio: 9000 }], subtotal: 108000, iva: 20520, total: 128520, estado: "pagada" },
    { id: 5010, cliente: "Lorena Ortiz", tipo: "contado", fecha: getDateOffset(-10), vencimiento: null, items: [{ descripcion: "Pollo a la Brasa", cantidad: 1, precio: 34000 }, { descripcion: "Patacones con Hogao", cantidad: 1, precio: 18000 }, { descripcion: "Jugo de Corozo", cantidad: 1, precio: 8000 }], subtotal: 60000, iva: 11400, total: 71400, estado: "pagada" },
    { id: 5011, cliente: "Luisa Díaz", tipo: "contado", fecha: getDateOffset(-12), vencimiento: null, items: [{ descripcion: "Mote de Queso x2", cantidad: 2, precio: 28000 }], subtotal: 56000, iva: 10640, total: 66640, estado: "pagada" },
    { id: 5012, cliente: "Hernando Jiménez", tipo: "crédito", fecha: getDateOffset(-15), vencimiento: getDateOffset(15), items: [{ descripcion: "Sancocho Trifásico", cantidad: 1, precio: 36000 }, { descripcion: "Arroz con Leche", cantidad: 2, precio: 10000 }], subtotal: 56000, iva: 10640, total: 66640, estado: "pendiente" },
    { id: 5013, cliente: "Emilio Medina", tipo: "contado", fecha: getDateOffset(-20), vencimiento: null, items: [{ descripcion: "Churrasco Vallenato", cantidad: 1, precio: 52000 }, { descripcion: "Agua de Panela x2", cantidad: 2, precio: 6000 }], subtotal: 64000, iva: 12160, total: 76160, estado: "pagada" }
];

function getDateOffset(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
}

// INICIALIZACIÓN DEL STATE
let menuData = JSON.parse(localStorage.getItem('fogataMenuData')) || defaultMenuData;
let usuarios = JSON.parse(localStorage.getItem('fogataUsuarios')) || defaultUsuarios;
let clientes = JSON.parse(localStorage.getItem('fogataClientes')) || defaultClientes;
let pedidos = JSON.parse(localStorage.getItem('fogataPedidos')) || defaultPedidos;
let reservas = JSON.parse(localStorage.getItem('fogataReservas')) || defaultReservas;
let facturas = JSON.parse(localStorage.getItem('fogataFacturas')) || defaultFacturas;
let cart = JSON.parse(localStorage.getItem('fogataCart')) || [];
let currentModule = 'pedidos';

// Paginación clientes
let clientesCurrentPage = 1;
let clientesPerPage = 10;
let clientesFiltered = [];

const categoryLabels = {
    entradas: "Entradas",
    "platos-fuertes": "Platos Fuertes",
    bebidas: "Bebidas",
    postres: "Postres"
};

const IVA_RATE = 0.19; // IVA colombiano 19%

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    setupNavigation();
    setupEventListeners();
    renderMenu();
    renderPedidos();
    renderReservas();
    renderMenuManagement();
    renderUsuarios();
    renderClientes();
    renderFacturas();
    updateStats();
}

function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const module = item.dataset.module;
            switchModule(module);
        });
    });

    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.add('open');
    });

    document.getElementById('closeSidebar').addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('open');
    });
}

function switchModule(moduleName) {
    currentModule = moduleName;

    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.module === moduleName);
    });

    document.querySelectorAll('.module').forEach(mod => {
        mod.classList.add('hidden');
    });

    document.getElementById(`module-${moduleName}`).classList.remove('hidden');

    const titles = {
        pedidos: 'Pedidos',
        reservas: 'Reservas',
        menu: 'Gestión de Menú',
        usuarios: 'Usuarios',
        clientes: 'Clientes',
        facturas: 'Facturación',
        reportes: 'Reportes'
    };

    document.getElementById('moduleTitle').textContent = titles[moduleName] || moduleName;
    document.getElementById('sidebar').classList.remove('open');
}

function setupEventListeners() {
    // Pedidos
    document.getElementById('categoryFilter').addEventListener('change', renderMenu);
    document.getElementById('clearCart').addEventListener('click', clearCart);
    document.getElementById('confirmarPedido').addEventListener('click', confirmPedido);
    document.getElementById('tipoPedido').addEventListener('change', (e) => {
        document.getElementById('mesaGroup').style.display =
            e.target.value === 'mesa' ? 'block' : 'none';
    });

    // Reservas
    document.getElementById('nuevaReserva').addEventListener('click', () => openModal('reservaModal'));
    document.getElementById('reservaFecha').addEventListener('change', renderReservas);
    document.getElementById('reservaForm').addEventListener('submit', saveReserva);

    // Menú
    document.getElementById('nuevoPlatillo').addEventListener('click', () => {
        document.getElementById('platilloModalTitle').textContent = 'Nuevo Platillo';
        document.getElementById('platilloForm').reset();
        document.getElementById('platilloId').value = '';
        openModal('platilloModal');
    });
    document.getElementById('menuCategoryFilter').addEventListener('change', renderMenuManagement);
    document.getElementById('platilloForm').addEventListener('submit', savePlatillo);

    // Usuarios
    document.getElementById('nuevoUsuario').addEventListener('click', () => {
        document.getElementById('usuarioModalTitle').textContent = 'Nuevo Usuario';
        document.getElementById('usuarioForm').reset();
        document.getElementById('usuarioId').value = '';
        openModal('usuarioModal');
    });
    document.getElementById('usuarioForm').addEventListener('submit', saveUsuario);

    // Clientes
    document.getElementById('nuevoCliente').addEventListener('click', () => {
        document.getElementById('clienteModalTitle').textContent = 'Nuevo Cliente';
        document.getElementById('clienteForm').reset();
        document.getElementById('clienteId').value = '';
        openModal('clienteModal');
    });
    document.getElementById('clienteForm').addEventListener('submit', saveCliente);
    document.getElementById('clienteSearch').addEventListener('input', filterClientes);
    document.getElementById('clienteFiltroEstado').addEventListener('change', filterClientes);
    document.getElementById('perPageSelect').addEventListener('change', (e) => {
        clientesPerPage = parseInt(e.target.value);
        clientesCurrentPage = 1;
        renderClientes();
    });
    document.getElementById('prevPage').addEventListener('click', () => {
        if (clientesCurrentPage > 1) {
            clientesCurrentPage--;
            renderClientes();
        }
    });
    document.getElementById('nextPage').addEventListener('click', () => {
        const totalPages = Math.ceil(clientesFiltered.length / clientesPerPage);
        if (clientesCurrentPage < totalPages) {
            clientesCurrentPage++;
            renderClientes();
        }
    });

    // Facturas
    document.getElementById('nuevaFactura').addEventListener('click', () => {
        document.getElementById('facturaModalTitle').textContent = 'Nueva Factura';
        document.getElementById('facturaForm').reset();
        document.getElementById('facturaId').value = '';
        renderFacturaItems();
        openModal('facturaModal');
    });
    document.getElementById('facturaForm').addEventListener('submit', saveFactura);
    document.getElementById('addFacturaItem').addEventListener('click', addFacturaItem);

    // Modals
    document.querySelectorAll('[data-close]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.dataset.close;
            closeModal(modalId);
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal(overlay.closest('.modal').id);
            }
        });
    });

    // Reportes
    document.getElementById('generarReporte').addEventListener('click', generarReporte);
}

// ============= MODULO PEDIDOS =============

function renderMenu() {
    const grid = document.getElementById('menuGrid');
    const category = document.getElementById('categoryFilter').value;

    let filtered = menuData;
    if (category !== 'all') {
        filtered = menuData.filter(item => item.category === category);
    }

    grid.innerHTML = filtered.map(dish => `
        <div class="menu-card ${dish.available ? '' : 'unavailable'}">
            <div class="card-image">
                <img src="${dish.image}" alt="${dish.name}" onerror="this.src='https://via.placeholder.com/400x300?text=La+Fogata'">
            </div>
            <div class="card-content">
                <h3>${dish.name}</h3>
                <p>${dish.description}</p>
                <div class="card-footer">
                    <span class="price">${formatCOP(dish.price)}</span>
                    <button class="add-btn" onclick="addToCart(${dish.id})" ${dish.available ? '' : 'disabled'}>
                        <i class="fas fa-plus"></i> Agregar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(dishId) {
    const dish = menuData.find(d => d.id === dishId);
    if (!dish) return;

    const existing = cart.find(item => item.id === dishId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: dish.id,
            name: dish.name,
            price: dish.price,
            image: dish.image,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    showToast(`${dish.name} agregado`);
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const empty = document.getElementById('cartEmpty');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (cart.length === 0) {
        container.innerHTML = '';
        empty.style.display = 'flex';
    } else {
        empty.style.display = 'none';
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50'">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="price">${formatCOP(item.price)}</span>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    document.getElementById('cartTotal').textContent = formatCOP(total);
}

function updateCartQuantity(dishId, change) {
    const item = cart.find(i => i.id === dishId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(dishId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function removeFromCart(dishId) {
    cart = cart.filter(item => item.id !== dishId);
    saveCart();
    renderCart();
}

function clearCart() {
    cart = [];
    saveCart();
    renderCart();
    showToast('Carrito limpiado');
}

function confirmPedido() {
    if (cart.length === 0) {
        showToast('El carrito está vacío', 'error');
        return;
    }

    const cliente = document.getElementById('clientePedido').value;
    const tipo = document.getElementById('tipoPedido').value;
    const mesa = document.getElementById('numeroMesa').value;

    if (!cliente) {
        showToast('Ingrese nombre del cliente', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const pedido = {
        id: Date.now(),
        cliente,
        tipo,
        mesa: tipo === 'mesa' ? mesa : null,
        items: [...cart],
        total,
        estado: 'pendiente',
        fecha: new Date().toISOString()
    };

    pedidos.unshift(pedido);
    localStorage.setItem('fogataPedidos', JSON.stringify(pedidos));

    clearCart();
    document.getElementById('clientePedido').value = '';
    document.getElementById('numeroMesa').value = '';

    updateStats();
    renderPedidos();
    showToast(`Pedido #${pedido.id} confirmado`);
}

function renderPedidos() {
    const list = document.getElementById('recentOrdersList');
    if (!list) return;

    const recent = pedidos.slice(0, 8);
    list.innerHTML = recent.map(p => `
        <div class="recent-order-item">
            <div>
                <strong>${p.cliente}</strong>
                <span style="color: var(--text-light); font-size:0.78rem; display:block;">${p.tipo === 'mesa' ? `Mesa ${p.mesa}` : 'Domicilio'}</span>
            </div>
            <div style="text-align:right;">
                <span class="price">${formatCOP(p.total)}</span>
                <span class="status-badge status-${p.estado}" style="display:block; margin-top:2px;">${p.estado}</span>
            </div>
        </div>
    `).join('') || '<p style="color:var(--text-light); font-size:0.85rem;">Sin pedidos recientes</p>';
}

function updateStats() {
    const today = new Date().toDateString();
    const todayPedidos = pedidos.filter(p => new Date(p.fecha).toDateString() === today);

    const pendientes = todayPedidos.filter(p => p.estado === 'pendiente').length;
    const completados = todayPedidos.filter(p => p.estado === 'completado').length;
    const ventas = todayPedidos.reduce((sum, p) => sum + p.total, 0);

    document.getElementById('pedidosPendientes').textContent = pendientes;
    document.getElementById('pedidosCompletados').textContent = completados;
    document.getElementById('ventasDia').textContent = formatCOP(ventas);
}

// ============= MODULO RESERVAS =============

function renderReservas() {
    const tbody = document.getElementById('reservasTableBody');
    const fecha = document.getElementById('reservaFecha').value || new Date().toISOString().split('T')[0];

    let filtered = reservas;
    if (fecha) {
        filtered = reservas.filter(r => r.fecha === fecha);
    }

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--text-light);">
            <i class="fas fa-calendar" style="font-size:2rem;display:block;margin-bottom:.5rem;"></i>
            No hay reservas para esta fecha
        </td></tr>`;
    } else {
        tbody.innerHTML = filtered.map(reserva => `
            <tr>
                <td>${reserva.cliente}</td>
                <td>${reserva.telefono}</td>
                <td>${formatDate(reserva.fecha)}</td>
                <td>${reserva.hora}</td>
                <td>Mesa ${reserva.mesa}</td>
                <td>${reserva.personas}</td>
                <td><span class="status-badge status-${reserva.estado}">${reserva.estado}</span></td>
                <td>
                    ${reserva.estado === 'pendiente' ? `
                        <button class="btn-edit" onclick="updateReservaEstado(${reserva.id}, 'confirmada')" title="Confirmar">
                            <i class="fas fa-check"></i>
                        </button>
                        <button class="btn-delete" onclick="updateReservaEstado(${reserva.id}, 'cancelada')" title="Cancelar">
                            <i class="fas fa-times"></i>
                        </button>
                    ` : ''}
                </td>
            </tr>
        `).join('');
    }

    renderMesas(fecha);
}

function renderMesas(fecha) {
    const grid = document.getElementById('mesasGrid');
    const mesasOcupadas = reservas
        .filter(r => r.fecha === fecha && r.estado === 'confirmada')
        .map(r => r.mesa);

    const mesas = [
        { id: 1, capacidad: 2 },
        { id: 2, capacidad: 4 },
        { id: 3, capacidad: 4 },
        { id: 4, capacidad: 6 },
        { id: 5, capacidad: 8 },
        { id: 6, capacidad: 10 }
    ];

    grid.innerHTML = mesas.map(mesa => `
        <div class="mesa-card ${mesasOcupadas.includes(mesa.id) ? 'occupied' : ''}">
            <i class="fas fa-chair"></i>
            <span>Mesa ${mesa.id}</span>
            <small style="color:var(--text-light);display:block;">${mesa.capacidad} personas</small>
        </div>
    `).join('');
}

function saveReserva(e) {
    e.preventDefault();

    const reserva = {
        id: Date.now(),
        cliente: document.getElementById('reservaCliente').value,
        telefono: document.getElementById('reservaTelefono').value,
        fecha: document.getElementById('reservaFechaInput').value,
        hora: document.getElementById('reservaHora').value,
        personas: parseInt(document.getElementById('reservaPersonas').value),
        mesa: document.getElementById('reservaMesa').value || asignarMesa(),
        notas: document.getElementById('reservaNotas').value,
        estado: 'pendiente'
    };

    reservas.unshift(reserva);
    localStorage.setItem('fogataReservas', JSON.stringify(reservas));

    closeModal('reservaModal');
    document.getElementById('reservaForm').reset();
    renderReservas();
    showToast('Reserva creada exitosamente');
}

function asignarMesa() {
    return Math.floor(Math.random() * 6) + 1;
}

function updateReservaEstado(id, estado) {
    const reserva = reservas.find(r => r.id === id);
    if (reserva) {
        reserva.estado = estado;
        localStorage.setItem('fogataReservas', JSON.stringify(reservas));
        renderReservas();
        showToast(`Reserva ${estado}`);
    }
}

// ============= MODULO MENU =============

function renderMenuManagement() {
    const grid = document.getElementById('menuManagementGrid');
    const category = document.getElementById('menuCategoryFilter').value;

    let filtered = menuData;
    if (category !== 'all') {
        filtered = menuData.filter(item => item.category === category);
    }

    grid.innerHTML = filtered.map(dish => `
        <div class="menu-management-card">
            <img src="${dish.image}" alt="${dish.name}" onerror="this.src='https://via.placeholder.com/80'">
            <div class="menu-management-info">
                <h3>${dish.name}</h3>
                <span class="category-badge">${categoryLabels[dish.category]}</span>
                <span class="price">${formatCOP(dish.price)}</span>
                ${dish.tiempo ? `<small style="color:var(--text-light);display:block;margin-bottom:.5rem;"><i class="fas fa-clock"></i> ${dish.tiempo} min</small>` : ''}
                <div class="menu-management-actions">
                    <button class="btn-edit" onclick="editPlatillo(${dish.id})" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="deletePlatillo(${dish.id})" title="Eliminar">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function editPlatillo(id) {
    const dish = menuData.find(d => d.id === id);
    if (!dish) return;

    document.getElementById('platilloModalTitle').textContent = 'Editar Platillo';
    document.getElementById('platilloId').value = dish.id;
    document.getElementById('platilloNombre').value = dish.name;
    document.getElementById('platilloCategoria').value = dish.category;
    document.getElementById('platilloDescripcion').value = dish.description;
    document.getElementById('platilloPrecio').value = dish.price;
    document.getElementById('platilloImagen').value = dish.image;
    document.getElementById('platilloDisponibilidad').value = dish.available ? 'disponible' : 'no-disponible';
    if (document.getElementById('platilloTiempo')) {
        document.getElementById('platilloTiempo').value = dish.tiempo || '';
    }

    openModal('platilloModal');
}

function savePlatillo(e) {
    e.preventDefault();

    const id = document.getElementById('platilloId').value;
    const platillo = {
        id: id ? parseInt(id) : Date.now(),
        name: document.getElementById('platilloNombre').value,
        category: document.getElementById('platilloCategoria').value,
        description: document.getElementById('platilloDescripcion').value,
        price: parseFloat(document.getElementById('platilloPrecio').value),
        image: document.getElementById('platilloImagen').value || 'https://via.placeholder.com/400x300?text=La+Fogata',
        available: document.getElementById('platilloDisponibilidad').value === 'disponible',
        tiempo: parseInt(document.getElementById('platilloTiempo')?.value) || 15
    };

    if (id) {
        const index = menuData.findIndex(d => d.id === parseInt(id));
        if (index !== -1) menuData[index] = platillo;
    } else {
        menuData.push(platillo);
    }

    localStorage.setItem('fogataMenuData', JSON.stringify(menuData));

    closeModal('platilloModal');
    document.getElementById('platilloForm').reset();
    renderMenuManagement();
    renderMenu();
    showToast('Platillo guardado');
}

function deletePlatillo(id) {
    if (confirm('¿Eliminar este platillo del menú?')) {
        menuData = menuData.filter(d => d.id !== id);
        localStorage.setItem('fogataMenuData', JSON.stringify(menuData));
        renderMenuManagement();
        renderMenu();
        showToast('Platillo eliminado');
    }
}

// ============= MODULO USUARIOS =============

function renderUsuarios() {
    const grid = document.getElementById('usuariosGrid');

    const roleIcons = {
        admin: 'fa-user-shield',
        mesero: 'fa-concierge-bell',
        cocinero: 'fa-hat-chef',
        cajero: 'fa-cash-register'
    };

    grid.innerHTML = usuarios.map(user => `
        <div class="usuario-card">
            <div class="usuario-avatar">
                <i class="fas ${roleIcons[user.rol] || 'fa-user'}"></i>
            </div>
            <h3>${user.nombre} ${user.apellido}</h3>
            <p class="usuario-email">${user.email}</p>
            <span class="usuario-role">${user.rol}</span>
            <div class="usuario-actions">
                <button class="btn-edit" onclick="editUsuario(${user.id})" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" onclick="deleteUsuario(${user.id})" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function editUsuario(id) {
    const user = usuarios.find(u => u.id === id);
    if (!user) return;

    document.getElementById('usuarioModalTitle').textContent = 'Editar Usuario';
    document.getElementById('usuarioId').value = user.id;
    document.getElementById('usuarioNombre').value = user.nombre;
    document.getElementById('usuarioApellido').value = user.apellido;
    document.getElementById('usuarioEmail').value = user.email;
    document.getElementById('usuarioTelefono').value = user.telefono;
    document.getElementById('usuarioRol').value = user.rol;

    openModal('usuarioModal');
}

function saveUsuario(e) {
    e.preventDefault();

    const id = document.getElementById('usuarioId').value;
    const usuario = {
        id: id ? parseInt(id) : Date.now(),
        nombre: document.getElementById('usuarioNombre').value,
        apellido: document.getElementById('usuarioApellido').value,
        email: document.getElementById('usuarioEmail').value,
        telefono: document.getElementById('usuarioTelefono').value,
        rol: document.getElementById('usuarioRol').value
    };

    if (id) {
        const index = usuarios.findIndex(u => u.id === parseInt(id));
        if (index !== -1) usuarios[index] = usuario;
    } else {
        usuarios.push(usuario);
    }

    localStorage.setItem('fogataUsuarios', JSON.stringify(usuarios));
    closeModal('usuarioModal');
    document.getElementById('usuarioForm').reset();
    renderUsuarios();
    showToast('Usuario guardado');
}

function deleteUsuario(id) {
    if (confirm('¿Eliminar este usuario?')) {
        usuarios = usuarios.filter(u => u.id !== id);
        localStorage.setItem('fogataUsuarios', JSON.stringify(usuarios));
        renderUsuarios();
        showToast('Usuario eliminado');
    }
}

// ============= MODULO FACTURAS =============

function renderFacturas() {
    const tbody = document.getElementById('facturasTableBody');

    tbody.innerHTML = facturas.map(factura => `
        <tr>
            <td>#${factura.id}</td>
            <td>${factura.cliente}</td>
            <td>${formatDate(factura.fecha)}</td>
            <td>${factura.tipo}</td>
            <td>${formatCOP(factura.total)}</td>
            <td><span class="status-badge status-${factura.estado}">${factura.estado}</span></td>
            <td>
                <button class="btn-edit" onclick="viewFactura(${factura.id})" title="Ver">
                    <i class="fas fa-eye"></i>
                </button>
                ${factura.estado === 'pendiente' ? `
                    <button class="btn-edit" onclick="updateFacturaEstado(${factura.id}, 'pagada')" title="Marcar Pagada">
                        <i class="fas fa-check"></i>
                    </button>
                ` : ''}
            </td>
        </tr>
    `).join('');

    const total = facturas.reduce((sum, f) => sum + f.total, 0);
    const pagadas = facturas.filter(f => f.estado === 'pagada').length;
    const pendientes = facturas.filter(f => f.estado === 'pendiente').length;

    document.getElementById('totalFacturado').textContent = formatCOP(total);
    document.getElementById('facturasPagadas').textContent = pagadas;
    document.getElementById('facturasPendientes').textContent = pendientes;
}

let facturaItems = [{ descripcion: '', cantidad: 1, precio: 0 }];

function renderFacturaItems() {
    const tbody = document.getElementById('facturaItemsBody');
    facturaItems = [{ descripcion: '', cantidad: 1, precio: 0 }];

    tbody.innerHTML = facturaItems.map((item, index) => `
        <tr>
            <td><input type="text" value="${item.descripcion}" onchange="updateFacturaItem(${index}, 'descripcion', this.value)"></td>
            <td><input type="number" value="${item.cantidad}" min="1" onchange="updateFacturaItem(${index}, 'cantidad', this.value)"></td>
            <td><input type="number" value="${item.precio}" step="100" onchange="updateFacturaItem(${index}, 'precio', this.value)"></td>
            <td>${formatCOP(item.cantidad * item.precio)}</td>
            <td><button class="btn-delete" onclick="removeFacturaItem(${index})"><i class="fas fa-times"></i></button></td>
        </tr>
    `).join('');

    updateFacturaTotals();
}

function addFacturaItem() {
    facturaItems.push({ descripcion: '', cantidad: 1, precio: 0 });
    renderFacturaItemsTable();
}

function renderFacturaItemsTable() {
    const tbody = document.getElementById('facturaItemsBody');
    tbody.innerHTML = facturaItems.map((item, index) => `
        <tr>
            <td><input type="text" value="${item.descripcion}" onchange="updateFacturaItem(${index}, 'descripcion', this.value)" placeholder="Descripción"></td>
            <td><input type="number" value="${item.cantidad}" min="1" onchange="updateFacturaItem(${index}, 'cantidad', this.value)"></td>
            <td><input type="number" value="${item.precio}" step="100" onchange="updateFacturaItem(${index}, 'precio', this.value)" placeholder="0"></td>
            <td>${formatCOP(item.cantidad * item.precio)}</td>
            <td><button class="btn-delete" onclick="removeFacturaItem(${index})"><i class="fas fa-times"></i></button></td>
        </tr>
    `).join('');
    updateFacturaTotals();
}

function updateFacturaItem(index, field, value) {
    if (field === 'cantidad' || field === 'precio') {
        facturaItems[index][field] = parseFloat(value) || 0;
    } else {
        facturaItems[index][field] = value;
    }
    renderFacturaItemsTable();
}

function removeFacturaItem(index) {
    facturaItems.splice(index, 1);
    renderFacturaItemsTable();
}

function updateFacturaTotals() {
    const subtotal = facturaItems.reduce((sum, item) => sum + (item.cantidad * item.precio), 0);
    const iva = subtotal * IVA_RATE;
    const total = subtotal + iva;

    document.getElementById('facturaSubtotal').textContent = formatCOP(subtotal);
    document.getElementById('facturaIVA').textContent = formatCOP(iva);
    document.getElementById('facturaTotal').textContent = formatCOP(total);
}

function saveFactura(e) {
    e.preventDefault();

    const validItems = facturaItems.filter(i => i.descripcion && i.cantidad > 0 && i.precio > 0);
    if (validItems.length === 0) {
        showToast('Agregue al menos un item válido', 'error');
        return;
    }

    const subtotal = validItems.reduce((sum, item) => sum + (item.cantidad * item.precio), 0);
    const iva = subtotal * IVA_RATE;

    const factura = {
        id: Date.now(),
        cliente: document.getElementById('facturaCliente').value,
        tipo: document.getElementById('facturaTipo').value,
        fecha: document.getElementById('facturaFechaEmision').value,
        vencimiento: document.getElementById('facturaFechaVencimiento').value,
        items: validItems,
        subtotal,
        iva,
        total: subtotal + iva,
        estado: 'pendiente'
    };

    facturas.unshift(factura);
    localStorage.setItem('fogataFacturas', JSON.stringify(facturas));

    closeModal('facturaModal');
    document.getElementById('facturaForm').reset();
    renderFacturas();
    showToast('Factura generada exitosamente');
}

function updateFacturaEstado(id, estado) {
    const factura = facturas.find(f => f.id === id);
    if (factura) {
        factura.estado = estado;
        localStorage.setItem('fogataFacturas', JSON.stringify(facturas));
        renderFacturas();
        showToast(`Factura marcada como ${estado}`);
    }
}

function viewFactura(id) {
    const factura = facturas.find(f => f.id === id);
    if (!factura) return;
    alert(`LA FOGATA - Factura #${factura.id}\nCliente: ${factura.cliente}\nSubtotal: ${formatCOP(factura.subtotal)}\nIVA (19%): ${formatCOP(factura.iva)}\nTotal: ${formatCOP(factura.total)}\nEstado: ${factura.estado}`);
}

// ============= MODULO REPORTES =============

function generarReporte() {
    const tipo = document.getElementById('reporteTipo').value;
    const container = document.getElementById('chartContainer');
    const summary = document.getElementById('reportSummary');

    let reportData = [];

    switch (tipo) {
        case 'ventas':
            reportData = [
                { label: 'Lunes', value: 460000 },
                { label: 'Martes', value: 320000 },
                { label: 'Miércoles', value: 580000 },
                { label: 'Jueves', value: 510000 },
                { label: 'Viernes', value: 720000 },
                { label: 'Sábado', value: 950000 },
                { label: 'Domingo', value: 680000 }
            ];
            break;
        case 'productos':
            reportData = [
                { label: 'Bandeja Paisa', value: 48 },
                { label: 'Churrasco Vallenato', value: 35 },
                { label: 'Cazuela Mariscos', value: 31 },
                { label: 'Pollo a la Brasa', value: 28 },
                { label: 'Mote de Queso', value: 22 }
            ];
            break;
        case 'clientes':
            reportData = [
                { label: 'Gustavo Campos', value: 28 },
                { label: 'Diego Flores', value: 27 },
                { label: 'Sebastián Gómez', value: 22 },
                { label: 'Emilio Medina', value: 21 },
                { label: 'Gustavo (2)', value: 20 }
            ];
            break;
        case 'reservas':
            reportData = [
                { label: 'Lunes', value: 6 },
                { label: 'Martes', value: 4 },
                { label: 'Miércoles', value: 8 },
                { label: 'Jueves', value: 11 },
                { label: 'Viernes', value: 17 },
                { label: 'Sábado', value: 22 },
                { label: 'Domingo', value: 14 }
            ];
            break;
    }

    const maxValue = Math.max(...reportData.map(d => d.value));

    container.innerHTML = `
        <div class="bar-chart">
            ${reportData.map(d => `
                <div class="bar-item">
                    <div class="bar-label">${d.label}</div>
                    <div class="bar-container">
                        <div class="bar" style="width: ${(d.value / maxValue) * 100}%">
                            <span>${tipo === 'ventas' ? formatCOP(d.value) : d.value}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    const total = reportData.reduce((sum, d) => sum + d.value, 0);
    const promedio = (total / reportData.length).toFixed(tipo === 'ventas' ? 0 : 1);

    summary.innerHTML = `
        <div class="report-summary-grid">
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-value">${tipo === 'ventas' ? formatCOP(total) : total}</span>
                    <span class="stat-label">Total ${tipo}</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-value">${tipo === 'ventas' ? formatCOP(parseFloat(promedio)) : promedio}</span>
                    <span class="stat-label">Promedio</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-info">
                    <span class="stat-value">${reportData.length}</span>
                    <span class="stat-label">Registros</span>
                </div>
            </div>
        </div>
    `;
}

// ============= UTILIDADES =============

function saveCart() {
    localStorage.setItem('fogataCart', JSON.stringify(cart));
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function formatDate(dateStr) {
    if (!dateStr) return '-';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-CO');
}

function formatCOP(value) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const icon = toast.querySelector('i');

    toast.querySelector('#toastMessage').textContent = message;
    icon.className = type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-check-circle';
    icon.style.color = type === 'error' ? '#e74c3c' : '#c9a84c';

    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// ============= MODULO CLIENTES =============

function renderClientes() {
    const tbody = document.getElementById('clientesTableBody');
    const searchTerm = document.getElementById('clienteSearch').value.toLowerCase();
    const estadoFiltro = document.getElementById('clienteFiltroEstado').value;

    clientesFiltered = clientes.filter(cliente => {
        const matchSearch = cliente.nombre.toLowerCase().includes(searchTerm) ||
            cliente.apellido.toLowerCase().includes(searchTerm) ||
            cliente.email.toLowerCase().includes(searchTerm) ||
            cliente.telefono.includes(searchTerm);
        const matchEstado = estadoFiltro === 'all' || cliente.estado === estadoFiltro;
        return matchSearch && matchEstado;
    });

    const totalItems = clientesFiltered.length;
    const totalPages = Math.ceil(totalItems / clientesPerPage);
    const startIndex = (clientesCurrentPage - 1) * clientesPerPage;
    const endIndex = Math.min(startIndex + clientesPerPage, totalItems);
    const pageItems = clientesFiltered.slice(startIndex, endIndex);

    if (pageItems.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: 2rem; color: var(--text-light);">
                    <i class="fas fa-users" style="font-size: 2rem; margin-bottom: 0.5rem; display: block;"></i>
                    No se encontraron clientes
                </td>
            </tr>
        `;
    } else {
        tbody.innerHTML = pageItems.map(cliente => `
            <tr>
                <td>${cliente.id}</td>
                <td>${cliente.nombre} ${cliente.apellido}</td>
                <td>${cliente.email}</td>
                <td>${cliente.telefono}</td>
                <td>${cliente.ciudad || cliente.direccion || '-'}</td>
                <td>${cliente.totalPedidos}</td>
                <td>${formatCOP(cliente.gastoTotal)}</td>
                <td><span class="status-badge status-${cliente.estado}">${cliente.estado}</span></td>
                <td>
                    <button class="btn-edit" onclick="editCliente(${cliente.id})" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="deleteCliente(${cliente.id})" title="Eliminar">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    const infoText = totalItems === 0
        ? 'No hay clientes'
        : `Mostrando ${startIndex + 1} - ${endIndex} de ${totalItems} clientes`;
    document.getElementById('paginationInfo').textContent = infoText;

    document.getElementById('prevPage').disabled = clientesCurrentPage === 1;
    document.getElementById('nextPage').disabled = clientesCurrentPage === totalPages || totalPages === 0;

    renderPaginationPages(totalPages);
}

function renderPaginationPages(totalPages) {
    const container = document.getElementById('paginationPages');

    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }

    let pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
        if (clientesCurrentPage <= 3) {
            pages = [1, 2, 3, 4, '...', totalPages];
        } else if (clientesCurrentPage >= totalPages - 2) {
            pages = [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        } else {
            pages = [1, '...', clientesCurrentPage - 1, clientesCurrentPage, clientesCurrentPage + 1, '...', totalPages];
        }
    }

    container.innerHTML = pages.map(page => {
        if (page === '...') {
            return `<span class="page-ellipsis">...</span>`;
        }
        return `<button class="page-btn ${page === clientesCurrentPage ? 'active' : ''}" onclick="goToPage(${page})">${page}</button>`;
    }).join('');
}

function goToPage(page) {
    clientesCurrentPage = page;
    renderClientes();
}

function filterClientes() {
    clientesCurrentPage = 1;
    renderClientes();
}

function editCliente(id) {
    const cliente = clientes.find(c => c.id === id);
    if (!cliente) return;

    document.getElementById('clienteModalTitle').textContent = 'Editar Cliente';
    document.getElementById('clienteId').value = cliente.id;
    document.getElementById('clienteNombre').value = cliente.nombre;
    document.getElementById('clienteApellido').value = cliente.apellido;
    document.getElementById('clienteEmail').value = cliente.email;
    document.getElementById('clienteTelefono').value = cliente.telefono;
    document.getElementById('clienteDireccion').value = cliente.direccion || '';
    document.getElementById('clienteEstado').value = cliente.estado;
    if (document.getElementById('clienteCiudad')) {
        document.getElementById('clienteCiudad').value = cliente.ciudad || 'Valledupar';
    }

    openModal('clienteModal');
}

function saveCliente(e) {
    e.preventDefault();

    const id = document.getElementById('clienteId').value;
    const cliente = {
        id: id ? parseInt(id) : Date.now(),
        nombre: document.getElementById('clienteNombre').value,
        apellido: document.getElementById('clienteApellido').value,
        email: document.getElementById('clienteEmail').value,
        telefono: document.getElementById('clienteTelefono').value,
        direccion: document.getElementById('clienteDireccion').value,
        ciudad: document.getElementById('clienteCiudad')?.value || 'Valledupar',
        estado: document.getElementById('clienteEstado').value,
        totalPedidos: id ? clientes.find(c => c.id === parseInt(id))?.totalPedidos || 0 : 0,
        gastoTotal: id ? clientes.find(c => c.id === parseInt(id))?.gastoTotal || 0 : 0
    };

    if (id) {
        const index = clientes.findIndex(c => c.id === parseInt(id));
        if (index !== -1) clientes[index] = cliente;
    } else {
        clientes.push(cliente);
    }

    localStorage.setItem('fogataClientes', JSON.stringify(clientes));
    closeModal('clienteModal');
    document.getElementById('clienteForm').reset();
    renderClientes();
    showToast('Cliente guardado');
}

function deleteCliente(id) {
    if (confirm('¿Eliminar este cliente?')) {
        clientes = clientes.filter(c => c.id !== id);
        localStorage.setItem('fogataClientes', JSON.stringify(clientes));
        renderClientes();
        showToast('Cliente eliminado');
    }
}

// Estilos dinámicos para reportes
const style = document.createElement('style');
style.textContent = `
    .bar-chart {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        width: 100%;
    }
    .bar-item {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    .bar-label {
        min-width: 140px;
        font-size: 0.9rem;
        color: var(--text);
        font-weight: 500;
    }
    .bar-container {
        flex: 1;
        height: 32px;
        background: var(--background);
        border-radius: 6px;
        overflow: hidden;
    }
    .bar {
        height: 100%;
        background: linear-gradient(90deg, var(--primary) 0%, var(--primary-dark) 100%);
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 0.5rem;
        color: var(--secondary);
        font-size: 0.78rem;
        font-weight: 600;
        border-radius: 6px;
        transition: width 0.6s ease;
        min-width: 2.5rem;
    }
`;
document.head.appendChild(style);