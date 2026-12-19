# Архитектура: ЧистоЛайн — химчистка одежды

## Стенд
```mermaid
flowchart TB
    U["Клиент / curl"] -->|HTTP :3002| A["app<br/>Node.js 20 + Express<br/>/api/cleaning-orders"]
    A -->|SQL :5432| DB[("PostgreSQL 16<br/>том postgres_data")]
    P["Prometheus :9090"] -->|scrape /metrics 15 с| A
    P -->|scrape :9100| N["node-exporter"]
    G["Grafana :3001"] -->|PromQL| P
    D["Инженер"] -->|дашборд| G
```

## Путь изменения
```mermaid
flowchart TB
    F["feature/*"] -->|Pull Request| DV["develop"]
    DV -->|release/1.0.0 → PR| MN["main"]
    MN --> L["job lint<br/>ESLint"]
    L --> T["job test<br/>Jest + PostgreSQL"]
    T --> B["job build-and-push<br/>только main"]
    B --> R["ghcr.io<br/>теги sha и latest"]
    R -->|docker compose pull| AN["Ansible deploy.yml<br/>/opt/drycln"]
```

## Роли компонентов
- **app** — сервис на Node.js и Express: принимает заказы химчистки, считает срок готовности, отдаёт метрики и структурированные логи.
- **db** — PostgreSQL 16, хранит заказы в именованном томе, поэтому данные переживают перезапуск.
- **Prometheus** — раз в 15 секунд собирает метрики с app и node-exporter и проверяет правила алертов.
- **node-exporter** — отдаёт метрики самой машины: процессор, память, диск, сеть.
- **Grafana** — показывает дашборд по данным Prometheus; источник и дашборд создаются из файлов автоматически.
- **GitHub Actions** — на каждый Pull Request запускает линтер и тесты, а при push в main собирает и публикует образ.
- **GHCR** — реестр образов GitHub, хранит образ с тегами latest и sha-<хеш коммита>.
- **Ansible** — разворачивает стенд из образа GHCR в каталог /opt/drycln, секреты берёт из зашифрованного Vault.
