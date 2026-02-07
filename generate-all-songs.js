const fs = require('fs');
const path = require('path');

// Base de datos de poemas (copiado de script.js)
const poemsDatabase = [
    { title: "Lo real", content: `Vuelven las ganas de bailar en este lugar\nSonreír y el cielo volver a mirar \nTus ojos son la clave para estar\n\nEsto es lo real\nSomos agua y sal\nSolución fundamental \nEsto es lo real\n\nEl tiempo pasa y nos olvidan \nLas canciones son las que perduran \nCómo los olivos y las rocas\nResistiendo a la tempestad\n\nEn esta fría ciudad \nse escucha nuestro cantar\nVuelven las ganas de bailar\n\nEn el presente estar para nunca fallar\nLa luna alumbra y el sol anuncia\nEl mañana llega con un futuro sin igual\n\nEn esta fría ciudad \nse escucha nuestro cantar\nVuelven las ganas de bailar\n\nEsto es lo real\nSomos agua y sal\nSolución fundamental \nEsto es lo real\nLo real`, theme: 'identidad', philosophy: 'esperanzador' },
    { title: "Revolución", content: `Perdidos en el mar cibernético \nNavegando en pantallas de silico\n  \nRegresa al amor \nRevoluciona hoy\nLa respiración \n\nCuando perdimos el control?\nCedimos el timón y el danzón\nDel ahora y del hoy, la Emocion\n\nRegresar al amor\nRevolución y Respiración \n\nRebeldía en la sangre\nrealidad de cuajo`, theme: 'rebeldia', philosophy: 'revolucionario' },
    { title: "Riding with ma homies", content: `Riding with ma homies\neverything all right\n\nThe world is gonna roll me\nbut never with ma homies\n\nSad but true no more lies\nyoure gonna go deep inside\ntake the wheels and drive\n\nBe free and be glad you're alive\nyou can transcend every day in a life\nthe dogs in the hood with no roof\n\nRiding with ma homies\neverything all right\n\nThe world is gonna roll me\nbut never with ma homies`, theme: 'amistad', philosophy: 'energetico' },
    { title: "Sueños sin final", content: `Inmutable tu sonrisa sensorial\ny en ella el universo irreal.\n\nRitmos y cambios como suspiros,\nsomos instantes de vidas paralelas.\n\nInteracciones fugaces en un mar de estrellas\ny su farola estelar invita a soñar\n\nSoltar y amar\nSoltar y amar\n\nSueños boreales se refugian del silencio,\nvagando por ahí de norte a sur.\n\nAdaptación del tiempo independiente,\nLuna inmutable de fases irremediables.\n\nRealidades alternas y en Júpiter,\nse hallan ciudades enteras.\n\nEl cielo oscurece a pleno día,\nel Sol se apaga y se acerca el final.\n\nSin futuro ni mañana,\nsólo sueños en la almohada.`, theme: 'naturaleza', philosophy: 'poetico' },
    { title: "Locura lunar", content: `Abridle las venas a este loco!\nSangre azul es la que transportan\ny a su corazón alimenta.\n\nFlores hermosas le rodean\ny las risas promueve\nincluso en la tragedia.\n\nConvertido en célebre adúltero\nen nuestra era de silicio, la luna\nse enamora de él y su locura.\n\nPues la luna ama la locura\ny la locura huye de sí misma. \n\nLleva el deseo encarnado en la piel\ny su locura torcida por la abstinencia. \n\nSi los hombres fueron hechos de arcilla,\npor que no humedecer, arder y madurar.\n\nArdiendo aún, y su clítoris rígido, \nla luna se retira cada noche agotada\nsin sentirse saciada.`, theme: 'locura', philosophy: 'romantico' },
    { title: "Los olvidados", content: `Los olvidados están en cada esquina\nesperando una señal divina\nBailando bajo la lluvia fina\nbuscando su medicina\n\nNadie los ve, nadie los escucha\nen su batalla siempre lucha\nla esperanza aún los empujan\nhacia adelante sin pausa\n\nLos olvidados no se rinden\nsus corazones siempre arden\naunque el mundo los dividen\nen las sombras permanecen`, theme: 'social', philosophy: 'esperanzador' },
    { title: "Caras sin sentido", content: `Caras sin sentido pasando por la calle\nRostros vacíos que nadie detalle\nMiradas perdidas sin ningún valle\ndonde sus almas puedan hallarse\n\nTodos corriendo sin dirección\ncorazones sin emoción\nviviendo en la distracción\nperdiendo su conexión\n\nBuscan en pantallas lo que está adentro\nmientras el tiempo marca su centro\ny la vida pasa como el viento\ndejándolos sin fundamento`, theme: 'social', philosophy: 'critico' },
    { title: "blanca brujería", content: `Magia blanca en la oscuridad\nconjuros de la realidad\nsusurros de la verdad\ninvocando la claridad\n\nNo es negro ni es malvado\nes el amor enamorado\nhechizo bien intencionado\npara un corazón lastimado\n\nBrujería de sanación\nrituales del corazón\nluz en la oscuridad del danzón\nmagia pura sin condición`, theme: 'amor', philosophy: 'romantico' },
    { title: "Armonizar", content: `Armonizar con el universo\nencontrar en el todo nuestro reverso\nfluir con el río diverso\ndejarse llevar por el proceso`, theme: 'naturaleza', philosophy: 'introspectivo' },
    { title: "Autopoiesis azul", content: `Creación de sí mismo\nen un mar de azul intenso\nla vida se auto-genera\nen su propio universo\n\nAutopoiesis celeste\norganizándose a sí mismo\nel ser que se manifiesta\nen su infinito abismo`, theme: 'existencial', philosophy: 'existencial' },
    { title: "Brújula", content: `Perdido sin brújula \nnavegando en la noche\nbuscando mi norte\nesperando el derroche\n\nDe estrellas que me guíen\nde luces que me llamen\nmi brújula interior\nes lo único que vale`, theme: 'identidad', philosophy: 'introspectivo' },
    { title: "Cadenas", content: `Cadenas invisibles me atan\na los miedos que me matan\nrompiendo estos eslabones\nliberando mis pasiones\n\nCadenas que yo forjé\nahora las romperé`, theme: 'libertad', philosophy: 'liberador' },
    { title: "Darkest hour", content: `In the darkest hour of the night\nI found my inner light\nthrough the shadows I will fight\nuntil I see the morning bright\n\nDarkest hour before the dawn\nthat's when heroes are born`, theme: 'esperanza', philosophy: 'esperanzador' },
    { title: "Dulce", content: `Dulce como la miel\nsuave como la piel\ntu amor es aquel\nque me hace renacer\n\nDulzura en tu voz\nternura en tu adiós\nquedando entre los dos\neste sabor feroz`, theme: 'amor', philosophy: 'romantico' },
    { title: "Flotar", content: `Flotar en el vacío\nsin peso ni destino\ndejar que el universo\nme lleve en su camino\n\nFlotar entre las nubes\ndonde todo es posible\nvivir sin gravedad\nser completamente libre`, theme: 'libertad', philosophy: 'liberador' },
    { title: "Habitar", content: `Habitar el momento\nvivir el ahora pleno\nser consciente del viento\nque me lleva sereno\n\nHabitar mi cuerpo\nmi mente y mi alma\nen paz y despierto\nmanteniendo la calma`, theme: 'existencial', philosophy: 'introspectivo' },
    { title: "La mar", content: `La mar es mi hogar\ndonde aprendo a nadar\nentre olas sin cesar\ndonde quiero estar`, theme: 'naturaleza', philosophy: 'poetico' },
    { title: "Mayo", content: `Mayo florece con primavera\nel amor en su eterna espera\ncorazones que se aceleran\nbajo el sol que los libera\n\nMayo trae nueva vida\npromesas no cumplidas\nesperanza compartida\nen esta época querida`, theme: 'esperanza', philosophy: 'esperanzador' },
    { title: "Secreto", content: `Guardo un secreto\nen lo más profundo\nun amor completo\nque abarca el mundo\n\nSecretos del alma\nverdades calladas\nbuscando la calma\nen noches estrelladas`, theme: 'amor', philosophy: 'introspectivo' },
    { title: "Sombra azul", content: `Sombra azul en la pared\nfantasma de lo que fue\nrecuerdos de otra vez\nmomentos que no olvidé\n\nUna sombra que me sigue\nproyección de mi ser\nen el azul persigue\ntodo lo que quiero ser`, theme: 'nostalgia', philosophy: 'melancolico' },
    { title: "Suerte", content: `Suerte en el azar\ndestino por encontrar\ndados que lanzar\nfortuna por abrazar\n\nLa suerte está en creer\nen el poder de ser\ny en nunca ceder`, theme: 'esperanza', philosophy: 'esperanzador' },
    { title: "Ternura", content: `Ternura en tu mirada\ncalma en tu llegada\npaz en la jornada\namor en la morada`, theme: 'amor', philosophy: 'romantico' },
    { title: "a plena luz", content: `A plena luz del día\nveo tu rebeldía\nla verdad que guía\nnuestra melodía`, theme: 'rebeldia', philosophy: 'energetico' },
    { title: "tiempos", content: `Tiempos que cambian\nmomentos que pasan\nrecuerdos que dejan\nmemorias que alcanzan\n\nEl tiempo no espera\nsigue su carrera\ncada primavera\ntrae nueva era`, theme: 'nostalgia', philosophy: 'melancolico' },
    { title: "Chumbiarebel", content: `Cumbia rebel en las venas\nritmo que nos llena\nbailando sin cadenas\nmúsica que nos entrena\n\nRebeldía en el compás\ncumbia que nos da más\nlibertad sin ir atrás\nen el baile encontrarás`, theme: 'rebeldia', philosophy: 'energetico' }
];

