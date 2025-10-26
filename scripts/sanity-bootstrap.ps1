<#
  Sanity bootstrap (PowerShell)
  - Requires: @sanity/cli installed globally (`npm i -g @sanity/cli`)
  - Requires SANITY_PROJECT_ID and SANITY_DATASET env vars OR will prompt
  - Optionally requires SANITY_WRITE_TOKEN as env var to import dataset programmatically

  This script will run `sanity init` interactively if no token is provided.
#>
Param()

function Write-Notice($m){ Write-Host "[sanity-bootstrap] $m" -ForegroundColor Cyan }

if (-not (Get-Command sanity -ErrorAction SilentlyContinue)){
  Write-Host "sanity CLI not found. Install with: npm i -g @sanity/cli" -ForegroundColor Yellow
  exit 1
}

Write-Notice "Checking environment..."

$proj = $env:SANITY_PROJECT_ID
$dataset = $env:SANITY_DATASET

if (-not $proj -or -not $dataset){
  Write-Host "SANITY_PROJECT_ID or SANITY_DATASET not set. The script will run 'sanity init' interactively." -ForegroundColor Yellow
  Write-Notice "Running: sanity init"
  sanity init
  exit 0
}

Write-Notice "Project ID and dataset detected. Running basic setup..."

# Example: create dataset if missing
Write-Notice "Creating dataset (if missing): $dataset"
sanity dataset create $dataset -y

Write-Notice "Sanity bootstrap finished. Copy `sanity/schemas/project.js` into your studio's schemas and run the studio."
