@echo off
title Portfolio - Asmae Badaoui
powershell -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0scripts\view.ps1"
if errorlevel 1 pause
