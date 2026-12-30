# scrollstory-backend

## Prestaties opslaan

De API accepteert `POST /api/achievements` met JSON. `text` is verplicht,
moet een string van 1 tot en met 120 tekens zijn en mag niet alleen uit
spaties bestaan. `category` is optioneel en moet, als je het meestuurt, een
string zijn.

Start de backend met `npm run dev`. Als de server actief is, kun je in
PowerShell een prestatie opslaan:

```powershell
Invoke-RestMethod -Method Post `
  -Uri http://localhost:3000/api/achievements `
  -ContentType 'application/json' `
  -Body '{"text":"Mijn prestatie","category":"leren"}'
```

Bij succes geeft de API status 201 terug met de opgeslagen prestatie, inclusief
`id` en `createdAt`. Controleer de health-route met
`Invoke-RestMethod http://localhost:3000/api/health`. Voor ongeldige invoer
geeft de API status 400 en een JSON-foutbericht terug.