// Configuraciones musicales
const chordProgressions = {
    'rock-pop': {
        'A': [['A', 'E', 'F#m', 'D'], ['A', 'F#m', 'D', 'E'], ['F#m', 'D', 'A', 'E']],
        'G': [['G', 'D', 'Em', 'C'], ['G', 'Em', 'C', 'D']],
        'E': [['E', 'B', 'C#m', 'A'], ['E', 'C#m', 'A', 'B']],
        'D': [['D', 'A', 'Bm', 'G'], ['D', 'Bm', 'G', 'A']],
        'Am': [['Am', 'F', 'C', 'G'], ['Am', 'Dm', 'Em', 'Am']],
        'Em': [['Em', 'C', 'G', 'D'], ['Em', 'Am', 'Bm', 'Em']]
    }
};

// Funciones auxiliares
function getChordProgression(key) {
    const progressions = chordProgressions['rock-pop'][key] || chordProgressions['rock-pop']['A'];
    return progressions[Math.floor(Math.random() * progressions.length)];
}

function getBPM(philosophy) {
    if (philosophy === 'melancolico' || philosophy === 'introspectivo') return 85;
    if (philosophy === 'energetico' || philosophy === 'revolucionario') return 140;
    if (philosophy === 'poetico' || philosophy === 'existencial') return 95;
    return 110;
}

