param([string]$SourceDirectory = (Join-Path $PSScriptRoot '..\rendered'), [string[]]$IncludeStem)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

function ColorFrom([string]$value, $fallback) {
    if ([string]::IsNullOrWhiteSpace($value) -or $value -eq 'none') { return $fallback }
    try { return [System.Drawing.ColorTranslator]::FromHtml($value) } catch { return $fallback }
}
function DrawArrow($graphics, [float]$x1, [float]$y1, [float]$x2, [float]$y2, $color) {
    $angle = [Math]::Atan2($y2-$y1,$x2-$x1)
    $len=13.0; $half=6.0
    $bx=$x2-$len*[Math]::Cos($angle); $by=$y2-$len*[Math]::Sin($angle)
    $points=[System.Drawing.PointF[]]@(
        [System.Drawing.PointF]::new($x2,$y2),
        [System.Drawing.PointF]::new(($bx+$half*[Math]::Sin($angle)),($by-$half*[Math]::Cos($angle))),
        [System.Drawing.PointF]::new(($bx-$half*[Math]::Sin($angle)),($by+$half*[Math]::Cos($angle)))
    )
    $brush=[System.Drawing.SolidBrush]::new($color); $graphics.FillPolygon($brush,$points); $brush.Dispose()
}
function DrawPolyline($graphics, $points, $pen, [bool]$arrow) {
    if ($points.Count -lt 2) { return }
    for ($i=0; $i -lt $points.Count-1; $i++) { $graphics.DrawLine($pen,$points[$i],$points[$i+1]) }
    if ($arrow) { DrawArrow $graphics $points[$points.Count-2].X $points[$points.Count-2].Y $points[$points.Count-1].X $points[$points.Count-1].Y $pen.Color }
}

