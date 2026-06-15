# --- VARIABLES ---
container := "urbanmap"

# --- DOCKER ---
dev:
    docker compose up --build

dev-detached:
    docker compose up -d --build

down:
    docker compose down

rebuild:
    docker compose down -v
    docker compose up --build

logs:
    docker compose logs -f

shell:
    docker compose exec {{container}} sh

# --- NPM ---
install package:
    docker compose exec {{container}} npm install {{package}}

install-dev package:
    docker compose exec {{container}} npm install -D {{package}}

# --- ANGULAR CLI ---
ng cmd:
    docker compose exec {{container}} npx ng {{cmd}}

# --- GENERATORS ---
g-component name:
    docker compose exec {{container}} npx ng generate component {{name}} --standalone

g-service name:
    docker compose exec {{container}} npx ng g service core/services/{{name}}

g-feature name:
    docker compose exec {{container}} npx ng g c features/{{name}} --standalone

g-ui name:
    docker compose exec {{container}} npx ng g c shared/ui/{{name}} --standalone

g-layout name:
    docker compose exec {{container}} npx ng g c core/layout/{{name}} --standalone

g-model name:
    docker compose exec {{container}} npx ng g c models/{{name}} --type=model --standalone

# --- SHORTCUTS ---
gc name:
    docker compose exec {{container}} npx ng g c {{name}} --standalone

gs name:
    docker compose exec {{container}} npx ng g s {{name}}

# --- QUALITY ---
lint:
    docker compose exec {{container}} npm run lint

format:
    docker compose exec {{container}} npm run format

test:
    docker compose exec {{container}} npm test

build:
    docker compose exec {{container}} npm run build