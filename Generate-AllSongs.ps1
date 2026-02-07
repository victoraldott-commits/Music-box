# Script para generar todas las canciones de Los Reales
# Basado en la carpeta de Poesía

Write-Host "`n🎵 Generando canciones para Los Reales...`n" -ForegroundColor Cyan

$outputDir = "Canciones"

# Definición de canciones con sus metadatos
$songs = @(
    @{Title="Lo real"; Theme="Identidad"; Philosophy="Esperanzador"; Key="G"; BPM=110; File="Lo real"}
    @{Title="Revolución"; Theme="Rebeldía"; Philosophy="Revolucionario"; Key="A"; BPM=140; File="Revolución"}
    @{Title="Riding with ma homies"; Theme="Amistad"; Philosophy="Energético"; Key="E"; BPM=135; File="Riding with ma homies"}
    @{Title="Sueños sin final"; Theme="Naturaleza"; Philosophy="Poético"; Key="Em"; BPM=95; File="Sueños sin final"}
    @{Title="Locura lunar"; Theme="Locura"; Philosophy="Romántico"; Key="E"; BPM=105; File="Locura lunar"}
    @{Title="Los olvidados"; Theme="Social"; Philosophy="Esperanzador"; Key="Am"; BPM=115; File="Los olvidados"}
    @{Title="Caras sin sentido"; Theme="Social"; Philosophy="Crítico"; Key="Am"; BPM=120; File="Caras sin sentido"}
    @{Title="blanca brujería"; Theme="Amor"; Philosophy="Romántico"; Key="E"; BPM=100; File="blanca brujería"}
    @{Title="Armonizar"; Theme="Naturaleza"; Philosophy="Introspectivo"; Key="Am"; BPM=85; File="Armonizar"}
    @{Title="Autopoiesis azul"; Theme="Existencial"; Philosophy="Existencial"; Key="Am"; BPM=95; File="Autopoiesis azul"}
    @{Title="Brújula"; Theme="Identidad"; Philosophy="Introspectivo"; Key="Am"; BPM=90; File="Brújula"}
    @{Title="Cadenas"; Theme="Libertad"; Philosophy="Liberador"; Key="A"; BPM=130; File="Cadenas"}
    @{Title="Darkest hour"; Theme="Esperanza"; Philosophy="Esperanzador"; Key="D"; BPM=125; File="Darkest hour"}
    @{Title="Dulce"; Theme="Amor"; Philosophy="Romántico"; Key="E"; BPM=95; File="Dulce"}
    @{Title="Flotar"; Theme="Libertad"; Philosophy="Liberador"; Key="G"; BPM=105; File="Flotar"}
    @{Title="Habitar"; Theme="Existencial"; Philosophy="Introspectivo"; Key="Am"; BPM=85; File="Habitar"}
    @{Title="La mar"; Theme="Naturaleza"; Philosophy="Poético"; Key="G"; BPM=100; File="La mar"}
    @{Title="Mayo"; Theme="Esperanza"; Philosophy="Esperanzador"; Key="G"; BPM=115; File="Mayo"}
    @{Title="Secreto"; Theme="Amor"; Philosophy="Introspectivo"; Key="Em"; BPM=90; File="Secreto"}
    @{Title="Sombra azul"; Theme="Nostalgia"; Philosophy="Melancólico"; Key="Am"; BPM=85; File="Sombra azul"}
    @{Title="Suerte"; Theme="Esperanza"; Philosophy="Esperanzador"; Key="G"; BPM=120; File="Suerte"}
    @{Title="Ternura"; Theme="Amor"; Philosophy="Romántico"; Key="E"; BPM=90; File="Ternura"}
    @{Title="a plena luz"; Theme="Rebeldía"; Philosophy="Energético"; Key="A"; BPM=135; File="a plena luz"}
    @{Title="tiempos"; Theme="Nostalgia"; Philosophy="Melancólico"; Key="Em"; BPM=85; File="tiempos"}
    @{Title="Chumbiarebel"; Theme="Rebeldía"; Philosophy="Energético"; Key="A"; BPM=140; File="Chumbiarebel"}
)

# Función para obtener acordes según tonalidad
function Get-ChordProgression {
    param($Key)
    
    $progressions = @{
        "A" = "A - E - F#m - D"
        "E" = "E - B - C#m - A"
        "G" = "G - D - Em - C"
        "D" = "D - A - Bm - G"
        "Am" = "Am - F - C - G"
        "Em" = "Em - C - G - D"
    }
    
    return $progressions[$Key]
}

