const useCasesData = {
    restaurant: {
        title: "Indicadores Clave: Restaurantes",
        content: `
            <p>En el rubro gastronómico, la diferencia entre quebrar o ser rentable radica en controlar el <strong>Food Cost</strong> y las mermas.</p>
            <h4>Proceso Profesional:</h4>
            <ol>
                <li><strong>Estandariza Recetas:</strong> Pesa cada ingrediente y calcúlalo con precisión para obtener un costo fijo por plato (Food Cost bruto). Ideal: &lt; 30-33%.</li>
                <li><strong>Separa Gastos Fijos y Variables:</strong> Alquiler y planillas son fijos. Servilletas, insumos variables y comisiones en apps son variables.</li>
                <li><strong>Aplica la Calculadora de Margen:</strong> Define el precio de venta considerando que necesitas margen para pagar la operación y tu propio salario.</li>
            </ol>
            <h4>Recursos Web (Videos y Guías):</h4>
            <a href="https://www.youtube.com/results?search_query=finanzas+para+restaurantes+food+cost" target="_blank" class="resource-link">🎥 Cómo calcular el costo de tu menú (Food Cost)</a>
            <a href="https://www.youtube.com/results?search_query=reducir+mermas+y+gastos+restaurante" target="_blank" class="resource-link">🎥 Estrategias para reducir mermas</a>
        `
    },
    salon: {
        title: "Rentabilidad: Salón de Belleza",
        content: `
            <p>La rentabilidad de un salón no se mide solo por las ventas brutas, sino por el valor hora-silla y la venta complementaria.</p>
            <h4>Proceso Profesional:</h4>
            <ol>
                <li><strong>Costo por Servicio:</strong> Mide la cantidad exacta de tinte/shampo que pones (costo variable) y el tiempo que el estilista aplica (nómina/hora).</li>
                <li><strong>Venta Cruzada (Upselling):</strong> Tu mayor ganancia neta proviene de vender <em>productos retail</em> de mantenimiento.</li>
                <li><strong>Calcula Punto de Equilibrio:</strong> Usa nuestra herramienta definiendo tus gastos fijos (alquiler del salón, luz, agua) y saca tu cuota de clientes/servicios mínimos diarios.</li>
            </ol>
            <h4>Recursos Web (Videos y Guías):</h4>
            <a href="https://www.youtube.com/results?search_query=finanzas+salon+de+belleza+rentabilidad" target="_blank" class="resource-link">🎥 Finanzas básicas para Salones de Belleza</a>
            <a href="https://www.youtube.com/results?search_query=punto+de+equilibrio+peluqueria" target="_blank" class="resource-link">🎥 Calcula tu punto de equilibrio en Estética</a>
        `
    },
    dental: {
        title: "Punto de Eq.: Clínica Dental",
        content: `
            <p>En el sector salud odontológico, los gastos fijos por equipos e instalaciones son muy altos. Conocer tu punto de equilibrio es vital.</p>
            <h4>Proceso Profesional:</h4>
            <ol>
                <li><strong>Listado Operativo Fijo:</strong> Cuantifica tu alquiler, leasing de equipo dental, mantenimiento de la unidad, asistente dental y licencias del colegio.</li>
                <li><strong>Margen Bruto de Contribución:</strong> Mide el costo directo (resinas, anestesia, biomateriales) contra el precio de tratamiento base (ej. limpieza / resina simple).</li>
                <li><strong>Meta Mensual:</strong> Utiliza la Calculadora de Equilibrio para determinar cuántos pacientes base necesitas para no perder, de allí en adelante tus tarifas premium (implantes, ortodoncia) darán utilidad neta.</li>
            </ol>
            <h4>Recursos Web (Videos y Guías):</h4>
            <a href="https://www.youtube.com/results?search_query=gestion+financiera+clinica+dental" target="_blank" class="resource-link">🎥 Gestión Financiera para Consultorios</a>
            <a href="https://www.youtube.com/results?search_query=aumentar+rentabilidad+odontologia" target="_blank" class="resource-link">🎥 Secretos de rentabilidad en Odontología</a>
        `
    },
    mechanic: {
        title: "Finanzas en Taller Mecánico",
        content: `
            <p>El desafío principal de un taller es tener liquidez para refacciones sin descuidar el costo por hora-hombre de tus mecánicos.</p>
            <h4>Proceso Profesional:</h4>
            <ol>
                <li><strong>Diferencia Mano de Obra vs. Repuesto:</strong> Mantén cuentas separadas. El repuesto te deja un margen comercial; tu hora-hombre te deja margen operativo. Controla ambos.</li>
                <li><strong>Tasa de Uso (Efficiency rate):</strong> Un buen taller nunca tiene bahías vacías. Mide tu capacidad máxima de clientes diarios versus clientes reales atendidos.</li>
                <li><strong>Usa el ROI:</strong> Aprovecha nuestra calculadora para medir si invertir en un nuevo escáner ODB2 avanzado o elevador retornará tu inversión en menor tiempo por diagnóstico.</li>
            </ol>
            <h4>Recursos Web (Videos y Guías):</h4>
            <a href="https://www.youtube.com/results?search_query=administracion+taller+mecanico+finanzas" target="_blank" class="resource-link">🎥 Administración eficaz de un taller</a>
            <a href="https://www.youtube.com/results?search_query=como+cobrar+hora+mecanico+taller" target="_blank" class="resource-link">🎥 Cómo calcular tu costo por hora-hombre</a>
        `
    },
    market: {
        title: "Maximiza ROI: Mini Market",
        content: `
            <p>El supermercado o mini market es un volumen de márgenes pequeños. La rotación constante y control de stock es la clave secreta.</p>
            <h4>Proceso Profesional:</h4>
            <ol>
                <li><strong>Clasifica ABC:</strong> Conoce tus productos tipo A (gran rotación, poco margen) y tipo C (baja rotación, alto margen). Nunca te quedes sin stock "A".</li>
                <li><strong>Controla la "Merma Negra":</strong> Robos o deterioro cuestan muchísimo en un negocio de bajo margen donde 1 robo anula las ventas de 10 productos buenos.</li>
                <li><strong>Calculador de utilidades:</strong> Calcula el Margen cruzado y tu ROI. Si compras equipo frío nuevo, usa nuestra calculadora para saber en cuántos meses de venta de lácteos y bebidas lo recuperarás.</li>
            </ol>
            <h4>Recursos Web (Videos y Guías):</h4>
            <a href="https://www.youtube.com/results?search_query=rentabilidad+mini+market+abarrotes" target="_blank" class="resource-link">🎥 Secretos para Mini Market y Tiendas</a>
            <a href="https://www.youtube.com/results?search_query=inventario+y+mermas+supermercado" target="_blank" class="resource-link">🎥 Reduce las mermas (robo y merma) de stock</a>
        `
    }
};