function getKey(philosophy) {
    if (philosophy === 'melancolico' || philosophy === 'introspectivo') return 'Am';
    if (philosophy === 'romantico') return 'E';
    if (philosophy === 'energetico' || philosophy === 'revolucionario') return 'A';
    return 'G';
}

function generateCompleteLyrics(content, theme, philosophy) {
    const lines = content.split('\n').filter(line => line.trim() !== '');

    let lyrics = '**INTRO**\n(Instrumental con saxofón)\n\n';

    // VERSE 1
    lyrics += '**VERSE 1**\n';
    const verse1Lines = lines.slice(0, Math.min(4, lines.length));
    lyrics += verse1Lines.join('\n') + '\n\n';

    // PRE-CHORUS
    if (lines.length > 8) {
        lyrics += '**PRE-CHORUS**\n';
        const preChorusLines = lines.slice(4, Math.min(6, lines.length));
        lyrics += preChorusLines.join('\n') + '\n\n';
    }

    // CHORUS
    lyrics += '**CHORUS**\n';
    const chorusStart = Math.min(4, Math.floor(lines.length / 3));
    const chorusLines = lines.slice(chorusStart, Math.min(chorusStart + 4, lines.length));
    lyrics += chorusLines.join('\n') + '\n\n';

    // VERSE 2
    lyrics += '**VERSE 2**\n';
    const verse2Start = Math.min(8, Math.floor(lines.length / 2));
    const verse2Lines = lines.slice(verse2Start, Math.min(verse2Start + 4, lines.length));
    lyrics += verse2Lines.join('\n') + '\n\n';

    // PRE-CHORUS
    if (lines.length > 8) {
        lyrics += '**PRE-CHORUS**\n';
        lyrics += lines.slice(4, Math.min(6, lines.length)).join('\n') + '\n\n';
    }

    // CHORUS
    lyrics += '**CHORUS**\n';
    lyrics += chorusLines.join('\n') + '\n\n';

    // SAX SOLO
    lyrics += '**SAX SOLO**\n';
    lyrics += '(Improvisation section - Let the saxophone soar!)\n';
    lyrics += '(16 bars de solo expresivo)\n\n';

    // BRIDGE
    if (lines.length > 12) {
        lyrics += '**BRIDGE**\n';
        const bridgeStart = Math.floor(lines.length * 0.65);
        const bridgeLines = lines.slice(bridgeStart, Math.min(bridgeStart + 4, lines.length));
        lyrics += bridgeLines.join('\n') + '\n\n';
    }

    // FINAL CHORUS
    lyrics += '**CHORUS (Final)**\n';
    lyrics += chorusLines.join('\n') + '\n';
    lyrics += '(Repeat and build to climax)\n\n';

    // OUTRO
    lyrics += '**OUTRO**\n';
    lyrics += chorusLines[0] + '\n';
    lyrics += '(Fade out con saxofón)\n';

    return lyrics;
}

