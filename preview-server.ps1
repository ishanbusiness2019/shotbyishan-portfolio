# Local preview server for the SHOTBYISHAN portfolio (Windows, no installs needed).
# Serves this folder at http://localhost:8000 so YouTube and Instagram players work.
# Close this window to stop the server.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8000
$types = @{
  '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'
  '.json'='application/json'; '.svg'='image/svg+xml'; '.webp'='image/webp'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'
  '.png'='image/png'; '.mp4'='video/mp4'; '.pdf'='application/pdf'; '.md'='text/plain; charset=utf-8'; '.ico'='image/x-icon'
}
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
try { $listener.Start() } catch { Write-Host "Port $port is busy. Close the other preview window and try again." -ForegroundColor Red; Read-Host 'Press Enter to exit'; exit 1 }
Write-Host "SHOTBYISHAN preview running at http://localhost:$port  (close this window to stop)" -ForegroundColor Green
Start-Process "http://localhost:$port/"
while ($listener.IsListening) {
  $ctx = $listener.GetContext(); $res = $ctx.Response
  try {
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ($rel -eq '' -or $rel.EndsWith('/')) { $rel += 'index.html' }
    $path = [IO.Path]::GetFullPath((Join-Path $root $rel))
    if (-not $path.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $path -PathType Leaf)) {
      $res.StatusCode = 404; $b = [Text.Encoding]::UTF8.GetBytes('Not found')
    } else {
      $ext = [IO.Path]::GetExtension($path).ToLower()
      $res.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' }
      $res.Headers.Add('Cache-Control','no-store')
      $b = [IO.File]::ReadAllBytes($path)
    }
    $res.ContentLength64 = $b.Length; $res.OutputStream.Write($b, 0, $b.Length)
  } catch { $res.StatusCode = 500 } finally { $res.OutputStream.Close() }
}
