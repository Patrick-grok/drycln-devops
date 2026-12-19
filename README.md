# ЧистоЛайн — химчистка одежды

Химчистка принимает вещи в чистку и сообщает, когда их можно забрать.

Автор: Айгунов Магомед Магомед-Сайгидович, группа 3Р1.24

## Запуск для разработки
```bash
cp .env.example .env    # заполнить значения
docker compose up -d --build
./scripts/check.sh
```

## Адреса
- API: http://localhost:3002/api/cleaning-orders
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001

> Приложение опубликовано на порту 3002, потому что порт 3000 на машине разработки занят.

## Развёртывание
```bash
cd ansible && ansible-playbook -i inventory.ini deploy.yml -K --ask-vault-pass
```

Схемы стенда и пути изменения: [docs/architecture.md](docs/architecture.md)

## Доказательства
- Pull Request: https://github.com/Patrick-grok/drycln-devops/pulls?q=is%3Apr
- Красный запуск CI: https://github.com/Patrick-grok/drycln-devops/actions/runs/50501672790
- Зелёный запуск CI: https://github.com/Patrick-grok/drycln-devops/actions/runs/50502075284
- Образ GHCR: ghcr.io/patrick-grok/drycln-devops (sha-30e37a55666d1ae9b2791760629834c3102e8faf)
- Docker Hub: patr1ckstar/drycln-api:1.0
- Релиз: тег [v1.0.0](https://github.com/Patrick-grok/drycln-devops/releases/tag/v1.0.0)

## Портфолио
- Паспорт проекта: [docx](portfolio/Pasport_proekta_Aygunov.docx) · [pdf](portfolio/Pasport_proekta_Aygunov.pdf)
- Презентация: [pptx](portfolio/Prezentatsiya_Aygunov.pptx) · [pdf](portfolio/Prezentatsiya_Aygunov.pdf)
- Отчёт со скриншотами: [pdf](portfolio/Otchet_Aygunov.pdf)
