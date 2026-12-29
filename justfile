# List available recipes
default:
    @just --list

# Install dependencies
install:
    composer install
    npm ci

# Update dependencies
update:
    composer update
    npm update

# Watch and build assets in development
dev:
    npm run dev

# Build assets for production
build:
    npm run build

# Run tests
test:
    vendor/bin/phpunit
    npm test

# Run all checks
check: test

# Run the checks GitHub runs, with the installed dependencies
verify: test
    npm run build
