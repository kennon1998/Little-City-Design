$ErrorActionPreference = 'Stop'
$taskStage = Join-Path $PSScriptRoot 'restocking-patch'
$taskProject = 'C:/Users/kenno/OneDrive/Desktop/cLAUDEEEE/LittleCity/BigCity'
foreach ($taskFile in Get-ChildItem -LiteralPath $taskStage -File -Recurse) {
    $taskRelative = $taskFile.FullName.Substring($taskStage.Length + 1)
    $taskDestination = Join-Path $taskProject $taskRelative
    if (-not [IO.Path]::GetFullPath($taskDestination).StartsWith([IO.Path]::GetFullPath($taskProject) + [IO.Path]::DirectorySeparatorChar)) { throw 'Destination outside project' }
    Copy-Item -LiteralPath $taskFile.FullName -Destination $taskDestination
    Write-Output $taskRelative
}
