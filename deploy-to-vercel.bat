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

echo.
echo 2. Checking Vercel CLI login...
call vercel whoami >nul 2>&1
if errorlevel 1 (
  echo Vercel CLI is logged out. Opening login...
  call vercel login
)

echo.
echo 3. Linking to Vercel project lilsky...
call vercel link --yes --scope anshuman-singh-s-projects1 --project lilsky

echo.
echo 4. Deploying LILSKY to production on Vercel...
call vercel deploy --prod --yes

echo.
pause
