const letters = {
  original: {
    title: "Para ti, con amor",
    intro: "Entre luces, sueños y un poquito de magia, hay algo que quiero contarte esta Navidad.",
    sections: [
      ["Un recuerdo", "La magia de encontrarte", "Hay personas que convierten los días más sencillos en recuerdos especiales. Desde que estás en mi vida, cada momento tiene un brillo diferente, como las luces que anuncian la Navidad."],
      ["Un deseo", "Mi lugar favorito", "Esta Navidad deseo seguir compartiendo contigo las pequeñas cosas: las risas inesperadas, los abrazos largos y esos instantes que, sin hacer ruido, se quedan para siempre en el corazón."],
      ["Un regalo", "Lo mejor de esta Navidad", "Entre todos los regalos que podría imaginar, el más bonito es tenerte cerca. Gracias por llenar mi mundo de cariño y por hacer que cada día se sienta un poquito más especial."]
    ],
    closing: "Que esta Navidad nos regale muchos momentos más.",
    signature: "Con todo mi amor ♥"
  },
  hombre: {
    title: "Para el hombre que amo",
    intro: "Esta Navidad quiero recordarte lo especial que eres para mí.",
    sections: [
      ["Nuestro recuerdo", "A tu lado", "Me encanta recordar las risas y los momentos tranquilos que hemos compartido. A tu lado, incluso los días más sencillos se convierten en recuerdos que quiero guardar."],
      ["Mi deseo", "Más momentos juntos", "Deseo que esta Navidad nos encuentre cerca, compartiendo abrazos, sueños y nuevas aventuras. Gracias por acompañarme y por ser tú."],
      ["Mi regalo", "Mi corazón para ti", "No hay lazo ni papel que pueda envolver todo el cariño que siento. Mi regalo es seguir eligiéndote y celebrar contigo cada pequeña alegría."]
    ],
    closing: "Feliz Navidad, mi amor. Que sigamos escribiendo nuestra historia.",
    signature: "Siempre con amor ♥"
  },
  mujer: {
    title: "Para la mujer que amo",
    intro: "Entre todas las luces de Navidad, tu sonrisa tiene un brillo especial.",
    sections: [
      ["Nuestro recuerdo", "La alegría de encontrarte", "Cada risa compartida y cada conversación contigo han dejado una huella bonita en mi corazón. Me encanta todo lo que descubrimos cuando estamos juntos."],
      ["Mi deseo", "Sueños a tu lado", "Deseo que esta Navidad nos regale tiempo para abrazarnos, reír y seguir construyendo recuerdos. Gracias por compartir conmigo tu forma única de ver el mundo."],
      ["Mi regalo", "Todo mi cariño", "Quisiera envolver en un regalo todas las razones por las que te quiero. Mientras tanto, te entrego estas palabras y la promesa de cuidar los momentos que compartimos."]
    ],
    closing: "Feliz Navidad, mi amor. Gracias por ser parte de mi vida.",
    signature: "Con todo mi amor ♥"
  },
  nino: {
    title: "Una Navidad mágica para ti",
    intro: "¡Hola, pequeño! Papá Noel tiene un mensaje lleno de alegría para ti.",
    sections: [
      ["Una aventura", "Luces y sorpresas", "La Navidad está llena de luces, cuentos y sorpresas. Imagina a los renos preparándose para viajar mientras los duendes terminan de envolver los regalos."],
      ["Un deseo", "Sigue soñando", "Deseo que nunca te falten juegos, risas y personas que te quieran. Sigue descubriendo el mundo, haciendo preguntas y soñando con grandes aventuras."],
      ["Un regalo", "La magia de compartir", "Los regalos son emocionantes, pero también es bonito compartir una sonrisa, ayudar a alguien o dar un abrazo. ¡Esas pequeñas cosas hacen crecer la magia navideña!"]
    ],
    closing: "¡Que tengas una Navidad llena de diversión y momentos felices!",
    signature: "Con mucho cariño 🎄"
  },
  nina: {
    title: "Una Navidad llena de magia",
    intro: "¡Hola, pequeña! Hay un mensaje navideño muy especial para ti.",
    sections: [
      ["Una aventura", "Una noche especial", "Imagina una noche de estrellas brillantes, renos impacientes y duendes que preparan sus últimas sorpresas. ¡La magia de la Navidad ya está en camino!"],
      ["Un deseo", "Sueña a lo grande", "Deseo que siempre encuentres motivos para reír, aprender y explorar. Que puedas imaginar nuevas aventuras y compartirlas con las personas que te quieren."],
      ["Un regalo", "Un corazón generoso", "Una palabra amable, una sonrisa o un abrazo pueden ser regalos maravillosos. Tu cariño ayuda a que esta Navidad brille todavía más."]
    ],
    closing: "¡Que tu Navidad esté llena de alegría, juegos y lindos recuerdos!",
    signature: "Con mucho cariño 🎄"
  },
  padre: {
    title: "Para ti, papá",
    intro: "Esta Navidad quiero darte las gracias por todo lo que compartimos.",
    sections: [
      ["Un recuerdo", "Momentos que guardo", "Hay recuerdos contigo que siempre me acompañan: conversaciones, risas y momentos cotidianos que con el tiempo se han vuelto muy valiosos para mí."],
      ["Un agradecimiento", "Gracias por estar", "Gracias por tu cariño, por lo que me has enseñado y por las veces que has estado a mi lado. Valoro cada momento que hemos podido compartir."],
      ["Un deseo", "Más tiempo juntos", "Mi deseo para esta Navidad es seguir creando recuerdos contigo, disfrutando de una buena conversación y celebrando las cosas que nos unen."]
    ],
    closing: "Feliz Navidad, papá. Te deseo alegría y mucho cariño.",
    signature: "Con cariño ♥"
  },
  madre: {
    title: "Para ti, mamá",
    intro: "Esta Navidad quiero regalarte unas palabras llenas de gratitud.",
    sections: [
      ["Un recuerdo", "Los momentos contigo", "Guardo con cariño nuestras conversaciones, las risas compartidas y esos momentos sencillos que se han convertido en recuerdos muy especiales."],
      ["Un agradecimiento", "Gracias por tu cariño", "Gracias por acompañarme, por escucharme y por todo lo que hemos aprendido juntos. Tu presencia en mi vida es un regalo que valoro profundamente."],
      ["Un deseo", "Una Navidad para celebrar", "Deseo que estas fiestas te traigan momentos de tranquilidad y alegría, y que podamos seguir compartiendo abrazos y creando nuevos recuerdos."]
    ],
    closing: "Feliz Navidad, mamá. Espero que sientas todo el cariño que te tengo.",
    signature: "Con cariño ♥"
  },
  familiar: {
    title: "Para alguien de mi familia",
    intro: "La Navidad es una hermosa ocasión para celebrar los lazos que nos unen.",
    sections: [
      ["Un recuerdo", "Historias compartidas", "Nuestra familia guarda historias, encuentros y risas que forman parte de quienes somos. Me alegra que tú seas parte de esos recuerdos."],
      ["Un agradecimiento", "La alegría de tenerte", "Gracias por el cariño y los momentos que hemos compartido. Ya sea que estemos cerca o lejos, te llevo presente en estas fechas."],
      ["Un deseo", "Nuevos recuerdos", "Deseo que esta Navidad te regale tranquilidad y alegría, y que el próximo año nos dé nuevas oportunidades para encontrarnos y compartir."]
    ],
    closing: "Feliz Navidad. Te envío un abrazo lleno de cariño.",
    signature: "Con cariño ♥"
  }
};
