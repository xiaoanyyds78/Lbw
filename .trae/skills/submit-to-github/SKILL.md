---
name: submit-to-github
description: Commit local changes and push the 乐学喵 project to the GitHub repo Lbw via the existing SSH key. Use when the user says 提交到github, 提交代码, push 到 GitHub, or asks to commit and push this project. Do not use for creating repos, changing branches, or other remotes.
---

# 提交到 GitHub

把当前项目（`d:\乐学喵`）的改动提交并推送到 `xiaoanyyds78/Lbw`。

远端仓库的 HTTPS 地址是 `https://github.com/xiaoanyyds78/Lbw.git`，认证使用本机已配置的 SSH 公钥（`~/.ssh/id_ed25519`），因此远端 URL 用 SSH 形式 `git@github.com:xiaoanyyds78/Lbw.git`。

## 执行

直接运行脚本 [push-to-github.ps1](scripts/push-to-github.ps1)，默认提交信息为“更新项目”，可传入自定义信息：

```powershell
powershell -ExecutionPolicy Bypass -File .trae/skills/submit-to-github/scripts/push-to-github.ps1 -Message "更新我的课程页面"
```

脚本按顺序完成：

1. 若还没有 `.git`，执行 `git init` 并把分支改名为 `main`。
2. `git add -A`，有改动才提交（提交信息用中文描述改动）。
3. 把 `origin` 设为 `git@github.com:xiaoanyyds78/Lbw.git`（已存在且不同则覆盖）。
4. `git push -u origin main`。

## 失败处理

- 推送报 `Permission denied (publickey)`：公钥未添加到 GitHub 账号，提示用户在 GitHub → Settings → SSH and GPG keys 中添加 `~/.ssh/id_ed25519.pub` 的内容，并说明可用 `ssh -T git@github.com` 验证。
- 报 `remote origin already exists`：脚本已处理远程覆盖，无需手工干预。
- 没有改动时脚本会输出“没有需要提交的改动”，仍会执行 push 同步远端。
- 不要用 `git push --force`，不要改动主分支保护设置。
