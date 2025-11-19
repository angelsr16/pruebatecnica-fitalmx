# Prueba Técnica - FitalMx

Endpoints implementados

Wallets

Base URL: `https://localhost:3000/wallets`

|Método|Endpoint|Descripción
|--- |---|---
|`POST` |/|Genera una nueva wallet
|`GET`| / | Obtiene todas las wallets registradas
|`GET`| /:id | Obtiene una wallet por id


Addresses

Base URL: `https://localhost:3000/addresses`

|Método|Endpoint|Descripción
|--- |---|---
|`POST` | /:id |Genera una nueva dirección con base al `:id` del wallet especificado
|`GET`| /:id | Obtiene los datos de una dirección por id
|`GET`| /wallet/:id | Obtiene las direcciones asociadas a una wallet
|`GET`| /:id/balance | Obtiene el saldo de una dirección
|`POST`| /make-transaction | Realiza una transacción a otra dirección
