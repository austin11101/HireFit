param(
    [string]$RenderedDirectory = (Join-Path $PSScriptRoot '..\rendered'),
    [string]$OutputPath = (Join-Path $PSScriptRoot '..\rendered\D00-diagram-contact-sheet.png')
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$stems = @(
    'D01-system-context','D02-container-architecture','D03-backend-components',
    'D04-frontend-architecture','D05-logical-domain-model','D06-proposed-database-erd',
    'D07-application-lifecycle','D08-cv-processing-sequence','D09-matching-assessment-architecture',
    'D10-assessment-sequence','D11-tenant-authorization','D12-deployment-architecture'
)
$tileWidth=560; $tileHeight=340; $margin=24; $titleHeight=72
$canvas=[System.Drawing.Bitmap]::new($margin+3*($tileWidth+$margin),$titleHeight+$margin+4*($tileHeight+$margin))
$graphics=[System.Drawing.Graphics]::FromImage($canvas)
$graphics.Clear([System.Drawing.Color]::White)
$graphics.SmoothingMode=[System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$titleFont=[System.Drawing.Font]::new('Segoe UI',25,[System.Drawing.FontStyle]::Bold)
$labelFont=[System.Drawing.Font]::new('Segoe UI',14,[System.Drawing.FontStyle]::Bold)
$brush=[System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(32,51,72))
$graphics.DrawString('HireFit — Proposed Design Diagrams D01–D12',$titleFont,$brush,[single]$margin,[single]18)
for($i=0;$i -lt $stems.Count;$i++) {
    $path=Join-Path $RenderedDirectory ($stems[$i]+'.png')
    if(-not (Test-Path -LiteralPath $path)) { throw "Missing rendered diagram: $path" }
    $image=[System.Drawing.Image]::FromFile($path)
    $col=$i%3; $row=[Math]::Floor($i/3)
    $x=$margin+$col*($tileWidth+$margin); $y=$titleHeight+$margin+$row*($tileHeight+$margin)
    $label=$stems[$i] -replace '^(D\d+)-','$1  '
    if ($stems[$i] -eq 'D06-proposed-database-erd') { $label='D06  schema relationship map' }
    $graphics.DrawString($label,$labelFont,$brush,[single]($x+6),[single]($y+4))
    $box=[System.Drawing.Rectangle]::new($x,$y+32,$tileWidth,$tileHeight-32)
    $graphics.DrawImage($image,$box)
    $image.Dispose()
}
$parent=Split-Path -Parent $OutputPath
if(-not (Test-Path -LiteralPath $parent)) { New-Item -ItemType Directory -Path $parent | Out-Null }
$canvas.Save($OutputPath,[System.Drawing.Imaging.ImageFormat]::Png)
$brush.Dispose();$titleFont.Dispose();$labelFont.Dispose();$graphics.Dispose();$canvas.Dispose()
Write-Output "Rendered $(Split-Path -Leaf $OutputPath)"
