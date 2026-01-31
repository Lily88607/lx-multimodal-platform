@echo off
chcp 65001 >nul
echo 正在构建项目，请稍候...
call pnpm run build
if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo 构建成功！
    echo ========================================
    echo 构建好的文件已保存在 dist 文件夹中
    echo 您可以将整个 dist 文件夹复制到任何位置
    echo 然后打开 dist/index.html 即可查看网页
    echo ========================================
    pause
) else (
    echo.
    echo 构建失败，请检查错误信息
    echo 如果 pnpm 未安装，请先运行: npm install -g pnpm
    pause
)



