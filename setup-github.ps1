$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "1. Copying generated images into public\images\..." -ForegroundColor Cyan
$src = "C:\Users\anshu\.gemini\antigravity\brain\2211c42d-77a1-42d8-826a-bc381e2332a6"
New-Item -ItemType Directory -Force -Path "public\images" | Out-Null
$images = @{
  "lilsky_hero_editorial_1796758451791.jpg"        = "hero-lilsky.jpg"
  "lilsky_play_editorial_1796758456556.jpg"        = "col-play.jpg"
  "lilsky_create_flatlay_1796758450441.jpg"        = "col-create.jpg"
  "lilsky_imagine_play_tent_1796758472099.jpg"     = "col-imagine.jpg"
  "lilsky_custom_gift_box_1796758469879.jpg"       = "col-custom.jpg"
  "lilsky_everyday_collection_1796758470880.jpg"   = "col-everyday.jpg"
  "lilsky_celebrate_collection_1796758471905.jpg"  = "col-celebrate.jpg"
  "lilsky_artisan_hands_stitching_1796758471263.jpg" = "artisan-story.jpg"
}
foreach ($pair in $images.GetEnumerator()) {
  $from = Join-Path $src $pair.Key
  $to = Join-Path "public\images" $pair.Value
  if (Test-Path $from) {
    Copy-Item $from $to -Force
  }
}

Write-Host "2. Initializing local Git repository for LilSky Website..." -ForegroundColor Cyan
if (-not (Test-Path ".git")) {
  git init -b main
}

$remoteUrl = "https://github.com/anshuman2728/LilSky.git"
$existingRemote = git remote 2>$null
if ($existingRemote -contains "origin") {
  git remote set-url origin $remoteUrl
} else {
  git remote add origin $remoteUrl
}

Write-Host "3. Installing post-commit hook for automatic push on commit..." -ForegroundColor Cyan
$hookPath = Join-Path ".git\hooks" "post-commit"
[IO.File]::WriteAllText($hookPath, "#!/bin/sh`ngit push origin main`n")

Write-Host "4. Staging, committing, and pushing to GitHub..." -ForegroundColor Cyan
git add -A
$status = git status --porcelain
if ($status) {
  git commit -m "Initial commit: LILSKY website"
}
git push -u origin main

Write-Host "`nDone! Your LILSKY project is pushed to $remoteUrl" -ForegroundColor Green
Write-Host "To auto-commit & push on every future file change, run: .\auto-sync-github.ps1" -ForegroundColor Yellow
