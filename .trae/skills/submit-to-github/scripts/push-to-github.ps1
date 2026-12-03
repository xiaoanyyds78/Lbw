param(
    [string]$Message = "更新项目"
)

$ErrorActionPreference = "Continue"
$repo = "ssh://git@ssh.github.com:443/xiaoanyyds78/Lbw.git"

if (-not (Test-Path ".git")) {
    git init
    git branch -m main
}

git add -A
if ($LASTEXITCODE -ne 0) { throw "git add 失败" }

$changes = git status --porcelain
if ($changes) {
    git commit -m $Message
    if ($LASTEXITCODE -ne 0) { throw "git commit 失败" }
} else {
    Write-Host "没有需要提交的改动"
}

$remotes = @(git remote)
if ($remotes -contains "origin") {
    $current = git remote get-url origin
    if ($current -ne $repo) { git remote set-url origin $repo }
} else {
    git remote add origin $repo
}

git push -u origin main
exit $LASTEXITCODE
