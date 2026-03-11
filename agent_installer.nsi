; SmartRemote Agent Installer Script (NSIS)
; Use with NSIS 3.0+

!define APPNAME "SmartRemote Agent"
!define COMPANYNAME "SmartRemote"
!define DESCRIPTION "Remote Access Agent Service"
!define VERSION "1.0.0"

; Main Install Settings
OutFile "agent.exe"

InstallDir "$PROGRAMFILES64\SmartRemote\Agent"
RequestExecutionLevel admin

; Use Modern UI
!include "MUI2.nsh"
!define MUI_ABORTWARNING

; Pages
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES

!define MUI_FINISHPAGE_RUN "$INSTDIR\agent_app.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Launch SmartRemote Agent Now"
!insertmacro MUI_PAGE_FINISH

; Uninstaller Pages
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "English"

Section "Install"
    ; Access ProgramData
    SetShellVarContext all

    ; Force close any running instances
    nsExec::Exec 'taskkill /F /IM agent_server.exe'
    nsExec::Exec 'taskkill /F /IM agent_service.exe'
    nsExec::Exec 'net stop SmartRemoteAgent'
    Sleep 1000

    SetOutPath "$INSTDIR"

    ; Clean up old flags
    Delete "$APPDATA\SmartRemote\Agent\first_run_done.flag"
    Delete "$PROGRAMDATA\SmartRemote\Agent\first_run_done.flag"

    ; Install Files (Assuming they are in dist folder)
    File "dist\agent_server.exe"
    File "dist\agent_service.exe"
    File "dist\uninstall_challenge.exe"
    File "uninstall.pwd" ; Default password file if exists
    
    ; Create Start Menu Shortcut
    CreateDirectory "$SMPROGRAMS\${APPNAME}"
    ; Optional: Shortcut to manually start service if needed, or a "Status" app?
    ; For "Hidden", maybe no shortcuts except Uninstall.
    ; CreateShortcut "$SMPROGRAMS\${APPNAME}\Uninstall Agent.lnk" "$INSTDIR\uninstall.exe"
    
    ; --- SERVICE REGISTRATION ---
    ; Install the Service
    ExecWait '"$INSTDIR\agent_service.exe" install'
    ; Start the Service
    ExecWait '"$INSTDIR\agent_service.exe" start'

    ; Show Agent ID (Installer Logic)
    ; We can run a focused script or just rely on the Agent Service to run.
    ; User Requirement: "On FIRST RUN ONLY... Show popup".
    ; Since Service Session 0 issues, we should launch a Helper here to show it.
    ; Ideally agent_server.exe --show-id
    ; Exec '"$INSTDIR\agent_server.exe" --show-id' 

    ; Create Uninstaller
    WriteUninstaller "$INSTDIR\uninstall.exe"

    ; Registry keys
    WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APPNAME}" "DisplayName" "${APPNAME}"
    WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APPNAME}" "UninstallString" '"$INSTDIR\uninstall.exe"'
    WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APPNAME}" "Publisher" "${COMPANYNAME}"
    WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APPNAME}" "DisplayVersion" "${VERSION}"
SectionEnd

Section "Uninstall"
    ; Challenge for Password
    ExecWait '"$INSTDIR\uninstall_challenge.exe"' $0
    StrCmp $0 0 continue_uninstall
    Abort "Incorrect password or cancelled."

    continue_uninstall:
    ; Stop and Remove Service
    ExecWait 'net stop SmartRemoteAgent'
    ExecWait '"$INSTDIR\agent_service.exe" remove'
    
    ; Kill processes if stuck
    nsExec::Exec 'taskkill /F /IM agent_server.exe'

    ; Remove files
    Delete "$INSTDIR\uninstall.exe"
    Delete "$INSTDIR\agent_server.exe"
    Delete "$INSTDIR\agent_service.exe"
    Delete "$INSTDIR\uninstall_challenge.exe"
    Delete "$INSTDIR\uninstall.pwd"
    RMDir /r "$SMPROGRAMS\${APPNAME}"
    RMDir /r "$INSTDIR"

    ; Remove registry keys
    DeleteRegKey HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APPNAME}"
SectionEnd
