.PHONY: env build-prod up-prod down-prod up-dev down-dev deps-be deps-fe migrate-dev seed

COMPOSE_PROD = docker-compose.prod.yaml

env:
	# Frontend
	@if [ ! -f frontend/.env ]; then \
		cp frontend/.env.example frontend/.env && \
		echo "✔ frontend/.env criado"; \
	else \
		echo "⚠ frontend/.env existente, pulando"; \
	fi

	# Backend
	@if [ ! -f backend/.env ]; then \
		cp backend/.env.example backend/.env && \
		echo "✔ backend/.env criado"; \
	else \
		echo "⚠ backend/.env existente, pulando"; \
	fi

build-prod:
	docker compose -f $(COMPOSE_PROD) build

up-prod: down-dev
	docker compose -f $(COMPOSE_PROD) up -d

down-prod:
	docker compose -f $(COMPOSE_PROD) down --remove-orphans

up-dev: down-prod
	docker compose up -d --build

down-dev:
	docker compose down -v --remove-orphans

deps-be:
	docker compose exec backend npm ci

deps-fe:
	docker compose exec frontend npm ci

migrate-dev:
	docker compose exec backend npx prisma migrate dev

seed:
	docker compose exec backend npx prisma db seed