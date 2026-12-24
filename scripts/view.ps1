# Opens the finished site (folder "dist") on this computer.
# Nothing to install: Windows PowerShell is enough. Only this computer can reach it.
param([int]$Port = 4180, [switch]$NoBrowser)

$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\dist'))
if (-not (Test-Path (Join-Path $root 'index.html'))) { Write-Host 'The folder "dist" is missing. Run: npm install, then npm run build'; exit 1 }

$types = @{ '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript'; '.css' = 'text/css'; '.svg' = 'image/svg+xml'; '.webp' = 'image/webp'; '.jpg' = 'image/jpeg'; '.png' = 'image/png'; '.mp4' = 'video/mp4'; '.pdf' = 'application/pdf'; '.woff2' = 'font/woff2'; '.woff' = 'font/woff'; '.xml' = 'application/xml'; '.txt' = 'text/plain' }
$block = 1MB

$server = $null
for ($i = 0; $i -lt 20 -and -not $server; $i++) {
  $try = New-Object Net.HttpListener
  $try.Prefixes.Add("http://localhost:$Port/")
  try { $try.Start(); $server = $try } catch { $Port++ }
}
if (-not $server) { Write-Host 'No free port was found. Restart the computer and try again.'; exit 1 }

Write-Host "The site is open at http://localhost:$Port"
Write-Host 'Close this window to stop it.'
if (-not $NoBrowser) { Start-Process "http://localhost:$Port/" }

try {
  while ($server.IsListening) {
    $wait = $server.GetContextAsync()
    while (-not $wait.AsyncWaitHandle.WaitOne(250)) { }
    $request = $wait.Result.Request
    $answer = $wait.Result.Response
    try {
      $path = [Uri]::UnescapeDataString($request.Url.AbsolutePath)
      $file = [IO.Path]::GetFullPath((Join-Path $root ($path.TrimStart('/') -replace '/', '\')))
      if ($file -ne $root -and -not $file.StartsWith($root + '\')) { $file = Join-Path $root '404.html'; $answer.StatusCode = 404 }
      if ([IO.Directory]::Exists($file)) { $file = Join-Path $file 'index.html' }
      if (-not [IO.File]::Exists($file)) {
        $answer.StatusCode = 404
        $file = Join-Path $root $(if ($path -match '^/en(/|$)') { 'en\404.html' } else { '404.html' })
      }
      $type = $types[[IO.Path]::GetExtension($file).ToLower()]
      $answer.ContentType = $(if ($type) { $type } else { 'application/octet-stream' })
      $answer.AddHeader('Accept-Ranges', 'bytes')

      $stream = New-Object IO.FileStream($file, [IO.FileMode]::Open, [IO.FileAccess]::Read, [IO.FileShare]::Read)
      try {
        $start = [long]0; $length = $stream.Length
        # Films are sent in pieces, which also lets the visitor jump anywhere in them.
        if ($answer.StatusCode -eq 200 -and "$($request.Headers['Range'])" -match '^bytes=(\d+)-(\d*)$') {
          $start = [long]$Matches[1]
          if ($start -ge $stream.Length) { $answer.StatusCode = 416; $length = 0 }
          else {
            $end = $(if ($Matches[2]) { [Math]::Min([long]$Matches[2], $stream.Length - 1) } else { $stream.Length - 1 })
            $end = [Math]::Min($end, $start + $block - 1)
            $length = $end - $start + 1
            $answer.StatusCode = 206
            $answer.AddHeader('Content-Range', "bytes $start-$end/$($stream.Length)")
          }
        }
        $answer.ContentLength64 = $length
        if ($request.HttpMethod -ne 'HEAD' -and $length -gt 0) {
          [void]$stream.Seek($start, [IO.SeekOrigin]::Begin)
          $buffer = New-Object byte[] 65536
          while ($length -gt 0) {
            $read = $stream.Read($buffer, 0, [Math]::Min($buffer.Length, $length))
            if ($read -le 0) { break }
            $answer.OutputStream.Write($buffer, 0, $read)
            $length -= $read
          }
        }
      } finally { $stream.Dispose() }
      $answer.Close()
    } catch { try { $answer.Abort() } catch { } } # the browser stopped listening, for example when leaving a film
  }
} finally { $server.Close() }
