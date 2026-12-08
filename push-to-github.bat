@echo off
setlocal
cd /d "%~dp0"

echo 1. Copying LILSKY images into public\images\...
if not exist "public\images" mkdir "public\images"
set "SRC=C:\Users\anshu\.gemini\antigravity\brain\2211c42d-77a1-42d8-826a-bc381e2332a6"
copy /y "%SRC%\lilsky_hero_editorial_1796758451791.jpg" "public\images\hero-lilsky.jpg" >nul
copy /y "%SRC%\lilsky_play_editorial_1796758456556.jpg" "public\images\col-play.jpg" >nul
copy /y "%SRC%\lilsky_create_flatlay_1796758450441.jpg" "public\images\col-create.jpg" >nul
copy /y "%SRC%\lilsky_imagine_play_tent_1796758472099.jpg" "public\images\col-imagine.jpg" >nul
copy /y "%SRC%\lilsky_custom_gift_box_1796758469879.jpg" "public\images\col-custom.jpg" >nul
copy /y "%SRC%\lilsky_everyday_collection_1796758470880.jpg" "public\images\col-everyday.jpg" >nul
copy /y "%SRC%\lilsky_celebrate_collection_1796758471905.jpg" "public\images\col-celebrate.jpg" >nul
copy /y "%SRC%\lilsky_artisan_hands_stitching_1796758471263.jpg" "public\images\artisan-story.jpg" >nul

echo 2. Initializing Git repository in LilSky Website...
if not exist ".git" (
  git init -b main
)

git remote get-url origin >nul 2>&1
if errorlevel 1 (
  git remote add origin https://github.com/anshuman2728/LilSky.git
) else (
  git remote set-url origin https://github.com/anshuman2728/LilSky.git
)

echo 3. Installing post-commit hook for automatic push...
if not exist ".git\hooks" mkdir ".git\hooks"
(
  echo #!/bin/sh
  echo git push origin main
) > ".git\hooks\post-commit"

echo 4. Staging, committing, and pushing to GitHub...
git add -A
git commit -m "Initial commit: LILSKY website"
git push -u origin main

echo.
if errorlevel 1 (
  echo Push did not complete. Check any Git/GitHub message above.
) else (
  echo Done! Code pushed to https://github.com/anshuman2728/LilSky.git
)
pause
