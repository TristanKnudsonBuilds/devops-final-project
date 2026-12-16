terraform {
  backend "s3" {
    bucket       = "itm350-devops-tfstate-339712912076"
    key          = "devops-final/terraform.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true
  }
}
