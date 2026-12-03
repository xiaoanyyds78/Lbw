param(
    [string]$Message = "更新项目"
)

$ErrorActionPreference = "Stop"
$repo = "git@github.com:xiaoanyyds78/Lbw.git"

if (-not (Test-Path ".git")) {
    git init
    git branch -m main
}

git add -A

$changes = git status --porcelain
if ($changes) {
    git commit -m $Message
} else {
    Write-Host "没有需要提交的改动"
}

$current = git remote get-url origin 2>$null
if ($current -ne $repo) {
    git remote remove origin 2>$null
    git remote add origin $repo
}

git push -u origin main
exit $LASTEXITCODE
