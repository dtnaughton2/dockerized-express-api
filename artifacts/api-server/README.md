# Express API

A small Express 5 API with an in-memory example `items` resource. Run it in Docker with Docker Compose:

```sh
docker compose up --build
```

The API listens on `http://localhost:8080`. Stop it with `Ctrl+C`; run it in the background with `docker compose up --build -d`, then stop it with `docker compose down`.

## Endpoints

| Method   | Path                 | Description                         |
| -------- | -------------------- | ----------------------------------- |
| `GET`    | `/api/healthz`       | Health check                        |
| `GET`    | `/api/customers/:id` | Look up a sample customer by ID     |
| `GET`    | `/api/items`         | List all items                      |
| `POST`   | `/api/items`         | Create an item                      |
| `GET`    | `/api/items/:id`     | Get one item                        |
| `PATCH`  | `/api/items/:id`     | Update an item's name or completion |
| `DELETE` | `/api/items/:id`     | Delete an item                      |

Look up a sample customer:

```sh
curl http://localhost:8080/api/customers/cus_1001
```

Customer lookups return the customer's `id`, `name`, and `email`. The sample
customers are defined in memory with stable IDs (`cus_1001`, `cus_1002`, and
`cus_1003`). An unknown ID returns HTTP 404 with `{"error":"Customer not found"}`.

Create an item:

```sh
curl -X POST http://localhost:8080/api/items \
  -H 'Content-Type: application/json' \
  -d '{"name":"Try the API"}'
```

Items live in memory, so they are cleared when the container stops or restarts. Set `PORT` to change the listening port; if you do, update the Compose port mapping to match.