let currentCalcData = null; // Almacén para el cálculo pendiente
let myChart = null; // Instancia global de Chart.js

function showUseCase(id) {
    // 1. Ocultar calculadoras normales y resultado
    document.querySelectorAll('.calc-section').forEach(s => s.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('result-display').classList.add('hidden');
    
    // 2. Extraer datos del caso de uso
    const data = useCasesData[id];
    if(data) {
        document.getElementById('uc-title').innerText = data.title;
        document.getElementById('uc-content').innerHTML = data.content;
    }

    // 3. Mostrar la nueva sección de caso de uso educativo
    const ucDisplay = document.getElementById('use-case-display');
    ucDisplay.classList.remove('hidden');
    
    // Animación suave de aparición
    ucDisplay.style.opacity = '0';
    setTimeout(() => {
        ucDisplay.style.transition = 'opacity 0.5s ease';
        ucDisplay.style.opacity = '1';
    }, 10);
}

function switchTab(tab) {
    // Ocultar todas las secciones
    document.querySelectorAll('.calc-section').forEach(s => s.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    // Mostrar la seleccionada
    document.getElementById(`${tab}-section`).classList.remove('hidden');
    event.currentTarget.classList.add('active');
    
    // Resetear resultado
    document.getElementById('result-display').classList.add('hidden');
}

function showResult(value, label, desc, calcType, isGood, rawData) {
    // 1. Guardar datos para después del modal
    currentCalcData = { value, label, desc, calcType, isGood, rawData };

    // 2. Mostrar el Modal de Lead Magnet
    const modal = document.getElementById('lead-modal');
    modal.classList.remove('hidden');
    document.getElementById('user-email').focus();
}

function submitLead() {
    const email = document.getElementById('user-email').value;
    if (!email || !email.includes('@')) {
        return alert("Por favor, ingresa un correo electrónico válido.");
    }

    // Ocultar modal
    document.getElementById('lead-modal').classList.add('hidden');

    // Procesar el resultado guardado
    const data = currentCalcData;
    if (!data) return;

    const resBox = document.getElementById('result-display');
    document.getElementById('res-value').innerText = data.value;
    document.getElementById('res-label').innerText = data.label;
    document.getElementById('res-desc').innerText = data.desc;
    resBox.classList.remove('hidden');

    const aiRecs = document.getElementById('ai-recommendations');
    const aiLoad = document.getElementById('ai-loading');
    
    // Hide previous recommendations and show loader
    aiRecs.classList.add('hidden');
    aiLoad.classList.remove('hidden');

    // Simulate AI Processing Time
    setTimeout(() => {
        aiLoad.classList.add('hidden');
        aiRecs.innerHTML = generateAIResponse(data.calcType, data.isGood);
        aiRecs.classList.remove('hidden');
        
        // RENDER CHARTS
        renderChart(data.calcType, data.rawData);
        
        resBox.scrollIntoView({ behavior: 'smooth' });
    }, 2000);
}

function renderChart(type, data) {
    const ctx = document.getElementById('dynamic-chart').getContext('2d');
    
    // Destruir gráfico previo si existe
    if (myChart) {
        myChart.destroy();
    }

    let config = {};

    if (type === 'roi') {
        const netGain = data.gain - data.inv;
        config = {
            type: 'bar',
            data: {
                labels: ['Inversión', 'Ganancia Neta'],
                datasets: [{
                    label: 'Análisis Financiero ($)',
                    data: [data.inv, netGain],
                    backgroundColor: ['rgba(255, 255, 255, 0.2)', '#f39c12'],
                    borderColor: ['#fff', '#f39c12'],
                    borderWidth: 1
                }]
            },
            options: { 
                responsive: true,
                scales: { 
                    y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#fff' } },
                    x: { ticks: { color: '#fff' } }
                }, 
                plugins: { legend: { labels: { color: '#fff' } } } 
            }
        };
    } else if (type === 'profit') {
        config = {
            type: 'doughnut',
            data: {
                labels: ['Costo Insumo', 'Ganancia Bruta'],
                datasets: [{
                    data: [data.cost, data.price - data.cost],
                    backgroundColor: ['rgba(231, 76, 60, 0.7)', '#f39c12'],
                    borderColor: 'rgba(0,0,0,0.2)',
                    hoverOffset: 10
                }]
            },
            options: { 
                responsive: true,
                plugins: { legend: { position: 'bottom', labels: { color: '#fff' } } } 
            }
        };
    } else if (type === 'breakeven') {
        config = {
            type: 'bar',
            data: {
                labels: ['Meta de Unidades'],
                datasets: [{
                    label: 'Unidades para Equilibrio',
                    data: [data.units],
                    backgroundColor: '#f39c12',
                    borderRadius: 10
                }]
            },
            options: { 
                responsive: true,
                scales: { 
                    y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#fff' } },
                    x: { ticks: { color: '#fff' } }
                }, 
                plugins: { legend: { labels: { color: '#fff' } } } 
            }
        };
    }

    myChart = new Chart(ctx, config);
}

function generateAIResponse(calcType, isGood) {
    let points = "";
    if(calcType === 'roi') {
        if(isGood) {
            points = `<li>🚀 <strong>Reinvierte rápido:</strong> Destina un 20-30% de esta ganancia en pauta digital (Suno Ads).</li>
                      <li>🤝 <strong>Fidelización:</strong> Cuesta menos retener que adquirir. Invierte en atención al cliente premium.</li>
                      <li>📦 <strong>Upselling:</strong> Amplía tu oferta con servicios o productos VIP para aumentar el ticket promedio.</li>
                      <li>🤖 <strong>Automatiza:</strong> Usa software para reducir carga manual ya que el negocio está escalando.</li>
                      <li>💼 <strong>Fondo de emergencia:</strong> Separa una parte para meses lentos.</li>`;
        } else {
            points = `<li>🔍 <strong>Auditoría urgente:</strong> Revisa suscripciones, mermas de insumos o software sin uso.</li>
                      <li>📈 <strong>Ajuste de precio:</strong> Si no puedes bajar costos, debes aumentar precios o añadir valor percibido.</li>
                      <li>📉 <strong>Pausa campañas:</strong> Detén gastos de marketing de bajo rendimiento de inmediato.</li>
                      <li>🎯 <strong>Cambio de nicho:</strong> ¿Estás vendiendo al cliente correcto? Evalúa tu cliente ideal.</li>
                      <li>🤝 <strong>Alianzas:</strong> Busca proveedores que ofrezcan volumen con descuento.</li>`;
        }
    } else if (calcType === 'profit') {
        if(isGood) {
            points = `<li>🍔 <strong>Promociona este plato/servicio:</strong> Es tu vaca lechera. Haz combos para que rote aún más.</li>
                      <li>🛡️ <strong>Protege tu receta/fórmula:</strong> Si funciona tan bien, documenta procesos para mantener la calidad.</li>
                      <li>💰 <strong>Publicidad pautada:</strong> Tienes suficiente margen para adquirir clientes pagando ads en Meta o Google.</li>
                      <li>⭐ <strong>Bonos a tu personal:</strong> Premia a tus vendedores/meseros por ofrecer este producto.</li>
                      <li>📈 <strong>Expansión:</strong> Evalúa llevar este margen a tiendas físicas extra o envíos.</li>`;
        } else {
            points = `<li>📉 <strong>Reduce porciones:</strong> Un pequeño ajuste en tamaño de ración/servicio puede salvar el margen.</li>
                      <li>🤝 <strong>Renegocia compras:</strong> Habla con tus proveedores para mejores precios.</li>
                      <li>🚀 <strong>Crea valor percibido:</strong> Para justificar una subida de precio, mejora empaques o presentación.</li>
                      <li>🗑️ <strong>Considera eliminarlo:</strong> Si da mucho trabajo y poco margen, quítalo de tu oferta.</li>
                      <li>🔌 <strong>Sistematiza:</strong> Reduce las mermas estandarizando hasta la última gota/hora de producción.</li>`;
        }
    } else if (calcType === 'breakeven') {
        points = `<li>🏆 <strong>Meta de equipo:</strong> Asigna esta cantidad como meta visible (pizarra) para tu equipo.</li>
                  <li>🎁 <strong>Pre-Ventas:</strong> Ofrece membresías anticipadas para cubrir esos costos fijos en el día 1 del mes.</li>
                  <li>💵 <strong>Reduce los fijos:</strong> Repasa tu recibo de luz, alquiler o planes de software y recórtalos hoy.</li>
                  <li>🚀 <strong>Suscripciones recurrentes:</strong> Un modelo de abono te asegura no sufrir para llegar al punto de equilibrio mes a mes.</li>
                  <li>📊 <strong>Mide diario:</strong> Divide la meta en ventas diarias y ajusta estrategia cada semana.</li>`;
    }

    return `<h4>🤖 AI Data Analyst Insights</h4><ul>${points}</ul>`;
}

// 1. Lógica ROI
function calcROI() {
    const inv = parseFloat(document.getElementById('roi-inv').value);
    const gain = parseFloat(document.getElementById('roi-gain').value);
    if (!inv || !gain) return alert("Completa los datos");

    const roi = ((gain - inv) / inv) * 100;
    const isGood = roi > 0;
    showResult(`${roi.toFixed(1)}%`, "RETORNO DE INVERSIÓN", isGood ? "¡Proyecto exitoso!" : "Revisa tu estrategia.", 'roi', isGood, {inv, gain});
}

// 2. Lógica Margen de Plato
function calcProfit() {
    const cost = parseFloat(document.getElementById('cost-plate').value);
    const price = parseFloat(document.getElementById('price-plate').value);
    if (!cost || !price) return alert("Completa los datos");

    const margin = ((price - cost) / price) * 100;
    const profit = price - cost;
    const isGood = margin >= 30; // 30% rule of thumb as a basic example
    showResult(`${margin.toFixed(1)}%`, "MARGEN DE UTILIDAD", `Ganas $${profit.toFixed(2)} por cada unidad vendida.`, 'profit', isGood, {cost, price});
}

// 3. Lógica Punto de Equilibrio
function calcBreakEven() {
    const fixed = parseFloat(document.getElementById('fixed-costs').value);
    const margin = parseFloat(document.getElementById('unit-margin').value);
    if (!fixed || !margin) return alert("Completa los datos");

    const units = Math.ceil(fixed / margin);
    showResult(`${units} unidades`, "PUNTO DE EQUILIBRIO", `Vende esto al mes para no tener pérdidas.`, 'breakeven', null, {fixed, margin, units});
}

// --- AI Chatbot & Voice Logic ---

const chatBody = document.getElementById('chat-body');
const chatInput = document.getElementById('chat-input');
const micBtn = document.getElementById('mic-btn');
const micStatus = document.getElementById('mic-status');

// Configuración de Reconocimiento de Voz
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;
let expectingVoiceResponse = false; // Bandera para saber si la IA debe responder con voz

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = true; // Permite hablar sin que se corte inmediatamente
    recognition.interimResults = true;
    recognition.lang = 'es-ES';
    
    recognition.onstart = function() {
        isRecording = true;
        expectingVoiceResponse = true;
        micBtn.classList.add('active');
        micStatus.classList.add('listening');
        chatInput.placeholder = "Escuchando... Puedes hablar con calma.";
    };

    recognition.onresult = function(event) {
        let transcript = '';
        for (let i = 0; i < event.results.length; ++i) {
            transcript += event.results[i][0].transcript;
        }
        chatInput.value = transcript;
    };

    recognition.onerror = function(event) {
        console.error("Speech recognition error", event.error);
        stopRecordingUI();
    };

    recognition.onend = function() {
        stopRecordingUI();
    };
} else {
    if(micBtn) micBtn.style.display = 'none'; // No soportado
}

function toggleVoiceRecording() {
    if (!recognition) return alert("Tu navegador no soporta entrada de voz.");
    if (isRecording) {
        recognition.stop();
        stopRecordingUI();
    } else {
        recognition.start();
    }
}

function stopRecordingUI() {
    isRecording = false;
    if(micBtn) micBtn.classList.remove('active');
    if(micStatus) micStatus.classList.remove('listening');
    if(chatInput) chatInput.placeholder = "Pregunta algo...";
}

function handleChatKey(e) {
    if (e.key === 'Enter') {
        sendChatMessage(false);
    }
}

function sendChatMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    
    // Detener la grabación si aúna está activa para enviarlo
    if (isRecording) {
        recognition.stop();
        stopRecordingUI();
    }

    // Agregar mensaje del usuario
    appendMessage(text, 'user');
    chatInput.value = '';

    // Renderizar escritura
    setTimeout(() => {
        const responseText = processAILogic(text);
        appendMessage(responseText, 'ai');
        
        // Si el usuario activó la conversación por voz en algún momento antes de enviar, responder con voz
        if (expectingVoiceResponse) {
            readAloud(responseText);
        }
        expectingVoiceResponse = false; // reiniciar bandera
    }, 1000);
}

function appendMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('chat-message', sender);
    div.innerText = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function readAloud(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';
        utterance.rate = 1.0;
        window.speechSynthesis.speak(utterance);
    }
}

// Motor de IA Basado en Contexto Financiero Local (Mejorado profesionalmente)
function processAILogic(input) {
    const lower = input.toLowerCase();
    
    if (lower.includes('restaurante') || lower.includes('comida') || lower.includes('platillo')) {
        return "Hola. Comprendo la situación de tu restaurante. En el sector gastronómico, el control exacto de tus insumos es la verdadera clave de la rentabilidad. Te sugiero utilizar nuestra calculadora de 'Margen' en el panel superior; procura que el costo de los ingredientes por platillo no supere jamás el 30% o 33% del precio de venta para mantener unas finanzas saludables.";
    }
    if (lower.includes('belleza') || lower.includes('salon') || lower.includes('peluqueria')) {
        return "En los salones de belleza y estética, el éxito se basa en el 'upselling' o venta cruzada. Además de llevar un buen cálculo de tus gastos fijos de alquiler usando la calculadora 'Equilibrio', te recomiendo muchísimo promover la venta de productos de cuidado capilar directamente en tu salón, ya que te dejarán un margen neto sin comprometer horas de tu personal.";
    }
    if (lower.includes('dental') || lower.includes('clinica') || lower.includes('diente')) {
        return "Con gusto te asesoro. Operar una clínica médica o dental conlleva altos costos por el valor de los equipos y las instalaciones. Para ti es vital usar la opción 'Equilibrio' del centro de la pantalla; conocer con exactitud tu punto de equilibrio te permitirá saber el número mínimo absoluto de pacientes base que necesitas atender cada mes antes de empezar a reportar utilidades.";
    }
    if (lower.includes('mecanic') || lower.includes('taller') || lower.includes('autos') || lower.includes('carro')) {
        return "Para tu taller automotriz, una buena práctica es no confundir el margen comercial de las piezas con el margen operativo de tus servicios. Sepáralos. Utiliza la calculadora 'ROI' si estás pensando adquirir maquinaria costosa como nuevos elevadores, para proyectar con claridad en cuánto tiempo esa inversión se pagará gracias al aumento de flujo logístico en el taller.";
    }
    if (lower.includes('roi') || lower.includes('inversion') || lower.includes('retorno')) {
        return "Excelente pregunta. El Retorno de Inversión, o ROI, es uno de los indicadores predilectos de los altos ejecutivos porque mide la eficiencia de nuestro dinero. Su mecánica es fácil: te ayuda a descubrir qué tan rápido una inversión devuelve lo que pusiste. Inserta tu gasto y los ingresos brutos en la herramienta central y yo me encargaré de interpretarte el porcentaje.";
    }
    if (lower.includes('equilibrio') || lower.includes('punto')) {
        return "El Punto de Equilibrio es fundamental para toda empresa joven o en escala. Funciona calculando el nivel exacto de ventas mensuales donde todos tus pasivos fijos se cubren con los márgenes de contribución. Te servirá maravillosamente para establecer metas razonables de ventas con tu equipo de trabajo y asegurar liquidez diaria.";
    }
    if (lower.includes('market') || lower.includes('supermercado') || lower.includes('abarrote')) {
        return "Es un placer. Para un negocio de volumen como el tuyo, los márgenes siempre son bajos, así que el truco logístico consiste en asegurar una rotación de inventarios estricta (especialmente para productos fríos o perecederos) y combatir la merma invisible o robos pasivos. Haz simulaciones de margen en nuestro panel central para detectar cuál es el producto que mejor se defiende en la góndola.";
    }
    if (lower.includes('gracias')) {
        return "¡Al contrario, estoy para servirte! Por favor no dudes en escribirme de nuevo si necesitas optimizar alguna otra sección de Daddy Chef CR.";
    }
    if (lower.includes('hola') || lower.includes('buenos dias') || lower.includes('buenas tardes')) {
        return "¡Hola, un gusto saludarte! Yo soy el Asistente Inteligente de Daddy Chef. Puedes pedirme consejos sobre rentabilidad, proyecciones de ROI o estrategias financieras concretas para tu negocio. ¿En qué rubro trabajas?";
    }
    
    // Respuesta por defecto, más empática y resolutiva
    return "Qué interesante planteamiento. Las finanzas de cada modelo de negocios son un mundo propio, pero tienen reglas comunes. Te recuerdo que siempre puedes seleccionar tu industria en el panel 'Casos de Uso' de la izquierda, donde encontrarás videos, desgloses y métricas aplicables a ti.";
}
