/**
 * JEBC PHARMA — CORE APPLICATION & GSAP ANIMATION ENGINE
 * Cross-page shared state, cart synchronizer, drawer & order checkout
 */

(function(window, document) {
  "use strict";

  /* ================= CONFIGURATION ================= */
  var CONFIG = {
    ORDER_EMAIL: "ventas@jebcpharma.com",
    DIRECT_SEND: true,
    WHATSAPP_NUMBER: "", // Agregue el número corporativo ej "584144415858" para habilitar WhatsApp directo
    SITE_URL: "https://jebcpharma.com/"
  };

  /* ================= COMPLETE PHARMACEUTICAL CATALOG ================= */
  var IMG_PREFIX = "https://jebcpharma.com/wp-content/uploads/";
  var PRODUCTS = [
    {
      id: "acido-folico-5mg-tableta",
      slug: "acido-folico-5mg-tableta",
      name: "Ácido Fólico 5 mg",
      generic: "Ácido Fólico 5 mg",
      cat: "Vitamínicos",
      pres: "Tabletas de 5 mg · Caja de 100",
      packaging: "Caja de 100 tabletas · Bulto de 162 cajas",
      route: "Oral",
      storage: "Almacenar a menos de 30 °C en lugar seco",
      desc: "Ácido Fólico Tabletas de 5 mg indicado en la prevención y tratamiento de estados carenciales de folatos y suplementación preconcepcional.",
      img: IMG_PREFIX + "2025/10/Acido-Folico-5mg-Tableta-01.jpg"
    },
    {
      id: "albumina-humana-100-ml",
      slug: "albumina-humana-100-ml",
      name: "Alburel™ Albúmina Humana 100 ml",
      generic: "Albúmina Humana Solución BP 100 ml (20%)",
      cat: "Plasmáticos",
      pres: "Solución 20% para uso I.V. 20 g / 100 ml",
      packaging: "Caja de 1 vial · Bulto de 40 cajas",
      route: "Intravenoso (I.V.)",
      storage: "Conservar entre 2 °C y 8 °C (Cadena de frío)",
      desc: "Alburel™ Albúmina Humana Solución BP 100 ml al 20% para infusión intravenosa. Expansor plasmático para choque hipovolémico, hipoalbuminemia y procedimientos quirúrgicos.",
      img: IMG_PREFIX + "2025/10/Albumina-Humana-100-ml-01.jpg"
    },
    {
      id: "albumina-humana-50-ml",
      slug: "albumina-humana-50-ml",
      name: "Alburel™ Albúmina Humana 50 ml",
      generic: "Albúmina Humana Solución BP 50 ml (20%)",
      cat: "Plasmáticos",
      pres: "Solución 20% para uso I.V. 10 g / 50 ml",
      packaging: "Caja de 1 vial · Bulto de 84 cajas",
      route: "Intravenoso (I.V.)",
      storage: "Conservar entre 2 °C y 8 °C (Cadena de frío)",
      desc: "Alburel™ Albúmina Humana Solución BP 50 ml al 20% para uso I.V. Derivado plasmático de alta pureza con estrictos controles de bioseguridad viral.",
      img: IMG_PREFIX + "2025/10/Albumina-Humana-50-ml-01.jpg"
    },
    {
      id: "clindamicina",
      slug: "clindamicina",
      name: "Clindamicina Inyectable 600 mg",
      generic: "Clindamicina Fosfato BP 600 mg / 4 ml",
      cat: "Antibióticos",
      pres: "Solución inyectable · Caja con 5 ampollas",
      packaging: "Caja de 5 ampollas · Bulto de 1.000 cajas",
      route: "Intramuscular (I.M.) / Intravenoso (I.V.)",
      storage: "Conservar a temperatura ambiente inferior a 30 °C",
      desc: "Clindamicina inyectable 600 mg / 4 ml. Antibiótico lincosamida de amplio espectro contra bacterias anaerobias y cocos grampositivos susceptibles.",
      img: IMG_PREFIX + "2025/10/Clindamicina-01.jpg"
    },
    {
      id: "immonurel-inmunoglobulina-100ml",
      slug: "immonurel-inmunoglobulina-100ml",
      name: "IMMUNOREL® Inmunoglobulina 100 ml",
      generic: "Inmunoglobulina Normal Humana IV 5%",
      cat: "Plasmáticos",
      pres: "Solución al 5% para infusión I.V. · 100 ml",
      packaging: "Caja de 1 ampolla/frasco 100 ml · Bulto de 40 cajas",
      route: "Infusión Intravenosa (I.V.)",
      storage: "Refrigeración entre 2 °C y 8 °C · Proteger de la luz",
      desc: "IMMUNOREL® Inmunoglobulina Normal Humana de administración I.V. Terapia de reemplazo en inmunodeficiencias y modulador inmune en patologías autoinmunes complejas.",
      img: IMG_PREFIX + "2025/10/IMMONUREL-INMUNOGLOBULINA-100ml-01.jpg"
    },
    {
      id: "leboclav-amoxicilina-acido-clavulanico-600mg-42-9mg-5ml-suspension-oral",
      slug: "leboclav-amoxicilina-acido-clavulanico-600mg-42-9mg-5ml-suspension-oral",
      name: "LEBOCLAV Suspensión Oral",
      generic: "Amoxicilina + Ácido Clavulánico 600 mg + 42.9 mg / 5 ml",
      cat: "Antibióticos",
      pres: "Frasco con polvo para suspensión 60 ml",
      packaging: "Caja individual 1 unidad de 60 ml · Bulto de 200 unidades",
      route: "Oral",
      storage: "Polvo < 25 °C · Reconstituido en refrigeración (2-8 °C) por 7 días",
      desc: "LEBOCLAV Amoxicilina 600 mg con Ácido Clavulánico 42.9 mg en suspensión oral pediátrica de alta concentración para infecciones respiratorias resistentes.",
      img: IMG_PREFIX + "2025/12/LEBOCLAV-600mg-01.jpg"
    },
    {
      id: "lebofavir-tabletas-200mg",
      slug: "lebofavir-tabletas-200mg",
      name: "LEBOFAVIR 200 mg",
      generic: "Favipiravir Tabletas 200 mg",
      cat: "Antibióticos",
      pres: "Caja con 30 tabletas recubiertas",
      packaging: "Caja de 30 tabletas · Bulto de 352 cajas",
      route: "Oral",
      storage: "Almacenar a menos de 30 °C en lugar seco",
      desc: "LEBOFAVIR Favipiravir 200 mg tabletas. Antiviral inhibidor selectivo de la ARN polimerasa dependiente de ARN viral para protocolos clínicos especializados.",
      img: IMG_PREFIX + "2025/10/LEBOFAVIR-Tabletas-200mg-01.jpg"
    },
    {
      id: "lebofen-acetaminofen-jarabe-180mg-5ml",
      slug: "lebofen-acetaminofen-jarabe-180mg-5ml",
      name: "LEBOFEN Jarabe 120 ml",
      generic: "Acetaminofén Jarabe 180 mg / 5 ml",
      cat: "Analgésicos",
      pres: "Frasco jarabe de 120 ml",
      packaging: "Caja individual 1 unidad de 120 ml · Bulto de 100 unidades",
      route: "Oral",
      storage: "Conservar a temperatura ambiente no mayor a 30 °C",
      desc: "LEBOFEN Acetaminofén jarabe 180 mg / 5 ml. Antipirético y analgésico de primera línea en pediatría y medicina general.",
      img: IMG_PREFIX + "2025/12/LEBOFEN-Acetaminofen-Jarabe-180mg-5ml-01.jpg"
    },
    {
      id: "lebofeno-ibuprofeno-jarabe-100mg-5ml",
      slug: "lebofeno-ibuprofeno-jarabe-100mg-5ml",
      name: "LEBOFENO Jarabe 120 ml",
      generic: "Ibuprofeno Jarabe 100 mg / 5 ml",
      cat: "Analgésicos",
      pres: "Frasco jarabe de 120 ml",
      packaging: "Caja individual 1 unidad de 120 ml · Bulto de 100 unidades",
      route: "Oral",
      storage: "Proteger de la luz directa y calor excesivo (< 30 °C)",
      desc: "LEBOFENO Ibuprofeno 100 mg / 5 ml jarabe. Antiinflamatorio no esteroideo (AINE), analgésico y antipirético de rápida acción en suspensión homogénea.",
      img: IMG_PREFIX + "2025/12/LEBOFENO-Ibuprofeno-Jarabe-100mg-5ml-01.jpg"
    },
    {
      id: "leboflox-levofloxacina-100ml",
      slug: "leboflox-levofloxacina-100ml",
      name: "LEBOFLOX Infusión IV 100 ml",
      generic: "Levofloxacina 500 mg / 100 ml",
      cat: "Antibióticos",
      pres: "Infusión I.V. estéril · Frasco 100 ml",
      packaging: "Caja de 1 frasco de 100 ml · Bulto de 60 frascos",
      route: "Infusión Intravenosa (I.V.)",
      storage: "Conservar a menos de 25 °C · Proteger de la luz",
      desc: "LEBOFLOX Levofloxacina 500 mg en 100 ml solución inyectable lista para infusión. Fluoroquinolona de amplio espectro para infecciones nosocomiales y comunitarias severas.",
      img: IMG_PREFIX + "2025/10/LEBOFLOX-LEVOFLOXACINA-100ml-01.jpg"
    },
    {
      id: "lebogut-sutura-cromico-3-0",
      slug: "lebogut-sutura-cromico-3-0",
      name: "LEBOGUT Crómico 3-0",
      generic: "Sutura Catgut Crómico Absorbible USP 3-0",
      cat: "Suturas",
      pres: "Caja × 12 sobres con aguja atraumática",
      packaging: "Caja de 12 sobres · Bulto de 100 cajas",
      route: "Quirúrgico",
      storage: "Almacenar en lugar seco a temperatura ambiente",
      desc: "LEBOGUT Sutura quirúrgica de origen natural absorbible tratada con sales de cromo para una absorción retardada y cierre tisular seguro en cirugía general y ginecología.",
      img: IMG_PREFIX + "2025/10/LEBOGUT-Sutura-Cromico-3.0-01.jpg"
    },
    {
      id: "lebolene-sutura-polipropileno-2-0",
      slug: "lebolene-sutura-polipropileno-2-0",
      name: "LEBOLENE Polipropileno 2-0",
      generic: "Sutura Monofilamento Polipropileno USP 2-0",
      cat: "Suturas",
      pres: "Caja × 12 sobres con aguja quirúrgica",
      packaging: "Caja de 12 sobres · Bulto de 100 cajas",
      route: "Quirúrgico",
      storage: "Mantener en su empaque original esterilizado",
      desc: "LEBOLENE Sutura no absorbible sintética de polipropileno monofilamento. Excelente resistencia a la tracción y mínimo paso tisular ideal para cirugía cardiovascular y plástica.",
      img: IMG_PREFIX + "2025/10/LEBOLENE-Sutura-Polipropileno-2.0-01.jpg"
    },
    {
      id: "lebolon-sutura-nylon-1-0",
      slug: "lebolon-sutura-nylon-1-0",
      name: "LEBOLON Nylon 1-0",
      generic: "Sutura Poliamida Monofilamento (Nylon) USP 1-0",
      cat: "Suturas",
      pres: "Caja × 12 sobres estériles",
      packaging: "Caja de 12 unidades · Bulto de 100 cajas",
      route: "Quirúrgico",
      storage: "Temperatura ambiente en ambiente seco",
      desc: "LEBOLON Sutura de Nylon 1-0 no absorbible con alta fuerza tensil, paso suave y gran seguridad en el nudo.",
      img: IMG_PREFIX + "2025/10/LEBOLON-Sutura-Nylon-1.0-01.jpg"
    },
    {
      id: "lebolon-sutura-nylon-2-0",
      slug: "lebolon-sutura-nylon-2-0",
      name: "LEBOLON Nylon 2-0",
      generic: "Sutura Poliamida Monofilamento (Nylon) USP 2-0",
      cat: "Suturas",
      pres: "Caja × 12 sobres con aguja",
      packaging: "Caja de 12 unidades · Bulto de 100 cajas",
      route: "Quirúrgico",
      storage: "Conservar en empaque original estéril",
      desc: "LEBOLON Nylon 2-0 monofilamento quirúrgico de superficie lisa y mínima reactividad tisular para suturas cutáneas y planos de contención.",
      img: IMG_PREFIX + "2025/10/LEBOLON-Sutura-Nylon-2.0-01.jpg"
    },
    {
      id: "lebolon-sutura-nylon-3-0",
      slug: "lebolon-sutura-nylon-3-0",
      name: "LEBOLON Nylon 3-0",
      generic: "Sutura Poliamida Monofilamento (Nylon) USP 3-0",
      cat: "Suturas",
      pres: "Caja × 12 sobres esterilizados",
      packaging: "Caja de 12 unidades · Bulto de 100 cajas",
      route: "Quirúrgico",
      storage: "Almacenar a temperatura ambiente",
      desc: "LEBOLON Nylon 3-0 monofilamento estéril de precisión para cirugías generales, emergencias y cierre dérmico estético.",
      img: IMG_PREFIX + "2025/10/LEBOLON-Sutura-Nylon-3.0-01.jpg"
    },
    {
      id: "lebopenem-10-viales-1g",
      slug: "lebopenem-10-viales-1g",
      name: "LEBOPENEM 1 g (10 Viales)",
      generic: "Meropenem 1 g Polvo para Solución IV",
      cat: "Antibióticos",
      pres: "Caja con 10 viales de 1 g liofilizado",
      packaging: "Caja de 10 viales · Bulto de 60 cajas",
      route: "Intravenoso (I.V.)",
      storage: "Conservar a menos de 30 °C · Proteger de la humedad",
      desc: "LEBOPENEM Meropenem 1 g. Antibiótico carbapenémico de amplio espectro para infecciones hospitalarias graves, sepsis, neumonías y peritonitis complicadas.",
      img: IMG_PREFIX + "2025/10/LEBOPENEM-10-Viales-1g-01.jpg"
    },
    {
      id: "lebopot-diclofenac-potasico-suspension-oral-1-8mg-ml",
      slug: "lebopot-diclofenac-potasico-suspension-oral-1-8mg-ml",
      name: "LEBOPOT Suspensión 120 ml",
      generic: "Diclofenac Potásico Suspensión Oral 1.8 mg / ml",
      cat: "Analgésicos",
      pres: "Frasco suspensión de 120 ml",
      packaging: "Caja individual 1 unidad de 120 ml · Bulto de 100 unidades",
      route: "Oral",
      storage: "Conservar a menos de 30 °C",
      desc: "LEBOPOT Diclofenac Potásico 1.8 mg/ml en suspensión oral. Rápido alivio del dolor inflamatorio, estados febriles y procesos postquirúrgicos agudos.",
      img: IMG_PREFIX + "2025/12/LEBOPOT-Diclofenac-Potasico-Suspension-Oral-1.8mg-ml-01.jpg"
    },
    {
      id: "leboprazol-omeprazol-40-mg",
      slug: "leboprazol-omeprazol-40-mg",
      name: "LEBOPRAZOL Omeprazol 40 mg",
      generic: "Omeprazol 40 mg Polvo Liofilizado IV",
      cat: "Protector Gástrico",
      pres: "Caja con 50 viales de 40 mg liofilizado",
      packaging: "Caja de 50 viales · Bulto de 20 cajas (1.000 viales)",
      route: "Intravenoso (I.V.)",
      storage: "Conservar por debajo de 25 °C protegido de la luz",
      desc: "LEBOPRAZOL Omeprazol 40 mg en viales liofilizados para infusión intravenosa. Inhibidor de la bomba de protones para hemorragias digestivas altas y profilaxis de úlcera de estrés en UCI.",
      img: IMG_PREFIX + "2025/10/LEBOPRAZOL-Omeprazol-40-mg-01.jpg"
    },
    {
      id: "leborizina-cetirizina-jarabe-5mg-5ml",
      slug: "leborizina-cetirizina-jarabe-5mg-5ml",
      name: "LEBORIZINA Jarabe 60 ml",
      generic: "Cetirizina Jarabe 5 mg / 5 ml",
      cat: "Antialérgicos",
      pres: "Frasco jarabe de 60 ml",
      packaging: "Caja individual 1 unidad de 60 ml · Bulto de 120 unidades",
      route: "Oral",
      storage: "Conservar a temperatura ambiente menor a 30 °C",
      desc: "LEBORIZINA Cetirizina jarabe 5 mg / 5 ml. Antihistamínico de segunda generación para rinitis alérgica, urticaria y conjuntivitis alérgica.",
      img: IMG_PREFIX + "2025/12/LEBORIZINA-Cetirizina-Jarabe-5mg-5ml-01.jpg"
    },
    {
      id: "lebosynth-sutura-poliglactina-vicryl-2-0",
      slug: "lebosynth-sutura-poliglactina-vicryl-2-0",
      name: "LEBOSYNTH Poliglactina (Vicryl) 2-0",
      generic: "Sutura Poliglactina 910 Sintética Absorbible USP 2-0",
      cat: "Suturas",
      pres: "Caja × 12 sobres con aguja quirúrgica",
      packaging: "Caja de 12 sobres · Bulto de 100 cajas",
      route: "Quirúrgico",
      storage: "Mantener en empaque cerrado y protegido de la humedad",
      desc: "LEBOSYNTH Sutura sintética absorbible trenzada y recubierta de Poliglactina 910. Absorción predecible por hidrólisis con excelente maleabilidad y fijación de nudos.",
      img: IMG_PREFIX + "2025/10/LEBOSYNTH-Sutura-Poliglactina-Vicryl-2.0-01.jpg"
    },
    {
      id: "lebotadina-desloratadina-jarabe-0-5mg-m",
      slug: "lebotadina-desloratadina-jarabe-0-5mg-m",
      name: "LEBOTADINA Jarabe 60 ml",
      generic: "Desloratadina Jarabe 0.5 mg / ml",
      cat: "Antialérgicos",
      pres: "Frasco jarabe de 60 ml",
      packaging: "Caja individual 1 unidad de 60 ml · Bulto de 120 unidades",
      route: "Oral",
      storage: "Almacenar a menos de 30 °C en lugar fresco",
      desc: "LEBOTADINA Desloratadina 0.5 mg/ml. Antihistamínico no sedante de acción prolongada 24 horas para síntomas alérgicos en adultos y niños.",
      img: IMG_PREFIX + "2025/12/LEBOTADINA-Desloratadina-Jarabe-0.5mg-ml-01.jpg"
    },
    {
      id: "leboxilo-cefadroxilo-suspension-oral-250mg-5ml",
      slug: "leboxilo-cefadroxilo-suspension-oral-250mg-5ml",
      name: "LEBOXILO Suspensión 60 ml",
      generic: "Cefadroxilo Suspensión Oral 250 mg / 5 ml",
      cat: "Antibióticos",
      pres: "Frasco polvo para suspensión de 60 ml",
      packaging: "Caja individual 1 unidad de 60 ml · Bulto de 200 unidades",
      route: "Oral",
      storage: "Polvo < 25 °C · Suspensión reconstituida refrigerada por 14 días",
      desc: "LEBOXILO Cefadroxilo 250 mg / 5 ml. Cefalosporina de primera generación para infecciones del tracto respiratorio, piel y tejidos blandos.",
      img: IMG_PREFIX + "2025/12/LEBOXILO-Cefadroxilo-Suspension-Oral-250mg-5ml-01.jpg"
    },
    {
      id: "leboxime-cefixime-suspension-oral-100mg-5ml",
      slug: "leboxime-cefixime-suspension-oral-100mg-5ml",
      name: "LEBOXIME Suspensión 30 ml",
      generic: "Cefixima Suspensión Oral 100 mg / 5 ml",
      cat: "Antibióticos",
      pres: "Frasco polvo para suspensión 30 ml",
      packaging: "Caja individual 1 unidad de 30 ml · Bulto de 200 unidades",
      route: "Oral",
      storage: "Polvo a < 25 °C · Reconstituido a temperatura ambiente o refrigerado",
      desc: "LEBOXIME Cefixima 100 mg / 5 ml en suspensión oral. Cefalosporina de tercera generación de alta biodisponibilidad para otitis media, faringitis y vías urinarias.",
      img: IMG_PREFIX + "2025/12/LEBOXIME-Cefixime-Suspension-Oral-100mg-5ml-01.jpg"
    },
    {
      id: "leboxina-bromexina-jarabe-8mg-5ml",
      slug: "leboxina-bromexina-jarabe-8mg-5ml",
      name: "LEBOXINA Jarabe 120 ml",
      generic: "Bromhexina Jarabe 8 mg / 5 ml",
      cat: "Mucolíticos y Expectorantes",
      pres: "Frasco jarabe de 120 ml",
      packaging: "Caja individual 1 unidad de 120 ml · Bulto de 100 unidades",
      route: "Oral",
      storage: "Conservar a temperatura ambiente inferior a 30 °C",
      desc: "LEBOXINA Bromhexina 8 mg / 5 ml jarabe mucolítico. Facilita la expectoración y fluidez de secreciones bronquiales en afecciones respiratorias agudas y crónicas.",
      img: IMG_PREFIX + "2025/12/LEBOXINA-Bromexina-Jarabe-8mg-5ml-01.jpg"
    },
    {
      id: "leboxol-ambroxol-jarabe-30mg-5ml",
      slug: "leboxol-ambroxol-jarabe-30mg-5ml",
      name: "LEBOXOL Jarabe 120 ml",
      generic: "Ambroxol Jarabe 30 mg / 5 ml",
      cat: "Mucolíticos y Expectorantes",
      pres: "Frasco jarabe de 120 ml",
      packaging: "Caja individual 1 unidad de 120 ml · Bulto de 100 unidades",
      route: "Oral",
      storage: "Conservar por debajo de 30 °C en lugar seco",
      desc: "LEBOXOL Ambroxol 30 mg / 5 ml. Mucolítico y surfactante respiratorio que promueve la eliminación del moco bronquial y descongestión respiratoria.",
      img: IMG_PREFIX + "2025/12/LEBOXOL-Ambroxol-Jarabe-30mg-5ml-01.jpg"
    },
    {
      id: "leboxona-ceftriaxona-sodica-1g",
      slug: "leboxona-ceftriaxona-sodica-1g",
      name: "LEBOXONA 1 g (50 Viales)",
      generic: "Ceftriaxona Sódica 1 g Polvo para Inyección USP",
      cat: "Antibióticos",
      pres: "Caja con 50 viales de 1 g para I.M. / I.V.",
      packaging: "Caja de 50 viales · Bulto de 20 cajas (1.000 viales)",
      route: "Intramuscular (I.M.) / Intravenoso (I.V.)",
      storage: "Conservar por debajo de 25 °C en lugar seco y protegido de la luz",
      desc: "LEBOXONA Ceftriaxona Sódica 1 g estéril para reconstituir. Cefalosporina de tercera generación de amplia utilización hospitalaria e institucional.",
      img: IMG_PREFIX + "2025/10/LEBOXONA-Ceftriaxona-Sodica-1g-01.jpg"
    },
    {
      id: "metilergometrina-inyeccion-0-2mg",
      slug: "metilergometrina-inyeccion-0-2mg",
      name: "Metilergometrina Inyección 0.2 mg",
      generic: "Maleato de Metilergonovina USP 0.2 mg / 1 ml",
      cat: "Uterotónicos",
      pres: "Caja de 10 ampollas de 1 ml",
      packaging: "Caja de 10 ampollas · Bulto de 1.000 cajas",
      route: "Intramuscular (I.M.) / I.V. Lento",
      storage: "Refrigeración entre 2 °C y 8 °C · Proteger de la luz",
      desc: "Metilergometrina 0.2 mg / ml ampolla inyectable. Uterotónico oxitócico para el manejo activo del tercer período del parto y control de hemorragias posparto.",
      img: IMG_PREFIX + "2025/10/Metilergometrina-Inyeccion-0.2mg-01.jpg"
    },
    {
      id: "paracetamol-infusion-100ml",
      slug: "paracetamol-infusion-100ml",
      name: "PARACETAMOL Infusión IV 100 ml",
      generic: "Paracetamol Infusión 1000 mg / 100 ml (10 mg/ml)",
      cat: "Analgésicos",
      pres: "Frasco infusión 100 ml listo para uso",
      packaging: "Frasco de 100 ml · Bulto de 100 unidades",
      route: "Infusión Intravenosa (I.V.)",
      storage: "Conservar por debajo de 30 °C · No refrigerar ni congelar",
      desc: "PARACETAMOL 1000 mg / 100 ml solución para infusión intravenosa no pirogénica. Analgésico y antipirético hospitalario de acción rápida en postoperatorio y dolor moderado a severo.",
      img: IMG_PREFIX + "2025/10/PARACETAMOL-Infusion-100ml-01.jpg"
    },
    {
      id: "propofil-infusion-inyectable-20ml",
      slug: "propofil-infusion-inyectable-20ml",
      name: "PROPOFOL Infusión 20 ml",
      generic: "Propofol Emulsión Inyectable USP 1% (200 mg / 20 ml)",
      cat: "Anestésicos",
      pres: "Paquete de 20 ampollas de 20 ml",
      packaging: "Paquete de 20 ampollas · Bulto de 20 paquetes (400 ampollas)",
      route: "Intravenoso (I.V.)",
      storage: "Conservar entre 2 °C y 25 °C · No congelar",
      desc: "PROPOFOL Lipuro 1% (200 mg / 20 ml) emulsión estéril de acción ultracorta para inducción y mantenimiento de la anestesia general y sedación en cuidados intensivos.",
      img: IMG_PREFIX + "2025/10/PROPOFIL-Infusion-INyectable-20ml-01.jpg"
    },
    {
      id: "rocuronio-bromuro",
      slug: "rocuronio-bromuro",
      name: "BROMURONIO Rocuronio 50 mg",
      generic: "Bromuro de Rocuronio 50 mg / 5 ml",
      cat: "Anestésicos",
      pres: "Caja con 2 viales de 5 ml",
      packaging: "Caja de 2 viales · Bulto de 75 cajas",
      route: "Intravenoso (I.V.)",
      storage: "Conservar entre 2 °C y 8 °C (Cadena de frío)",
      desc: "BROMURONIO Bromuro de Rocuronio 50 mg / 5 ml. Relajante neuromuscular no despolarizante de inicio rápido para intubación traqueal y procedimientos quirúrgicos.",
      img: IMG_PREFIX + "2025/10/Bromuronio-Rocuronio-Bromuro-50mg-5-mL-01.jpg"
    },
    {
      id: "sulfato-ferroso-tabletas-20mg",
      slug: "sulfato-ferroso-tabletas-20mg",
      name: "Sulfato Ferroso 200 mg",
      generic: "Sulfato Ferroso Tabletas de 200 mg",
      cat: "Vitamínicos",
      pres: "Caja con 100 tabletas",
      packaging: "Caja de 100 tabletas · Bulto de 300 cajas",
      route: "Oral",
      storage: "Almacenar en lugar fresco y seco por debajo de 30 °C",
      desc: "Sulfato Ferroso 200 mg tabletas. Antianémico esencial para profilaxis y tratamiento de anemia por deficiencia de hierro en adultos y gestantes.",
      img: IMG_PREFIX + "2025/10/Sulfato-Ferroso-Tabletas-20mg-01.jpg"
    }
  ];

  var CATEGORIES = [
    "Analgésicos",
    "Antibióticos",
    "Anestésicos",
    "Antialérgicos",
    "Antipirético",
    "Jarabes",
    "Mucolíticos y Expectorantes",
    "Plasmáticos",
    "Protector Gástrico",
    "Suturas",
    "Uterotónicos",
    "Vasoconstrictores",
    "Vitamínicos"
  ];

  /* ================= UTILITY HELPERS ================= */
  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }
  
  var store = {
    get: function(k) { try { return JSON.parse(localStorage.getItem(k)); } catch(e) { return null; } },
    set: function(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} }
  };

  function getProductById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id || PRODUCTS[i].slug === id) return PRODUCTS[i];
    }
    return null;
  }

  function getProductURL(p) {
    return (window.JEBC_BASE || "") + "producto/" + p.slug + "/";
  }

  function phFor(p) {
    var s = ((p.pres || "") + " " + (p.desc || "")).toLowerCase();
    if (s.indexOf("ampolla") > -1) return "ph-ampolla";
    if (s.indexOf("caja") > -1 || s.indexOf("sutura") > -1) return "ph-caja";
    if (s.indexOf("vial") > -1) return "ph-vial";
    return "ph-frasco";
  }

  /* ================= STATE ================= */
  var cart = store.get("jebc_cart") || {}; // {productId: qty}
  var activeCat = "Todos";
  var searchTerm = "";
  var lastOrder = null;

  /* ================= TOAST NOTIFICATIONS ================= */
  function toast(msg) {
    var zone = $("#toastZone");
    if (!zone) {
      zone = document.createElement("div");
      zone.id = "toastZone";
      zone.className = "toast-zone";
      zone.setAttribute("aria-live", "polite");
      document.body.appendChild(zone);
    }
    var t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="m4.5 12.5 5 5 10-11"/></svg><span>' + esc(msg) + '</span>';
    zone.appendChild(t);
    setTimeout(function() {
      t.classList.add("out");
      setTimeout(function() {
        if (t.parentNode) t.parentNode.removeChild(t);
      }, 320);
    }, 2800);
  }

  /* ================= CART OPERATIONS ================= */
  function cartLines() { return Object.keys(cart).length; }
  function cartUnits() {
    var n = 0;
    for (var k in cart) n += cart[k];
    return n;
  }

  function updateBadge(bump) {
    var els = $all(".cart-count, #cartCount");
    var count = cartUnits();
    els.forEach(function(el) {
      el.textContent = String(count);
      if (bump) {
        el.classList.remove("pop");
        void el.offsetWidth;
        el.classList.add("pop");
      }
    });
  }

  function addToCart(id, qty) {
    qty = Math.max(1, Math.min(9999, parseInt(qty, 10) || 1));
    cart[id] = (cart[id] || 0) + qty;
    store.set("jebc_cart", cart);
    var p = getProductById(id);
    toast((p ? p.name : "Producto") + " agregado al pedido (" + qty + " un.)");
    updateBadge(true);
    renderDrawer();
  }

  function setQty(id, qty) {
    qty = parseInt(qty, 10) || 0;
    if (qty <= 0) {
      delete cart[id];
    } else {
      cart[id] = Math.min(9999, qty);
    }
    store.set("jebc_cart", cart);
    updateBadge();
    renderDrawer();
  }

  function clearCart() {
    cart = {};
    store.set("jebc_cart", cart);
    updateBadge();
    renderDrawer();
  }

  /* ================= DRAWER RENDERER ================= */
  function renderDrawer() {
    var body = $("#drawerBody"), foot = $("#drawerFoot");
    if (!body) return;
    var ids = Object.keys(cart);
    var dc = $("#drawerCount");
    if (dc) dc.textContent = ids.length ? ("· " + ids.length + (ids.length === 1 ? " renglón" : " renglones")) : "";

    if (!ids.length) {
      body.innerHTML = '<div class="d-empty"><svg class="ic" aria-hidden="true"><use href="#i-cart"/></svg>' +
        '<b>Su pedido está vacío</b>Explore el catálogo y seleccione los productos para conformar su orden institucional.</div>';
      if (foot) foot.style.display = "none";
      return;
    }
    if (foot) foot.style.display = "";

    var html = "";
    for (var i = 0; i < ids.length; i++) {
      var p = getProductById(ids[i]);
      if (!p) continue;
      var thumb = p.img
        ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.outerHTML=\'<svg class=&quot;ph&quot;><use href=&quot;#' + phFor(p) + '&quot;/></svg>\'">'
        : '<svg class="ph" aria-hidden="true"><use href="#' + phFor(p) + '"/></svg>';

      html += '<div class="cd-item" data-id="' + esc(p.id) + '">'
        + '<div class="cd-thumb">' + thumb + '</div>'
        + '<div class="cd-info"><b>' + esc(p.name) + '</b><span>' + esc(p.generic) + '<br>' + esc(p.pres) + '</span></div>'
        + '<div class="cd-side">'
        + '<div class="qty"><button type="button" data-dq="-1" aria-label="Restar">−</button>'
        + '<input type="number" value="' + cart[p.id] + '" min="0" max="9999" aria-label="Cantidad">'
        + '<button type="button" data-dq="1" aria-label="Sumar">+</button></div>'
        + '<button class="cd-remove" data-remove="' + esc(p.id) + '"><svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M9 7V5h6v2m-8 0 1 13h8l1-13"/></svg>Quitar</button>'
        + '</div></div>';
    }
    body.innerHTML = html;
    var sl = $("#sumLines"), su = $("#sumUnits");
    if (sl) sl.textContent = String(cartLines());
    if (su) su.textContent = String(cartUnits());
  }

  /* ================= MODAL & DRAWER OPEN / CLOSE ================= */
  function lock(v) { document.body.classList.toggle("locked", v); }

  function openDrawer() {
    renderDrawer();
    var overlay = $("#overlay"), drawer = $("#drawer");
    if (overlay) overlay.classList.add("show");
    if (drawer) drawer.classList.add("open");
    lock(true);
  }

  function closeDrawer() {
    var drawer = $("#drawer"), checkout = $("#checkout"), overlay = $("#overlay");
    if (drawer) drawer.classList.remove("open");
    if (checkout && !checkout.classList.contains("show") && overlay) {
      overlay.classList.remove("show");
      lock(false);
    }
  }

  function openCheckout() {
    if (!cartLines()) {
      openDrawer();
      toast("Agregue productos a su orden para continuar");
      return;
    }
    closeDrawer();
    var cm = $("#checkoutMain"), cv = $("#confirmView"), checkout = $("#checkout"), overlay = $("#overlay");
    if (cm) cm.style.display = "";
    if (cv) cv.classList.remove("show");
    renderCheckoutSummary();
    if (overlay) overlay.classList.add("show");
    if (checkout) checkout.classList.add("show");
    lock(true);
    var f = $("#fInst");
    if (f) try { f.focus(); } catch(e) {}
  }

  function closeCheckout() {
    var checkout = $("#checkout"), overlay = $("#overlay");
    if (checkout) checkout.classList.remove("show");
    if (overlay) overlay.classList.remove("show");
    lock(false);
  }

  function renderCheckoutSummary() {
    var box = $("#mcItems"), ids = Object.keys(cart), html = "";
    for (var i = 0; i < ids.length; i++) {
      var p = getProductById(ids[i]);
      if (!p) continue;
      html += '<div class="mc-item"><b>' + esc(p.name) + ' · ' + esc(p.generic) + '</b><span>× ' + cart[p.id] + '</span></div>';
    }
    if (box) box.innerHTML = html;
    var ml = $("#mcLines"), mu = $("#mcUnits"), mo = $("#mcOrderNo");
    if (ml) ml.textContent = String(cartLines());
    if (mu) mu.textContent = String(cartUnits());
    if (mo) mo.textContent = nextOrderId(false);
  }

  /* ================= ORDER GENERATOR & SUBMITTER ================= */
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  var pendingOrderId = null;

  function nextOrderId(commit) {
    if (!pendingOrderId) {
      var d = new Date();
      var rnd = Math.floor(1000 + Math.random() * 9000);
      pendingOrderId = "JEBC-" + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + rnd;
    }
    var id = pendingOrderId;
    if (commit) pendingOrderId = null;
    return id;
  }

  function orderText(data) {
    var d = new Date();
    var L = [];
    L.push("==========================================");
    L.push("  ORDEN DE REQUERIMIENTOS — JEBC PHARMA");
    L.push("==========================================");
    L.push("N.º de orden: " + data.id);
    L.push("Fecha: " + pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()));
    L.push("------------------------------------------");
    L.push("DATOS DE LA INSTITUCIÓN");
    L.push("Institución / Razón Social: " + data.inst);
    if (data.rif) L.push("RIF: " + data.rif);
    L.push("Persona de Contacto: " + data.name);
    L.push("Correo Corporativo: " + data.email);
    L.push("Teléfono / WhatsApp: " + data.phone);
    if (data.addr) L.push("Dirección de Entrega: " + data.addr);
    L.push("------------------------------------------");
    L.push("PRODUCTOS SOLICITADOS");
    var i = 1;
    for (var k in cart) {
      var p = getProductById(k);
      if (!p) continue;
      L.push(i + ". " + p.name + " (" + p.generic + ") — Cantidad: " + cart[k] + " un.");
      if (p.packaging) L.push("   Presentación: " + p.packaging);
      i++;
    }
    L.push("------------------------------------------");
    L.push("Renglones: " + cartLines() + " | Unidades Totales: " + cartUnits());
    if (data.notes) L.push("Observaciones / Condiciones: " + data.notes);
    L.push("");
    L.push("Orden formal generada desde jebcpharma.com");
    return L.join("\n");
  }

  function validateForm() {
    var ok = true;
    ["fInst", "fName", "fEmail", "fPhone"].forEach(function(id) {
      var el = $("#" + id);
      if (!el) return;
      var v = (el.value || "").trim();
      var valid = v.length > 1;
      if (id === "fEmail") valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      el.classList.toggle("err", !valid);
      if (!valid) ok = false;
    });
    return ok;
  }

  function collectData() {
    return {
      id: nextOrderId(true),
      inst: ($("#fInst") ? $("#fInst").value.trim() : ""),
      rif: ($("#fRif") ? $("#fRif").value.trim() : ""),
      name: ($("#fName") ? $("#fName").value.trim() : ""),
      email: ($("#fEmail") ? $("#fEmail").value.trim() : ""),
      phone: ($("#fPhone") ? $("#fPhone").value.trim() : ""),
      addr: ($("#fAddr") ? $("#fAddr").value.trim() : ""),
      notes: ($("#fNotes") ? $("#fNotes").value.trim() : "")
    };
  }

  function directSend(text, data) {
    if (!CONFIG.DIRECT_SEND || typeof fetch !== "function") return Promise.reject(new Error("direct-off"));
    var ctrl = null, signal;
    try {
      ctrl = new AbortController();
      signal = ctrl.signal;
      setTimeout(function() { ctrl.abort(); }, 9000);
    } catch(e) {}
    return fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CONFIG.ORDER_EMAIL), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: signal,
      body: JSON.stringify({
        _subject: "Nueva Orden de Pedido " + data.id + " — " + data.inst,
        _template: "box",
        "N.º de Orden": data.id,
        "Institución": data.inst,
        "RIF": data.rif || "N/A",
        "Persona de Contacto": data.name,
        "Correo de Contacto": data.email,
        "Teléfono": data.phone,
        "Dirección de Despacho": data.addr || "N/A",
        "Detalle de la Orden": text
      })
    }).then(function(r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  function mailtoSend(text, data) {
    var subject = "Nueva Orden " + data.id + " — " + data.inst;
    var href = "mailto:" + CONFIG.ORDER_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
    try { window.location.href = href; } catch(e) {}
  }

  function showConfirmation(data, isDirect) {
    lastOrder = orderText(data);
    var cm = $("#checkoutMain"), cv = $("#confirmView");
    if (cm) cm.style.display = "none";
    if (cv) {
      var on = $("#confirmOrderNo"), msg = $("#confirmMsg"), wa = $("#waOrder");
      if (on) on.textContent = data.id;
      if (msg) {
        msg.textContent = isDirect
          ? "Su orden fue transmitida directamente a nuestra gerencia comercial. En breve nos comunicaremos para coordinar lote, factura proforma y despacho."
          : "Se ha preparado el mensaje en su cliente de correo listo para enviar a " + CONFIG.ORDER_EMAIL + ".";
      }
      if (wa) {
        if (CONFIG.WHATSAPP_NUMBER) {
          wa.style.display = "";
          wa.href = "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lastOrder);
        } else {
          wa.style.display = "none";
        }
      }
      cv.classList.add("show");
    }
    clearCart();
  }

  function submitOrder() {
    if (!validateForm()) {
      toast("Por favor complete los campos obligatorios (*)");
      return;
    }
    var btn = $("#sendOrder");
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = "Enviando requerimiento…";
    }
    var data = collectData();
    var text = orderText(data);

    directSend(text, data)
      .then(function() {
        showConfirmation(data, true);
      })
      .catch(function() {
        mailtoSend(text, data);
        showConfirmation(data, false);
      })
      .then(function() {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="m3 11 18-8-8 18-2.5-7.5Z"/></svg> Enviar orden';
        }
      });
  }

  /* ================= GSAP ANIMATIONS & ENTRANCE ================= */
  function initGSAP() {
    if (typeof gsap !== "undefined") {
      try {
        if (typeof ScrollTrigger !== "undefined") {
          gsap.registerPlugin(ScrollTrigger);
        }

        // Animate Header
        gsap.from(".header", { y: -20, opacity: 0, duration: 0.8, ease: "power3.out" });

        // Animate Hero Elements
        var heroTitle = $(".hero h1, .page-hero h1");
        if (heroTitle) {
          gsap.from(heroTitle, { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.1 });
        }

        // Animate Product Cards on Scroll
        if (typeof ScrollTrigger !== "undefined") {
          $all(".pc, .cat-card, .step, .q-card, .mv-card").forEach(function(el) {
            gsap.from(el, {
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                toggleActions: "play none none none"
              },
              y: 28,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out"
            });
          });
        }
      } catch(err) {
        console.warn("GSAP init notice:", err);
      }
    }

    // Fallback IntersectionObserver for .reveal elements
    var reveals = $all(".reveal");
    if (typeof IntersectionObserver !== "undefined") {
      var io = new IntersectionObserver(function(entries) {
        entries.forEach(function(en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function(el) { io.observe(el); });
    } else {
      reveals.forEach(function(el) { el.classList.add("in"); });
    }
  }

  /* ================= GLOBAL EVENT LISTENERS ================= */
  function setupEventListeners() {
    document.addEventListener("click", function(e) {
      var t = e.target.closest ? e.target.closest("button, a") : null;
      if (!t) return;

      if (t.id === "cartOpen" || t.hasAttribute("data-open-cart")) {
        e.preventDefault();
        openDrawer();
        return;
      }
      if (t.id === "drawerClose") {
        closeDrawer();
        return;
      }
      if (t.id === "goCheckout") {
        openCheckout();
        return;
      }
      if (t.id === "clearCart") {
        clearCart();
        toast("Su pedido ha sido vaciado");
        return;
      }
      if (t.id === "checkoutClose") {
        closeCheckout();
        return;
      }
      if (t.id === "sendOrder") {
        e.preventDefault();
        submitOrder();
        return;
      }
      if (t.id === "newOrder") {
        closeCheckout();
        return;
      }
      if (t.id === "copyOrder") {
        if (lastOrder) {
          var copyDone = function() { toast("Orden copiada al portapapeles con éxito"); };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(lastOrder).then(copyDone, copyDone);
          } else {
            var ta = document.createElement("textarea");
            ta.value = lastOrder;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); } catch(e){}
            document.body.removeChild(ta);
            copyDone();
          }
        }
        return;
      }
      if (t.id === "burger") {
        var mnav = $("#mNav");
        if (mnav) {
          var isOpen = mnav.classList.toggle("open");
          t.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
        return;
      }
      if (t.closest("#mNav")) {
        var mnav2 = $("#mNav");
        if (mnav2) mnav2.classList.remove("open");
      }

      // Quantity buttons & Add to cart
      var addId = t.getAttribute("data-add");
      if (addId) {
        var card = t.closest(".pc, .sp-details, .single-prod-layout");
        var inp = card ? card.querySelector(".qty input") : null;
        addToCart(addId, inp ? inp.value : 1);
        if (inp) inp.value = 1;
        return;
      }

      var qStep = t.getAttribute("data-q");
      if (qStep) {
        var qtyInput = t.parentNode.querySelector("input");
        if (qtyInput) {
          var curVal = parseInt(qtyInput.value, 10) || 1;
          qtyInput.value = Math.max(1, Math.min(9999, curVal + parseInt(qStep, 10)));
        }
        return;
      }

      var dqStep = t.getAttribute("data-dq");
      if (dqStep) {
        var cItem = t.closest(".cd-item");
        if (cItem) {
          var cId = cItem.getAttribute("data-id");
          setQty(cId, (cart[cId] || 0) + parseInt(dqStep, 10));
        }
        return;
      }

      var remId = t.getAttribute("data-remove");
      if (remId) {
        setQty(remId, 0);
        toast("Producto retirado de su orden");
        return;
      }
    });

    // Inputs inside drawer
    document.addEventListener("input", function(e) {
      var item = e.target.closest ? e.target.closest(".cd-item") : null;
      if (item && e.target.matches("input")) {
        setQty(item.getAttribute("data-id"), e.target.value);
      }
    });

    // Escape Key & Overlay Click
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") {
        var checkout = $("#checkout"), drawer = $("#drawer"), mnav = $("#mNav");
        if (checkout && checkout.classList.contains("show")) closeCheckout();
        else if (drawer && drawer.classList.contains("open")) closeDrawer();
        if (mnav) mnav.classList.remove("open");
      }
    });

    var overlay = $("#overlay");
    if (overlay) {
      overlay.addEventListener("click", function() {
        var checkout = $("#checkout");
        if (checkout && checkout.classList.contains("show")) closeCheckout();
        closeDrawer();
      });
    }

    // Header Scroll Indicator
    window.addEventListener("scroll", function() {
      var h = $("#header");
      if (h) h.classList.toggle("scrolled", (window.scrollY || 0) > 10);
    }, { passive: true });
  }

  /* ================= EXPORT API TO GLOBAL SCOPE ================= */
  window.JEBC = {
    CONFIG: CONFIG,
    PRODUCTS: PRODUCTS,
    CATEGORIES: CATEGORIES,
    cart: cart,
    addToCart: addToCart,
    setQty: setQty,
    clearCart: clearCart,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    openCheckout: openCheckout,
    closeCheckout: closeCheckout,
    toast: toast,
    getProductById: getProductById,
    getProductURL: getProductURL,
    phFor: phFor,
    renderDrawer: renderDrawer,
    updateBadge: updateBadge,
    init: function() {
      updateBadge();
      renderDrawer();
      setupEventListeners();
      initGSAP();
    }
  };

  // Auto initialize on DOMContentLoaded
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.JEBC.init);
  } else {
    window.JEBC.init();
  }

})(window, document);