# Función para generar letra estructurada
function Get-StructuredLyrics {
    param($PoemFile)
    
    $poemPath = "..\\Poesia\\$PoemFile"
    
    if (Test-Path $poemPath) {
        $content = Get-Content $poemPath -Raw -Encoding UTF8
        $lines = $content -split "`n" | Where-Object { $_.Trim() -ne "" }
        
        $lyrics = @"
**INTRO**
(Instrumental con saxofón)

**VERSE 1**
$($lines[0..3] -join "`n")

**PRE-CHORUS**
$($lines[4..5] -join "`n")

**CHORUS**
$($lines[0..3] -join "`n")

**VERSE 2**
$(if ($lines.Count -gt 8) { $lines[6..9] -join "`n" } else { $lines[0..3] -join "`n" })

**PRE-CHORUS**
$($lines[4..5] -join "`n")

**CHORUS**
$($lines[0..3] -join "`n")

**SAX SOLO**
(Improvisation section - Let the saxophone soar!)
(16 bars de solo expresivo)

**BRIDGE**
$(if ($lines.Count -gt 12) { $lines[-4..-1] -join "`n" } else { $lines[0..3] -join "`n" })

**CHORUS (Final)**
$($lines[0..3] -join "`n")
(Repeat and build to climax)

**OUTRO**
$($lines[0])
(Fade out con saxofón)
"@
        return $lyrics
    } else {
        return "(Letra no disponible - archivo no encontrado)"
    }
}

# Generar cada canción
$counter = 1
foreach ($song in $songs) {
    $fileName = "{0:D2} - {1}.txt" -f $counter, $song.Title
    $filePath = Join-Path $outputDir $fileName
    
    $chords = Get-ChordProgression -Key $song.Key
    $lyrics = Get-StructuredLyrics -PoemFile $song.File
    
    $structure = @"
  1. Intro
  2. Verse 1
  3. Pre-Chorus
  4. Chorus
  5. Verse 2
  6. Pre-Chorus
  7. Chorus
  8. Sax Solo
  9. Bridge
  10. Chorus (Final)
  11. Outro
"@

    $productionNotes = switch ($song.Philosophy) {
        "Melancólico" { "Dinámica suave, construcción gradual, reverb profundo" }
        "Energético" { "Alta energía desde el inicio, mantener intensidad" }
        "Revolucionario" { "Ritmo urgente, percusión marcada, actitud combativa" }
        "Introspectivo" { "Espacios, reverb, ambiente contemplativo" }
        "Romántico" { "Arreglos cálidos, saxofón sensual" }
        "Poético" { "Elementos experimentales, libertad expresiva" }
        "Esperanzador" { "Construcción melódica ascendente, armonías luminosas" }
        "Liberador" { "Expansión sonora, liberación gradual de tensión" }
        "Crítico" { "Letras claras, ritmo directo" }
        "Existencial" { "Atmósfera reflexiva, desarrollo progresivo" }
        default { "Arreglos según feeling de la banda" }
    }
    
    $songContent = @"
═══════════════════════════════════════════════════════════════
  $($song.Title.ToUpper())
═══════════════════════════════════════════════════════════════

Artista: Los Reales
Disco: [Por definir]
Estilo: Rock-Pop con Saxofón
Tema: $($song.Theme)
Filosofía: $($song.Philosophy)

═══════════════════════════════════════════════════════════════
  INFORMACIÓN MUSICAL
═══════════════════════════════════════════════════════════════

Tempo: $($song.BPM) BPM
Tonalidad: $($song.Key)
Compás: 4/4

PROGRESIÓN DE ACORDES:
$chords

ESTRUCTURA:
$structure

═══════════════════════════════════════════════════════════════
  LETRA COMPLETA
═══════════════════════════════════════════════════════════════

$lyrics

═══════════════════════════════════════════════════════════════
  NOTAS DE PRODUCCIÓN
═══════════════════════════════════════════════════════════════

- Incluir saxofón prominente en intro, solo y outro
- $productionNotes
- Tema central: $($song.Theme)

═══════════════════════════════════════════════════════════════

Generado con Music Box - Tu Estudio Creativo Musical
Para Los Reales
"@
    
    # Guardar archivo
    $songContent | Out-File -FilePath $filePath -Encoding UTF8
    
    Write-Host "✅ [$counter/25] `"$($song.Title)`" → $fileName" -ForegroundColor Green
    $counter++
}

Write-Host "`n🎉 ¡Proceso completado!" -ForegroundColor Green
Write-Host "📁 Canciones guardadas en: $outputDir" -ForegroundColor Yellow
Write-Host "🎸 Listas para el disco de Los Reales`n" -ForegroundColor Magenta
