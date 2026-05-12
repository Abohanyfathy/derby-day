$path = "index.html"
$bytes = [System.IO.File]::ReadAllBytes($path)
$text = [System.Text.Encoding]::UTF8.GetString($bytes)

try {
    # Attempt to reverse double/triple UTF-8 encoding
    $temp = [System.Text.Encoding]::GetEncoding("iso-8859-1").GetBytes($text)
    $text2 = [System.Text.Encoding]::UTF8.GetString($temp)
    
    $temp2 = [System.Text.Encoding]::GetEncoding("iso-8859-1").GetBytes($text2)
    $text3 = [System.Text.Encoding]::UTF8.GetString($temp2)
    
    [System.IO.File]::WriteAllText($path, $text3, [System.Text.Encoding]::UTF8)
    Write-Host "Repair attempt 1 complete."
} catch {
    Write-Host "Repair attempt 1 failed: $_"
}
