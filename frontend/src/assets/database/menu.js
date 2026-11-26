
const menuSoldan = [
  {
    id: 1,
    categoria: "Sandwiches",
    notas: [
      "Panes caseros: focaccia o pletzalej",
      "Pan de chipá: $2.000 extra",
      "Agregar una ensalada: $2.500"
    ],
    productos: [
      {
        id: 1,
        nombre: "Sr. Pastrón",
        precio: 19000,
        descripcion: "Pastrón, pickles de pepino y mostaza Merlo a la antigua."
      },
      {
        id: 2,
        nombre: "Hongos del Litoral",
        precio: 15000,
        descripcion: "Hongos variados bien dorados con chimichurri suave, lechuga, tomate y queso o hummus."
      },
      {
        id: 3,
        nombre: "Vegeta de la Abuela",
        precio: 11000,
        descripcion: "Hummus, berenjenas al escabeche y rúcula. Opción con queso gratinado y berenjenas asadas."
      },
      {
        id: 4,
        nombre: "El Tano",
        precio: 14000,
        descripcion: "Mortadela, queso crema enriquecido y pesto especial con semillas de girasol tostadas."
      },
      {
        id: 5,
        nombre: "Idishe Mame",
        precio: 16000,
        descripcion: "Pechugas de pollo marinadas feteadas, crema de zanahorias y tomillo, pepinos y lechuga."
      },
      {
        id: 6,
        nombre: "Superclásico",
        precio: 10000,
        descripcion: "Jamón seleccionado, rico, natural, queso y nuestra mostaza o kétchup artesanal."
      }
    ]
  },

  {
    id: 2,
    categoria: "Platos y ensaladas",
    productos: [
      {
        id: 7,
        nombre: "Sopa Paraguaya",
        precio: 10000,
        descripcion: "Acompañada por pickles de la casa y mini ensalada."
      },
      {
        id: 8,
        nombre: "Caesar del Litoral",
        precio: 10000,
        descripcion: "Cubitos de sopa paraguaya, mix de verdes, parmesano, repollo blanco y morado y vinagreta cremosa de alcaparras.",
        adicionales: [
          { nombre: "Extra pollo", precio: 5000 },
          { nombre: "Extra hongos", precio: 5000 }
        ]
      },
      {
        id: 9,
        nombre: "Ensalada de Pastrón",
        precio: 17000,
        descripcion: "Trocitos de pastrón, mix de verdes, arroz yamaní, pickles de remolacha, zanahoria, pepino y garbanzos crocantes."
      },
      {
        id: 10,
        nombre: "Vegeta",
        precio: 13000,
        descripcion: "Garbanzos especiados, champiñones salteados, zanahorias asadas, mix de verdes, tomate cherry, pickles de cebolla y vinagreta a elección."
      }
    ]
  },

  {
    id: 3,
    categoria: "Especiales Soldán",
    productos: [
      {
        id: 11,
        nombre: "Picada",
        precio: 9000,
        descripcion: "Focaccia acompañada con hummus, pickles a elección, aceitunas, berenjenas en escabeche y garbanzos crocantes."
      },
      {
        id: 12,
        nombre: "Empanadas de Pastrón",
        precio: 3200,
        unidad: "unidad"
      },
      {
        id: 13,
        nombre: "Empanadas de Bondiola",
        precio: 3200,
        unidad: "unidad"
      },
      {
        id: 14,
        nombre: "Empanadas de Verdura y Queso",
        precio: 3200,
        unidad: "unidad",
        descripcion: "Acelga, puerro, queso y ricota."
      },
      {
        id: 15,
        nombre: "Empanadas de Hongos, Cebolla y Queso",
        precio: 3200,
        unidad: "unidad"
      },
      {
        id: 16,
        nombre: "Chipa",
        precio: 3500,
        unidad: "unidad"
      },
      {
        id: 17,
        nombre: "Sopa Paraguaya Intervenida",
        precio: 12000,
        descripcion: "Con zanahorias asadas y roquefort, con repollitos de Bruselas y otras variedades."
      }
    ]
  },

  {
    id: 4,
    categoria: "Porciones",
    productos: [
      {
        id: 18,
        nombre: "Hummus",
        precio: 6000,
        cantidad: 300,
        unidad: "gr"
      },
      {
        id: 19,
        nombre: "Berenjenas en escabeche",
        precio: 7000,
        cantidad: 300,
        unidad: "gr"
      },
      {
        id: 20,
        nombre: "Queso enriquecido con cebolla de verdeo",
        precio: 9000,
        cantidad: 250,
        unidad: "gr"
      },
      {
        id: 21,
        nombre: "Aceitunas especiadas",
        precio: 9000,
        cantidad: 250,
        unidad: "gr"
      },
      {
        id: 22,
        nombre: "Porotos especiados",
        precio: 5000,
        cantidad: 300,
        unidad: "gr"
      },
      {
        id: 23,
        nombre: "Pasta de zanahoria",
        precio: 6000,
        cantidad: 300,
        unidad: "gr"
      },
      {
        id: 24,
        nombre: "Pickles de pepinos, remolacha, zanahoria y cebolla",
        precio: 5000,
        cantidad: 300,
        unidad: "gr",
        precioPorUnidad: true
      }
    ]
  },

  {
    id: 5,
    categoria: "Bebidas de la casa",
    productos: [
      {
        id: 25,
        nombre: "Infusiones caseras",
        precio: 4000,
        cantidad: 500,
        unidad: "ml",
        descripcion: "Limonada y jengibre, Hibiscus y frutos rojos, Yerba mate y menta."
      },
      {
        id: 26,
        nombre: "Cervezas artesanales Filidoro",
        precio: 5000,
        cantidad: 473,
        unidad: "ml",
        descripcion: "Lata."
      },
      {
        id: 27,
        nombre: "Vermouth",
        precio: 5000,
        descripcion: "Vaso con hielo."
      },
      {
        id: 28,
        nombre: "Soda / Agua mineral",
        precio: 2500
      },
      {
        id: 29,
        nombre: "Variedad de vinos",
        precio: null,
        precioConsultar: true
      }
    ]
  },

  {
    id: 6,
    categoria: "Postres y café",
    productos: [
      {
        id: 30,
        nombre: "Flan con dulce de leche",
        precio: 6000
      },
      {
        id: 31,
        nombre: "Postre Vigilante",
        precio: 5000,
        descripcion: "Batata o membrillo."
      },
      {
        id: 32,
        nombre: "Café",
        precio: 4000
      },
      {
        id: 33,
        nombre: "Café + Brownie o Masita",
        precio: 7000
      }
    ]
  },

  {
    id: 7,
    categoria: "Productos de almacén",
    productos: [
      {
        id: 34,
        nombre: "Aceites de oliva, yerbas misioneras, especias y más",
        precio: null,
        precioConsultar: true
      }
    ]
  },

  {
    id: 8,
    categoria: "Platos del día",
    productos: [
      {
        id: 35,
        nombre: "Platos del día",
        precio: null,
        precioConsultar: true,
        descripcion: "¡Consultanos!"
      }
    ]
  }
];

export default menuSoldan;
