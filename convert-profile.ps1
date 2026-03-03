Add-Type -AssemblyName System.Drawing
$imgPath = "e:\Portfolio\client\public\profile.png"
$outPath = "e:\Portfolio\client\public\profile.jpg"
$img = [System.Drawing.Image]::FromFile($imgPath)
$img.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$img.Dispose()

