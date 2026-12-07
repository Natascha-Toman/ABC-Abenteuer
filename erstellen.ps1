# ABC-Abenteuer – fertiges Programm aus dem Quellcode erstellen
#
#   Quellcode (hier bearbeiten):                Fertiges Programm (wird erzeugt, nicht von Hand ändern):
#     web\            Oberfläche (HTML/JS/CSS,    ..\ABC-Lernprogramm\
#                     Schrift, Silben-Töne)          ABC-Abenteuer.exe   (Start-Symbol)
#     ABC-Abenteuer\  Hauptprogramm (C#)             Anleitung.html      (Bilder eingebettet)
#     Starter\        Start-Symbol (C#)              files\              (Oberfläche + Hauptprogramm)
#     Anleitung-Vorlage.html, anleitung-bilder\    ..\ABC-Abenteuer-<Version>.zip  (zum Weitergeben)
#
# Aufruf:  powershell -ExecutionPolicy Bypass -File erstellen.ps1            (mit ZIP zum Weitergeben)
#          powershell -ExecutionPolicy Bypass -File erstellen.ps1 -OhneZip   (nur zum Testen, kein ZIP)
param([switch]$OhneZip)
$ErrorActionPreference = "Stop"
$src    = $PSScriptRoot
$target = Join-Path (Split-Path $src -Parent) "ABC-Lernprogramm"
$files  = Join-Path $target "files"
$dotnet = "C:\Program Files\dotnet\dotnet.exe"

Write-Host "1/5  Programme bauen ..."
foreach ($p in "ABC-Abenteuer\ABC-Abenteuer.csproj", "Starter\Starter.csproj") {
    & $dotnet build (Join-Path $src $p) -c Release --nologo -v q
    if ($LASTEXITCODE -ne 0) { throw "Build fehlgeschlagen: $p" }
}

Write-Host "2/5  Oberfläche kopieren ..."
# Tondateien (web\audio) liegen im Quellcode; neu erzeugen mit: python stimmen-erzeugen.py --los
if (-not $files.EndsWith("ABC-Lernprogramm\files")) { throw "Unerwarteter Zielordner: $files" }
New-Item -ItemType Directory -Force $files | Out-Null
# Spiegeln: im Zielordner wird alles entfernt, was es im Quellcode nicht (mehr) gibt –
# Programmdateien (exe/dll/config) sind davon ausgenommen und werden in Schritt 3 erneuert.
robocopy (Join-Path $src "web") $files /MIR /NFL /NDL /NJH /NJS /NP /XF *.exe *.dll *.config selbsttest.txt | Out-Null
if ($LASTEXITCODE -ge 8) { throw "Kopieren der Oberfläche fehlgeschlagen" }

Write-Host "3/5  Programmdateien kopieren ..."
$bin = Join-Path $src "ABC-Abenteuer\bin\Release\net48"
foreach ($f in "ABC-Abenteuer.exe", "ABC-Abenteuer.exe.config", "Microsoft.Web.WebView2.Core.dll", "Microsoft.Web.WebView2.WinForms.dll",
               "WebView2Loader.dll", "Tobii.EyeX.Client.dll", "Tobii.Interaction.Model.dll", "Tobii.Interaction.Net.dll") {
    Copy-Item (Join-Path $bin $f) $files -Force
}
Copy-Item (Join-Path $src "Starter\bin\Release\net48\ABC-Abenteuer.exe") (Join-Path $target "ABC-Abenteuer.exe") -Force
# Lizenzhinweise gehören zum weitergegebenen Programm
robocopy (Join-Path $src "lizenzen") (Join-Path $target "lizenzen") /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "Kopieren der Lizenztexte fehlgeschlagen" }
foreach ($f in "THIRD-PARTY-LICENSES.md", "LICENSE", "CHANGELOG.md") {
    if (Test-Path (Join-Path $src $f)) { Copy-Item (Join-Path $src $f) $target -Force }
}

Write-Host "4/5  Anleitung erstellen ..."
& python (Join-Path $src "anleitung-einbetten.py")
if ($LASTEXITCODE -ne 0) { throw "Anleitung konnte nicht erstellt werden" }

if ($OhneZip) { Write-Host "5/5  kein ZIP (Testversion) - fertig: $target"; return }
Write-Host "5/5  ZIP erstellen ..."
# Versionsnummer in den Dateinamen: 2.5.0 -> ABC-Abenteuer-2.5.zip, 2.5.1 -> ABC-Abenteuer-2.5.1.zip
$v = (Get-Item (Join-Path $files "ABC-Abenteuer.exe")).VersionInfo.ProductVersion.Split("+")[0]
$ver = [Version]$v
$short = if ($ver.Build -gt 0) { "{0}.{1}.{2}" -f $ver.Major, $ver.Minor, $ver.Build } else { "{0}.{1}" -f $ver.Major, $ver.Minor }
$zip = Join-Path (Split-Path $src -Parent) ("ABC-Abenteuer-{0}.zip" -f $short)
# Nur die noetigen Dateien einpacken (keine alten ZIP-Dateien oder Testreste aus dem Zielordner)
$stage = Join-Path ([IO.Path]::GetTempPath()) ("abc-zip-" + [Guid]::NewGuid().ToString("N"))
$pack = Join-Path $stage (Split-Path $target -Leaf)
New-Item -ItemType Directory -Force $pack | Out-Null
foreach ($f in "ABC-Abenteuer.exe", "Anleitung.html", "CHANGELOG.md", "LICENSE", "THIRD-PARTY-LICENSES.md", "files", "lizenzen") {
    $p = Join-Path $target $f
    if (Test-Path $p) { Copy-Item $p $pack -Recurse -Force }
}
Get-ChildItem $pack -Recurse -Include "selbsttest.txt", "_check*", "_bild*" | Remove-Item -Force
Compress-Archive -Path $pack -DestinationPath $zip -Force
Remove-Item $stage -Recurse -Force
Write-Host ("Fertig: Version {0}, ZIP {1} ({2:N1} MB)" -f $v, (Split-Path $zip -Leaf), ((Get-Item $zip).Length / 1MB))
