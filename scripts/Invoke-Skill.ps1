<#
.SYNOPSIS
PowerShell runner for ai-image-upscaler.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-image-upscaler'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'EN: Activate when a user needs to enlarge low-resolution product photos, AI-generated artwork, portraits, or banners without blur or pixelation',
    'EN: Activate when preparing digital images for physical printing (posters, packaging, lookbooks) that require 300 DPI sizing and clean edge fidelity',
    'VI: Kích hoạt khi người dùng cần phóng to ảnh sản phẩm mờ, ảnh AI, ảnh chân dung hoặc banner mà không bị vỡ hạt'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Image Upscaler - Guide super-resolution upscaling, detail enhancement, artifact cleanup, and print DPI prep | Tối ưu nâng cấp độ phân giải ảnh sắc nét, khử nhiễu và chuẩn hóa chất lượng in ấn'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