function getThemeLabel(theme) {
    const labels = {
        'amor': 'Amor', 'rebeldia': 'Rebeldía', 'libertad': 'Libertad',
        'existencial': 'Existencial', 'social': 'Social', 'amistad': 'Amistad',
        'nostalgia': 'Nostalgia', 'esperanza': 'Esperanza', 'urbano': 'Urbano',
        'naturaleza': 'Naturaleza', 'locura': 'Locura', 'identidad': 'Identidad'
    };
    return labels[theme] || theme;
}

function getPhilosophyLabel(philosophy) {
    const labels = {
        'esperanzador': 'Esperanzador', 'melancolico': 'Melancólico',
        'revolucionario': 'Revolucionario', 'introspectivo': 'Introspectivo',
        'energetico': 'Energético', 'poetico': 'Poético', 'critico': 'Crítico',
        'romantico': 'Romántico', 'existencial': 'Existencial', 'liberador': 'Liberador'
    };
    return labels[philosophy] || philosophy;
}

function generateSongFile(poem) {
    const key = getKey(poem.philosophy);
    const chords = getChordProgression(key);
    const bpm = getBPM(poem.philosophy);
    const lyrics = generateCompleteLyrics(poem.content, poem.theme, poem.philosophy);

    const structure = ['Intro', 'Verse 1', 'Pre-Chorus', 'Chorus', 'Verse 2', 'Pre-Chorus', 'Chorus', 'Sax Solo', 'Bridge', 'Chorus (Final)', 'Outro'];

    const songContent = `
═══════════════════════════════════════════════════════════════
  ${poem.title.toUpperCase()}
═══════════════════════════════════════════════════════════════

Artista: Los Reales
Disco: [Por definir]
Estilo: Rock-Pop con Saxofón
Tema: ${getThemeLabel(poem.theme)}
Filosofía: ${getPhilosophyLabel(poem.philosophy)}

═══════════════════════════════════════════════════════════════
  INFORMACIÓN MUSICAL
═══════════════════════════════════════════════════════════════

Tempo: ${bpm} BPM
Tonalidad: ${key}
Compás: 4/4

PROGRESIÓN DE ACORDES:
${chords.map((chord, i) => `  ${i + 1}. ${chord}`).join('\n')}

ESTRUCTURA:
${structure.map((section, i) => `  ${i + 1}. ${section}`).join('\n')}

═══════════════════════════════════════════════════════════════
  LETRA COMPLETA
═══════════════════════════════════════════════════════════════

${lyrics}

═══════════════════════════════════════════════════════════════
  NOTAS DE PRODUCCIÓN
═══════════════════════════════════════════════════════════════

- Incluir saxofón prominente en intro, solo y outro
- ${poem.philosophy === 'melancolico' ? 'Dinámica suave, construcción gradual' : ''}${poem.philosophy === 'energetico' ? 'Alta energía desde el inicio, mantener intensidad' : ''}${poem.philosophy === 'revolucionario' ? 'Ritmo urgente, percusión marcada' : ''}${poem.philosophy === 'introspectivo' ? 'Espacios, reverb, ambiente contemplativo' : ''}${poem.philosophy === 'romantico' ? 'Arreglos cálidos, saxofón sensual' : ''}${poem.philosophy === 'poetico' ? 'Elementos experimentales, libertad expresiva' : ''}
- Tema central: ${getThemeLabel(poem.theme)}

═══════════════════════════════════════════════════════════════

Generado con Music Box - Tu Estudio Creativo Musical
Para Los Reales
`.trim();

    return songContent;
}

// Generar todas las canciones
console.log('🎵 Generando canciones para Los Reales...\n');

const outputDir = path.join(__dirname, 'Canciones');

poemsDatabase.forEach((poem, index) => {
    try {
        const songContent = generateSongFile(poem);
        const fileName = `${String(index + 1).padStart(2, '0')} - ${poem.title}.txt`;
        const filePath = path.join(outputDir, fileName);

        fs.writeFileSync(filePath, songContent, 'utf8');
        console.log(`✅ [${index + 1}/26] "${poem.title}" → ${fileName}`);
    } catch (error) {
        console.error(`❌ Error generando "${poem.title}":`, error.message);
    }
});

console.log('\n🎉 ¡Proceso completado!');
console.log(`📁 Canciones guardadas en: ${outputDir}`);
console.log('🎸 Listas para el disco de Los Reales\n');
