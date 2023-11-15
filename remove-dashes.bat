@echo off

pushd "%~dp0"

cd bin

call npm install
call npm run remove-dashes

popd

pause
