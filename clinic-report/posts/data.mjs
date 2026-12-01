export const POSTS = [
{ id:"p1", tag:"El botón roto",
  slides:[
   {kind:"hook", lbl:"El problema", h:"De 40 clínicas que revisamos, <em>7 tienen el botón de WhatsApp roto</em> en su anuncio.",
    sub:"Pagan por cada clic. El clic no llega a nadie."},
   {lbl:"Dónde revisarlo", h:"En tu celular.<br>No en la computadora.",
    body:"Abre Instagram o Facebook desde el teléfono y busca tu propio anuncio. O entra al Administrador de anuncios de Meta, elige el anuncio activo y pide la vista previa en celular.",
    note:"El paciente lo ve en un teléfono. Pruébalo donde él lo vive."},
   {lbl:"Qué buscar", h:"Toca el botón como si fueras paciente.",
    list:["Abre WhatsApp y aparece un chat con tu número: está bien.","Abre WhatsApp sin chat, o con el número equivocado: está roto.","Sale una página en blanco o un error: está roto.","Tarda más de 3 segundos: está a medias."],
    note:"Hazlo con el teléfono en datos, no en tu wifi."},
   {lbl:"Cómo se arregla", h:"Se corrige en el anuncio, en 2 minutos.",
    body:"Administrador de anuncios → tu anuncio → Editar → la sección de destino. Borra el número y vuelve a escribirlo con lada. Guarda. <b>Y vuelve a probar el botón después de guardar</b>, porque a veces se rompe justo ahí.",
    note:"Revísalo una vez al mes. Se rompe solo cuando cambias algo del anuncio."}]},

{ id:"p2", tag:"Nadie contesta",
  slides:[
   {kind:"hook", lbl:"El problema", h:"Escribimos como pacientes. <em>6 de cada 10 nunca contestaron</em> en 24 horas.",
    sub:"16 de 26 clínicas. Ni una respuesta."},
   {lbl:"Dónde revisarlo", h:"En tus propios chats.",
    body:"Abre WhatsApp y mira los mensajes de la última semana. Cuenta cuántos siguen sin respuesta y cuánto tardó el primer mensaje en recibir una.",
    note:"Si usas el WhatsApp personal para la clínica, ese ya es el primer hallazgo."},
   {lbl:"Qué buscar", h:"El paciente no espera.<br>Escribe a tres a la vez.",
    list:["Mensajes de la noche o del fin de semana sin contestar.","Más de 1 hora para la primera respuesta.","Nadie definido como responsable del teléfono.","Preguntas de precio que quedaron en visto."],
    note:"Quien contesta primero suele quedarse con la cita."},
   {lbl:"Cómo se arregla", h:"WhatsApp Business.<br>Es gratis.",
    body:"Descárgalo y pasa el número de la clínica ahí. Dentro: <b>Herramientas para la empresa</b> → activa <b>Mensaje de bienvenida</b> (responde solo, al instante), <b>Mensaje de ausencia</b> (dice a qué hora contestan) y <b>Respuestas rápidas</b> (precios y dirección, listos).",
    note:"Y decide quién trae el teléfono y en qué horario. La herramienta no reemplaza eso."}]},

{ id:"p3", tag:"Sin sitio web",
  slides:[
   {kind:"hook", lbl:"El problema", h:"<em>78% no tiene un sitio</em> donde el paciente pueda decidir.",
    sub:"31 de 40 clínicas. Veinticuatro no tienen ninguno."},
   {lbl:"Dónde revisarlo", h:"Ábrelo tú, en datos,<br>sin wifi.",
    body:"Entra a tu propio sitio desde el celular con los datos del teléfono. Si no tienes sitio, busca el nombre de tu clínica en Google y mira qué aparece.",
    note:"Si lo que aparece es solo el perfil de Instagram, el paciente no tiene dónde comparar."},
   {lbl:"Qué buscar", h:"Cinco cosas.<br>Si falta una, se pierde la cita.",
    list:["Abre en menos de 3 segundos.","Dice el precio o un rango. No “cotiza con nosotros”.","Dirección con mapa y horario visible.","Fotos reales del lugar, no de banco de imágenes.","Un botón de WhatsApp que se queda a la vista al bajar."],
    note:"Léelo como si no conocieras la clínica."},
   {lbl:"Cómo se arregla", h:"Una sola página basta.<br>No necesitas más.",
    body:"Empieza gratis con <b>Perfil de Empresa en Google</b>: fotos, horario, dirección, reseñas. Es el mínimo y sale en el buscador. Para la página, algo simple como <b>Carrd</b>, <b>Wix</b> o <b>Squarespace</b> se arma en un día.",
    note:"Hazla pensando en el celular primero. Ahí llega casi todo el tráfico de tus anuncios."}]},

{ id:"p4", tag:"El anuncio en automático",
  slides:[
   {kind:"hook", lbl:"El problema", h:"Encontramos un anuncio corriendo <em>sin tocarse desde octubre de 2024</em>.",
    sub:"Trece meses. Y con el botón roto."},
   {lbl:"Dónde revisarlo", h:"Administrador de anuncios de Meta.",
    body:"Entra a la pestaña de anuncios y agrega dos columnas que casi nadie mira: <b>Frecuencia</b> y <b>Costo por resultado</b>. Luego cambia el periodo a “últimos 30 días” y compáralo con el mes anterior.",
    note:"Es gratis y ya está ahí. Solo hay que abrirlo."},
   {lbl:"Qué buscar", h:"Tres señales de que el anuncio ya se cansó.",
    list:["Frecuencia arriba de 3: la misma gente ya lo vio demasiado.","Costo por resultado más alto que el mes pasado.","El anuncio lleva meses sin cambiar imagen ni texto."],
    note:"Las tres juntas significan que estás pagando más por lo mismo."},
   {lbl:"Cómo se arregla", h:"Cambia el anuncio.<br>No el presupuesto.",
    body:"Subir el presupuesto de un anuncio cansado sube el costo. Lo que lo baja es material nuevo: otra foto, otro primer renglón, otro ángulo del mismo servicio. Déjalo correr dos semanas antes de juzgarlo.",
    note:"Agenda media hora al mes para esto. Es la media hora mejor pagada del mes."}]},

{ id:"p5", tag:"Top 4 factores", foot:"Meridian · Revisión de cinco estudios",
  slides:[
   {kind:"hook", lbl:"Lo que encontramos", h:"Top 4 factores por los que tienes <em>menos pacientes</em> de los que puedes atender.",
    sub:"Cinco estudios publicados. Y los cuatro se arreglan sin gastar en anuncios."},

   {lbl:"Lo que aparece casi en cada estudio", h:"Cuatro hallazgos.<br>Los cuatro se arreglan.",
    stats:[["100%","Tiempo de espera y disponibilidad de cita<span class=\"raw\">22 de 22 estudios</span>"],
           ["100%","Limpieza e información del consultorio<span class=\"raw\">19 de 19 estudios</span>"],
           ["90%","Tiempo en la sala de espera<span class=\"raw\">27 de 30 estudios</span>"],
           ["85%","Reseñas en línea y sitio web<span class=\"raw\">17 de 20 estudios</span>"]],
    note:"Revisiones sistemáticas de 51 y 118 estudios en Europa, Norteamérica y Oceanía."},

   {lbl:"Problema 1 · Cuánto tardas en contestar", h:"El paciente escribe a tres.<br>Agenda con el que contesta.",
    list:["Pon WhatsApp Business y deja un mensaje de bienvenida que conteste solo.","Decide quién trae el teléfono y en qué horario. Por escrito, no de palabra.","Mide cuánto tardas en contestar. Si no lo mides, no lo puedes bajar."],
    note:"Los tres son gratis. El tercero es el que casi nadie sostiene más de dos semanas."},

   {lbl:"Problema 2 · Cómo se ve tu consultorio", h:"Si no lo ve, no lo elige.",
    list:["Haz tu perfil de Google My Business con fotos reales del consultorio.","Sube horario, dirección y qué incluye la consulta. Sin «cotiza con nosotros».","Cambia las fotos cada temporada. Las de hace tres años se notan."],
    note:"El perfil lo haces en una tarde. Mantenerlo al día es lo que se cae."},

   {lbl:"Problema 3 · El tiempo en la sala", h:"Aguanta la espera.<br>No aguanta la sorpresa.",
    list:["Agenda con holgura real, no con lo que te gustaría que durara la consulta.","Avisa por WhatsApp si vas retrasado, antes de que el paciente salga de su casa.","Pregunta al final: «¿cuánto esperaste?». Y apúntalo."],
    note:"Avisar es gratis. Acordarse de avisar todos los días es lo que falla."},

   {lbl:"Problema 4 · Reseñas y sitio", h:"Lo que dicen de ti pesa más que lo que dices tú.",
    list:["Pide la reseña el mismo día, cuando el paciente todavía está contento.","Contesta todas, también las malas. Esas se leen más.","Ten una página, aunque sea una sola, donde el paciente pueda decidir."],
    note:"Pedir reseñas es fácil una vez. Hacerlo cada semana es otra cosa."},

   {kind:"close", lbl:"Y si te atoras", h:"Si tienes alguna duda con cualquier paso, mándanos un DM y te ayudamos sin costo.",
    sub:"No necesitas trabajar con nosotros para que te resolvamos una duda."}]},
];
