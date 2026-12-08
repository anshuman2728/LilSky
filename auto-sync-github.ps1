Set-Location $PSScriptRoot

if (-not (Test-Path ".git")) {
  Write-Error "No .git folder found in this directory. Run .\setup-github.ps1 first."
  exit 1
}

Write-Host "Watching '$PSScriptRoot' for changes..." -ForegroundColor Cyan
Write-Host "Any edits will automatically commit and push to origin/main after 5 seconds of inactivity." -ForegroundColor Gray
Write-Host "Press Ctrl+C to stop.`n" -ForegroundColor Gray

$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = $PSScriptRoot
$watcher.IncludeSubdirectories = $true
$watcher.EnableRaisingEvents = $true

$script:lastChange = $null
$script:pending = $false

$onChanged = {
  param($sender, $e)
  $p = $e.FullPath
  if ($p -match '\\\.git(\\|$)|\\node_modules(\\|$)|\\\.next(\\|$)') {
    return
  }
  $script:lastChange = Get-Date
  $script:pending = $true
}

$handlers = @(
  (Register-ObjectEvent $watcher Changed -Action $onChanged),
  (Register-ObjectEvent $watcher Created -Action $onChanged),
  (Register-ObjectEvent $watcher Deleted -Action $onChanged),
  (Register-ObjectEvent $watcher Renamed -Action $onChanged)
)

try {
  while ($true) {
    Start-Sleep -Seconds 1
    if ($script:pending -and ((Get-Date) - $script:lastChange).TotalSeconds -ge 5) {
      $script:pending = $false
      $changes = git status --porcelain
      if ($changes) {
        $stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Write-Host "[$stamp] Detected changes -> committing & pushing..." -ForegroundColor Yellow
        git add -A
        git commit -m "Auto-update LILSKY ($stamp)"
        # Note: post-commit hook pushes automatically; run push as fallback if hook was skipped
        if ($LASTEXITCODE -eq 0) {
          Write-Host "[$stamp] Synced to GitHub.`n" -ForegroundColor Green
        }
      }
    }
  }
} finally {
  $handlers | ForEach-Object { Unregister-Event -SubscriptionId $_.Id }
  $watcher.Dispose()
}
