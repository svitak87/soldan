
const menuImageModules = import.meta.glob("../images/menu/**/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default"
});

const menuImages = Object.fromEntries(
  Object.entries(menuImageModules).map(([path, url]) => [
    path.replace("../images/menu/", ""),
    url
  ])
);

const getMenuImage = (path) => menuImages[path] ?? null;

const menuSoldan = [
  {
    id: 1,
    category: "Sandwiches",
    notes: [
      "Panes caseros: focaccia o pletzalej",
      "Pan de chipá: $2.000 extra",
      "Agregar una ensalada: $2.500"
    ],
    products: [
      {
        id: 1,
        name: "Sr. Pastrón",
        price: 19000,
        description: "Pastrón, pickles de pepino y mostaza Merlo a la antigua.",
        image: getMenuImage("sandwiches/sr-pastron.png")
      },
      {
        id: 2,
        name: "Hongos del Litoral",
        price: 15000,
        description: "Hongos variados bien dorados con chimichurri suave, lechuga, tomate y queso o hummus.",
        image: getMenuImage("sandwiches/hongos-litoral.png")
      },
      {
        id: 3,
        name: "Vegeta de la Abuela",
        price: 11000,
        description: "Hummus, berenjenas al escabeche y rúcula. Opción con queso gratinado y berenjenas asadas.",
        image: getMenuImage("sandwiches/vegeta-de-la-abuela.png")
      },
      {
        id: 4,
        name: "El Tano",
        price: 14000,
        description: "Mortadela, queso crema enriquecido y pesto especial con semillas de girasol tostadas.",
        image: getMenuImage("sandwiches/el-tano.png")
      },
      {
        id: 5,
        name: "Idishe Mame",
        price: 16000,
        description: "Pechugas de pollo marinadas feteadas, crema de zanahorias y tomillo, pepinos y lechuga.",
        image: getMenuImage("sandwiches/idishe-mame.png")
      },
      {
        id: 6,
        name: "Superclásico",
        price: 10000,
        description: "Jamón seleccionado, rico, natural, queso y nuestra mostaza o kétchup artesanal.",
        image: getMenuImage("sandwiches/superclasico.png")
      }
    ]
  },

  {
    id: 2,
    category: "Platos y ensaladas",
    products: [
      {
        id: 7,
        name: "Sopa Paraguaya",
        price: 10000,
        description: "Acompañada por pickles de la casa y mini ensalada.",
        image: getMenuImage("platos-ensaladas/sopa-paraguaya.png")
      },
      {
        id: 8,
        name: "Caesar del Litoral",
        price: 10000,
        description: "Cubitos de sopa paraguaya, mix de verdes, parmesano, repollo blanco y morado y vinagreta cremosa de alcaparras.",
        extras: [
          { name: "Extra pollo", price: 5000 },
          { name: "Extra hongos", price: 5000 }
        ],
        image: getMenuImage("platos-ensaladas/Caesar-del-Litoral.png")
      },
      {
        id: 9,
        name: "Ensalada de Pastrón",
        price: 17000,
        description: "Trocitos de pastrón, mix de verdes, arroz yamaní, pickles de remolacha, zanahoria, pepino y garbanzos crocantes.",
        image: getMenuImage("platos-ensaladas/ensalada-de-pastron.png")
      },
      {
        id: 10,
        name: "Vegeta",
        price: 13000,
        description: "Garbanzos especiados, champiñones salteados, zanahorias asadas, mix de verdes, tomate cherry, pickles de cebolla y vinagreta a elección.",
        image: getMenuImage("platos-ensaladas/vegeta.png")
      }
    ]
  },

  {
    id: 3,
    category: "Especiales Soldán",
    products: [
      {
        id: 11,
        name: "Picada",
        price: 9000,
        description: "Focaccia acompañada con hummus, pickles a elección, aceitunas, berenjenas en escabeche y garbanzos crocantes.",
        image: getMenuImage("especiales-soldan/picada.png")
      },
      {
        id: 12,
        name: "Empanadas de Pastrón",
        price: 3200,
        unit: "unidad",
        image: getMenuImage("especiales-soldan/empanadas-de-pastron.png")
      },
      {
        id: 13,
        name: "Empanadas de Bondiola",
        price: 3200,
        unit: "unidad",
        image: getMenuImage("especiales-soldan/empanadas-de-bondiola.png")
      },
      {
        id: 14,
        name: "Empanadas de Verdura y Queso",
        price: 3200,
        unit: "unidad",
        description: "Acelga, puerro, queso y ricota.",
        image: getMenuImage("especiales-soldan/empanadas-verdura-queso.png")
      },
      {
        id: 15,
        name: "Empanadas de Hongos, Cebolla y Queso",
        price: 3200,
        unit: "unidad",
        image: getMenuImage("especiales-soldan/empanadas-hongos-cebolla-queso.png")
      },
      {
        id: 16,
        name: "Chipa",
        price: 3500,
        unit: "unidad",
        image: getMenuImage("especiales-soldan/chipa.png")
      },
      {
        id: 17,
        name: "Sopa Paraguaya Intervenida",
        price: 12000,
        description: "Con zanahorias asadas y roquefort, con repollitos de Bruselas y otras variedades.",
        image: getMenuImage("especiales-soldan/sopa-paraguaya-invertida.png")
      }
    ]
  },

  {
    id: 4,
    category: "Porciones",
    products: [
      {
        id: 18,
        name: "Hummus",
        price: 6000,
        quantity: 300,
        unit: "gr",
        image: getMenuImage("porciones/hummus.png")
      },
      {
        id: 19,
        name: "Berenjenas en escabeche",
        price: 7000,
        quantity: 300,
        unit: "gr",
        image: getMenuImage("porciones/berenjenas-escabeche.png")
      },
      {
        id: 20,
        name: "Queso enriquecido con cebolla de verdeo",
        price: 9000,
        quantity: 250,
        unit: "gr",
        image: getMenuImage("porciones/queso-enriquecido-cebolla-verdeo.png")
      },
      {
        id: 21,
        name: "Aceitunas especiadas",
        price: 9000,
        quantity: 250,
        unit: "gr",
        image: getMenuImage("porciones/aceitunas-especiadas.png")
      },
      {
        id: 22,
        name: "Porotos especiados",
        price: 5000,
        quantity: 300,
        unit: "gr",
        image: getMenuImage("porciones/porotos-especiados.png")
      },
      {
        id: 23,
        name: "Pasta de zanahoria",
        price: 6000,
        quantity: 300,
        unit: "gr",
        image: getMenuImage("porciones/pasta-zanahoria.png")
      },
      {
        id: 24,
        name: "Pickles de pepinos, remolacha, zanahoria y cebolla",
        price: 5000,
        quantity: 300,
        unit: "gr",
        pricePerUnit: true,
        image: getMenuImage("porciones/pickles-pepino-remolacha-zanahoria-cebolla.png")
      }
    ]
  },

  {
    id: 5,
    category: "Bebidas de la casa",
    products: [
      {
        id: 25,
        name: "Infusiones caseras",
        price: 4000,
        quantity: 500,
        unit: "ml",
        description: "Limonada y jengibre, Hibiscus y frutos rojos, Yerba mate y menta.",
        image: getMenuImage("bebidas-casa/infusiones-caseras.png")
      },
      {
        id: 26,
        name: "Cervezas artesanales Filidoro",
        price: 5000,
        quantity: 473,
        unit: "ml",
        description: "Lata.",
        image: getMenuImage("bebidas-casa/cervezas-artesanales-filidoro.png")
      },
      {
        id: 27,
        name: "Vermouth",
        price: 5000,
        description: "Vaso con hielo.",
        image: getMenuImage("bebidas-casa/vermouth.png")
      },
      {
        id: 28,
        name: "Soda / Agua mineral",
        price: 2500,
        image: getMenuImage("bebidas-casa/soda-agua-mineral.png")
      },
      {
        id: 29,
        name: "Variedad de vinos",
        price: null,
        priceOnRequest: true,
        image: null
      }
    ]
  },

  {
    id: 6,
    category: "Postres y café",
    products: [
      {
        id: 30,
        name: "Flan con dulce de leche",
        price: 6000,
        image: getMenuImage("postres-cafe/flan-dulce-de-leche.png")
      },
      {
        id: 31,
        name: "Postre Vigilante",
        price: 5000,
        description: "Batata o membrillo.",
        image: getMenuImage("postres-cafe/postre-vigilante.png")
      },
      {
        id: 32,
        name: "Café",
        price: 4000,
        image: getMenuImage("postres-cafe/cafe.png")
      },
      {
        id: 33,
        name: "Café + Brownie o Masita",
        price: 7000,
        image: getMenuImage("postres-cafe/cafe-brownie-masita.png")
      }
    ]
  },

  {
    id: 7,
    category: "Productos de almacén",
    products: [
      {
        id: 34,
        name: "Aceites de oliva, yerbas misioneras, especias y más",
        price: null,
        priceOnRequest: true,
        image: getMenuImage("almacen/aceites-oliva.png")
      }
    ]
  },

  {
    id: 8,
    category: "Platos del día",
    products: [
      {
        id: 35,
        name: "Platos del día",
        price: null,
        priceOnRequest: true,
        description: "¡Consultanos!",
        image: null
      }
    ]
  }
];

export default menuSoldan;
