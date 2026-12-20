# check-links.ps1: kiểm tra liên kết tương đối trong content/en/
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$broken = 0
$linkCount = 0
$files = Get-ChildItem -Path "content/en" -Filter "*.md" -Recurse

foreach ($file in $files) {
    $dir = $file.DirectoryName
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    $matches = [regex]::Matches($content, '\]\(([^)]+\.md)\)')

    foreach ($m in $matches) {
        $linkCount++
        $link = $m.Groups[1].Value
        $target = Join-Path $dir $link
        if (-not (Test-Path -LiteralPath $target)) {
            Write-Output "BROKEN: $($file.FullName) -> $link"
            $broken++
        }
    }
}

Write-Output "Đã quét $($files.Count) file, $linkCount liên kết."
if ($broken -eq 0) {
    Write-Output "OK: không có liên kết gãy."
}
else {
    Write-Output "Tổng số liên kết gãy: $broken"
}
exit $broken