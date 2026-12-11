# Chat Unificado — instalador oficial para Windows 10/11
# Uso: irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$global:LASTEXITCODE = 0

$Owner = 'p3drog4'
$Repository = 'CU'
$Branch = 'main'
$MinimumNodeMajor = 22
$InstallRoot = Join-Path $env:LOCALAPPDATA 'Programs\ChatUnificado'
$TempRoot = Join-Path $env:TEMP ('ChatUnificado-' + [guid]::NewGuid().ToString('N'))
$ZipPath = Join-Path $TempRoot 'source.zip'
$ExtractRoot = Join-Path $TempRoot 'source'
$StagingRoot = Join-Path $TempRoot 'install'
$BackupRoot = Join-Path $TempRoot 'previous'

function Write-Step([string]$Message) {
    Write-Host "`n[$Message]" -ForegroundColor Cyan
}

function New-ChatShortcut([string]$ShortcutPath, [string]$PowerShellExe, [string]$LauncherPath, [string]$WorkingDirectory) {
    $shell = New-Object -ComObject WScript.Shell
    $shortcut = $shell.CreateShortcut($ShortcutPath)
    $shortcut.TargetPath = $PowerShellExe
    $shortcut.Arguments = "-NoExit -ExecutionPolicy Bypass -File `"$LauncherPath`""
    $shortcut.WorkingDirectory = $WorkingDirectory
    $shortcut.Description = 'Iniciar o Chat Unificado para OBS'
    $shortcut.IconLocation = "$env:SystemRoot\System32\shell32.dll,220"
    $shortcut.Save()
}

try {
    Write-Host '==============================================' -ForegroundColor Magenta
    Write-Host '       CHAT UNIFICADO — INSTALACAO' -ForegroundColor Magenta
    Write-Host '==============================================' -ForegroundColor Magenta

    if ($env:OS -ne 'Windows_NT') {
        throw 'Este instalador automatico foi preparado para Windows 10/11.'
    }

    Write-Step 'Verificando Node.js'
    $nodeCommand = Get-Command 'node.exe' -ErrorAction SilentlyContinue
    if (-not $nodeCommand) {
        throw 'Node.js nao encontrado. Instale Node.js LTS (versao 22 ou superior) em https://nodejs.org/ e execute este comando novamente.'
    }
    $nodeVersionText = (& $nodeCommand.Source --version 2>$null).Trim()
    if ($nodeVersionText -notmatch '^v?(\d+)\.') {
        throw 'Nao foi possivel identificar a versao do Node.js. Reinstale Node.js LTS e tente novamente.'
    }
    $nodeMajor = [int]$Matches[1]
    if ($nodeMajor -lt $MinimumNodeMajor) {
        throw "O Chat Unificado requer Node.js $MinimumNodeMajor ou superior. Versao encontrada: $nodeVersionText. Atualize em https://nodejs.org/."
    }

    $npmCommand = Get-Command 'npm.cmd' -ErrorAction SilentlyContinue
    if (-not $npmCommand) {
        throw 'npm nao foi encontrado. Reinstale Node.js LTS, que inclui npm, e abra um novo PowerShell.'
    }

    # Evita substituir arquivos enquanto o servidor estiver ativo e detecta conflitos de porta.
    $existingState = $null
    try {
        $existingState = Invoke-RestMethod -Uri 'http://127.0.0.1:8000/api/state' -TimeoutSec 2 -ErrorAction Stop
    } catch {
        # Se não for o Chat Unificado, a verificação TCP abaixo identificará eventual conflito.
    }
    if ($null -ne $existingState -and $null -ne $existingState.youtube) {
        throw 'O Chat Unificado já está em execução na porta 8000. Feche a janela do servidor (CTRL+C) e execute a instalação novamente.'
    }

    $tcpProbe = [System.Net.Sockets.TcpClient]::new()
    $portInUse = $false
    try {
        $connectAttempt = $tcpProbe.BeginConnect('127.0.0.1', 8000, $null, $null)
        if ($connectAttempt.AsyncWaitHandle.WaitOne(500)) {
            try { $tcpProbe.EndConnect($connectAttempt); $portInUse = $tcpProbe.Connected } catch { }
        }
    } finally {
        $tcpProbe.Close()
    }
    if ($portInUse) {
        throw 'A porta 8000 já está sendo usada por outro programa. Feche o programa que está usando essa porta e tente novamente.'
    }

    New-Item -ItemType Directory -Path $TempRoot -Force | Out-Null
    New-Item -ItemType Directory -Path $ExtractRoot -Force | Out-Null
    New-Item -ItemType Directory -Path $StagingRoot -Force | Out-Null

    Write-Step 'Baixando arquivos oficiais do GitHub (sem Git)'
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $ArchiveUrl = "https://codeload.github.com/$Owner/$Repository/zip/refs/heads/$Branch"
    Invoke-WebRequest -Uri $ArchiveUrl -OutFile $ZipPath -UseBasicParsing
    if (-not (Test-Path $ZipPath) -or (Get-Item $ZipPath).Length -lt 10000) {
        throw 'O arquivo baixado do GitHub parece incompleto. Verifique sua conexao e tente novamente.'
    }

    Expand-Archive -LiteralPath $ZipPath -DestinationPath $ExtractRoot -Force
    $SourceRoot = Get-ChildItem -LiteralPath $ExtractRoot -Directory | Select-Object -First 1
    if (-not $SourceRoot) { throw 'O ZIP do GitHub nao contem a pasta do projeto.' }

    foreach ($RequiredPath in @('package.json', 'bin\chat-unificado.js', 'src\server.mjs', 'public\chat-unificado.html')) {
        if (-not (Test-Path (Join-Path $SourceRoot.FullName $RequiredPath))) {
            throw "Arquivo obrigatorio ausente no repositorio: $RequiredPath"
        }
    }

    Get-ChildItem -LiteralPath $SourceRoot.FullName -Force | ForEach-Object {
        Copy-Item -LiteralPath $_.FullName -Destination $StagingRoot -Recurse -Force
    }

    Write-Step 'Instalando dependencias'
    Push-Location $StagingRoot
    try {
        & $npmCommand.Source 'install' '--omit=dev' '--no-audit' '--no-fund'
        if ($LASTEXITCODE -ne 0) { throw "npm install terminou com codigo $LASTEXITCODE." }
    } finally {
        Pop-Location
    }

    Write-Step 'Preparando atalho e instalacao local'
    $LauncherPath = Join-Path $StagingRoot 'Iniciar-Chat-Unificado.ps1'
    $LauncherContent = @'
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Node = (Get-Command 'node.exe' -ErrorAction Stop).Source
& $Node (Join-Path $PWD 'bin\chat-unificado.js')
if ($LASTEXITCODE -ne 0) {
    Write-Host 'O Chat Unificado foi encerrado com erro. Confira as mensagens acima.' -ForegroundColor Red
    Read-Host 'Pressione Enter para fechar esta janela'
}
'@
    Set-Content -LiteralPath $LauncherPath -Value $LauncherContent -Encoding UTF8

    $Parent = Split-Path -Parent $InstallRoot
    New-Item -ItemType Directory -Path $Parent -Force | Out-Null
    if (Test-Path $InstallRoot) {
        Move-Item -LiteralPath $InstallRoot -Destination $BackupRoot -Force
    }
    try {
        Move-Item -LiteralPath $StagingRoot -Destination $InstallRoot -Force
    } catch {
        if (Test-Path $BackupRoot) { Move-Item -LiteralPath $BackupRoot -Destination $InstallRoot -Force }
        throw
    }

    $Desktop = [Environment]::GetFolderPath('Desktop')
    $StartMenu = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs'
    New-Item -ItemType Directory -Path $StartMenu -Force | Out-Null
    $PowerShellExe = (Get-Process -Id $PID).Path
    $InstalledLauncher = Join-Path $InstallRoot 'Iniciar-Chat-Unificado.ps1'
    New-ChatShortcut (Join-Path $Desktop 'Chat Unificado.lnk') $PowerShellExe $InstalledLauncher $InstallRoot
    New-ChatShortcut (Join-Path $StartMenu 'Chat Unificado.lnk') $PowerShellExe $InstalledLauncher $InstallRoot

    if (Test-Path $BackupRoot) { Remove-Item -LiteralPath $BackupRoot -Recurse -Force }

    Write-Host "`nInstalacao concluida!" -ForegroundColor Green
    Write-Host 'Atalho criado: Chat Unificado (Area de Trabalho e Menu Iniciar).'
    Write-Host 'O servidor sera iniciado em uma nova janela do PowerShell.'
    Write-Host 'Mantenha a janela do servidor aberta durante a transmissao.'
    $StartArguments = "-NoExit -ExecutionPolicy Bypass -File `"$InstalledLauncher`""
    Start-Process -FilePath $PowerShellExe -ArgumentList $StartArguments -WorkingDirectory $InstallRoot
}
catch {
    Write-Host "`nNao foi possivel concluir a instalacao:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host "`nCorrija o requisito indicado e execute novamente o comando oficial." -ForegroundColor Yellow
    $global:LASTEXITCODE = 1
}
finally {
    if (Test-Path $TempRoot) {
        Remove-Item -LiteralPath $TempRoot -Recurse -Force -ErrorAction SilentlyContinue
    }
}