foreach ($svgFile in Get-ChildItem -LiteralPath $SourceDirectory -Filter '*.svg' -File | Where-Object { -not $IncludeStem -or $IncludeStem -contains $_.BaseName }) {
    $xml=[System.Xml.XmlDocument]::new()
    $xml.Load($svgFile.FullName)
    $svgRoot=$xml.DocumentElement
    $canvasWidth=[int]$svgRoot.GetAttribute('width')
    $canvasHeight=[int]$svgRoot.GetAttribute('height')
    if ($canvasWidth -le 0) { $canvasWidth=1800 }
    if ($canvasHeight -le 0) { $canvasHeight=1100 }
    $bitmap=[System.Drawing.Bitmap]::new($canvasWidth,$canvasHeight)
    $bitmap.SetResolution(96,96)
    $graphics=[System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode=[System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.TextRenderingHint=[System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $graphics.Clear([System.Drawing.Color]::White)
    $ns=[System.Xml.XmlNamespaceManager]::new($xml.NameTable); $ns.AddNamespace('s','http://www.w3.org/2000/svg')

    foreach ($el in $xml.SelectNodes('//s:rect | //s:line | //s:path | //s:text',$ns)) {
        $tag=$el.LocalName
        if ($tag -eq 'rect') {
            $x=[float]$el.GetAttribute('x'); $y=[float]$el.GetAttribute('y')
            $w=if($el.GetAttribute('width') -eq '100%'){$canvasWidth}else{[float]$el.GetAttribute('width')}
            $h=if($el.GetAttribute('height') -eq '100%'){$canvasHeight}else{[float]$el.GetAttribute('height')}
            $fill=ColorFrom $el.GetAttribute('fill') ([System.Drawing.Color]::White)
            if ($el.HasAttribute('fill-opacity')) { $alpha=[float]$el.GetAttribute('fill-opacity'); $fill=[System.Drawing.Color]::FromArgb([int](255*$alpha),$fill) }
            $brush=[System.Drawing.SolidBrush]::new($fill); $graphics.FillRectangle($brush,$x,$y,$w,$h); $brush.Dispose()
            $stroke=ColorFrom $el.GetAttribute('stroke') ([System.Drawing.Color]::Transparent)
            if ($stroke.A -gt 0) { $pen=[System.Drawing.Pen]::new($stroke,[Math]::Max(1,[float]$el.GetAttribute('stroke-width'))); if ($el.HasAttribute('stroke-dasharray')) { $pen.DashStyle=[System.Drawing.Drawing2D.DashStyle]::Dash }; $graphics.DrawRectangle($pen,$x,$y,$w,$h); $pen.Dispose() }
        }
        elseif ($tag -eq 'line') {
            $color=ColorFrom $el.GetAttribute('stroke') ([System.Drawing.Color]::DarkSlateGray)
            $pen=[System.Drawing.Pen]::new($color,[Math]::Max(1,[float]$el.GetAttribute('stroke-width')))
            if ($el.HasAttribute('stroke-dasharray')) { $pen.DashStyle=[System.Drawing.Drawing2D.DashStyle]::Dash }
            $x1=[float]$el.GetAttribute('x1');$y1=[float]$el.GetAttribute('y1');$x2=[float]$el.GetAttribute('x2');$y2=[float]$el.GetAttribute('y2')
            $graphics.DrawLine($pen,$x1,$y1,$x2,$y2)
            if ($el.GetAttribute('marker-end')) { DrawArrow $graphics $x1 $y1 $x2 $y2 $color }
            $pen.Dispose()
        }
        elseif ($tag -eq 'path') {
            $color=ColorFrom $el.GetAttribute('stroke') ([System.Drawing.Color]::DarkSlateGray)
            $pen=[System.Drawing.Pen]::new($color,[Math]::Max(1,[float]$el.GetAttribute('stroke-width')))
            if ($el.HasAttribute('stroke-dasharray')) { $pen.DashStyle=[System.Drawing.Drawing2D.DashStyle]::Dash }
            $nums=[regex]::Matches($el.GetAttribute('d'),'[-+]?(?:\d*\.)?\d+') | ForEach-Object { [float]$_.Value }
            $pts=@(); for ($i=0;$i+1 -lt $nums.Count;$i+=2) { $pts += [System.Drawing.PointF]::new($nums[$i],$nums[$i+1]) }
            $arrow=[bool]$el.GetAttribute('marker-end'); DrawPolyline $graphics $pts $pen $arrow; $pen.Dispose()
        }
        elseif ($tag -eq 'text') {
            $class=$el.GetAttribute('class'); $style=$el.ParentNode.SelectSingleNode('preceding-sibling::s:style',$ns)
            $size=16; $bold=$false
            switch ($class) { 'title' {$size=32;$bold=$true} 'subtitle' {$size=17} 'group' {$size=18;$bold=$true} 'node' {$size=17;$bold=$true} 'sub' {$size=13} 'edge' {$size=13;$bold=$true} 'small' {$size=13} 'legend' {$size=14;$bold=$true} }
            if ($el.HasAttribute('font-size')) { $size=[float]($el.GetAttribute('font-size') -replace 'px$','') }
            $fontStyle=if($bold){[System.Drawing.FontStyle]::Bold}else{[System.Drawing.FontStyle]::Regular}
            $font=[System.Drawing.Font]::new('Segoe UI',$size,$fontStyle,[System.Drawing.GraphicsUnit]::Pixel)
            $brush=[System.Drawing.SolidBrush]::new((ColorFrom $el.GetAttribute('fill') ([System.Drawing.Color]::FromArgb(32,51,72))))
            $format=[System.Drawing.StringFormat]::new(); switch ($el.GetAttribute('text-anchor')) {'middle' {$format.Alignment=[System.Drawing.StringAlignment]::Center} 'end' {$format.Alignment=[System.Drawing.StringAlignment]::Far} default {$format.Alignment=[System.Drawing.StringAlignment]::Near}}
            $x=[float]$el.GetAttribute('x'); $y=[float]$el.GetAttribute('y'); $text=$el.InnerText
            $tspans=$el.SelectNodes('s:tspan',$ns)
            if ($tspans.Count -gt 0) {
                $lineY=$y
                foreach ($span in $tspans) {
                    if ($span.HasAttribute('dy')) { $lineY += [float]$span.GetAttribute('dy') }
                    if ($span.HasAttribute('x')) { $x=[float]$span.GetAttribute('x') }
                    $graphics.DrawString($span.InnerText,$font,$brush,[System.Drawing.PointF]::new($x,$lineY-$size),$format)
                }
            } else {
                $graphics.DrawString($text,$font,$brush,[System.Drawing.PointF]::new($x,$y-$size),$format)
            }
            $format.Dispose();$font.Dispose();$brush.Dispose()
        }
    }
    $dest=[System.IO.Path]::ChangeExtension($svgFile.FullName,'.png')
    $bitmap.Save($dest,[System.Drawing.Imaging.ImageFormat]::Png)
    $graphics.Dispose();$bitmap.Dispose()
    Write-Output "Rendered $([System.IO.Path]::GetFileName($dest))"
}
