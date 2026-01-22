@echo off
echo Initializing Git repository...
git init

echo Adding files...
git add .

echo Committing files...
git commit -m "Initial commit for Greenpa Infotech"

echo Renaming branch to main...
git branch -M main

echo Adding remote origin...
git remote add origin https://github.com/PerumalHacker/greenpa-infotech.git

echo Pushing to GitHub...
echo Note: A window may pop up asking you to sign in to GitHub.
git push -u origin main

echo Done!
pause
